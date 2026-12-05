import {Router} from 'express';
import {q} from '../../bot/global_addons/db.js';
import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
import {AppError} from '../../bot/global_addons/error_logger.js';
const base=()=>new URL(process.env.PUBLIC_URL??'http://localhost:3000');
const token=()=>randomBytes(32).toString('hex');
const hash=s=>createHash('sha256').update(s).digest('hex');
const cookies=req=>Object.fromEntries((req.headers.cookie??'').split(';').map(x=>x.trim().split('=')).filter(x=>x.length===2));
const cookie=(res,key,v,age)=>res.append('Set-Cookie',key+'='+v+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+age+(base().protocol==='https:'?'; Secure':''));
const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&Buffer.byteLength(a)===Buffer.byteLength(b)&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
async function discord(path,options){const res=await fetch('https://discord.com/api/v10'+path,{...options,signal:AbortSignal.timeout(10000)});if(!res.ok)throw new AppError('Discord OAuth request failed',502);return res.json()}
export async function session(req,res,next){const sid=cookies(req).nx_session;if(sid&&/^[a-f0-9]{64}$/.test(sid)){req.session=(await q("session.get",[hash(sid)])).rows[0];req.sid=sid}next()}
export function requireAuth(req,res,next){if(!req.session)throw new AppError('Sign in with Discord',401);next()}
export function csrf(req,res,next){if(!['GET','HEAD','OPTIONS'].includes(req.method)){if(!req.session||!equal(req.session.csrf,req.get('x-csrf-token'))||req.get('origin')!==base().origin)throw new AppError('Invalid request origin or CSRF token',403)}next()}
export const auth=Router();
auth.get('/login',async(req,res)=>{if(!process.env.DISCORD_CLIENT_ID||!process.env.DISCORD_CLIENT_SECRET)throw new AppError('Discord OAuth is not configured',503);const state=token();await q("oauth.create",[hash(state)]);cookie(res,'nx_oauth',state,600);const redirect=new URL('/auth/callback',base()).href;res.redirect('https://discord.com/oauth2/authorize?'+new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,redirect_uri:redirect,response_type:'code',scope:'identify guilds',state}))});
auth.get('/callback',async(req,res)=>{const state=req.query.state,code=req.query.code;const old=cookies(req).nx_oauth;cookie(res,'nx_oauth','',0);if(!equal(old,state)||typeof code!=='string'||!state||!(await q("oauth.consume",[hash(state)])).rowCount)throw new AppError('OAuth state invalid or expired',400);const r=await discord('/oauth2/token',{method:'POST',body:new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,client_secret:process.env.DISCORD_CLIENT_SECRET,grant_type:'authorization_code',code,redirect_uri:new URL('/auth/callback',base()).href})});const headers={Authorization:'Bearer '+r.access_token};const [u,gs]=await Promise.all([discord('/users/@me',{headers}),discord('/users/@me/guilds',{headers})]);const sid=token(),csrf=token();const oldSid=cookies(req).nx_session;if(oldSid)await q("session.delete",[hash(oldSid)]);await q("session.create",[hash(sid),JSON.stringify({id:u.id,username:u.username,avatar:u.avatar,guilds:gs.map(g=>({id:g.id,name:g.name,icon:g.icon,owner:g.owner,permissions:g.permissions}))}),csrf]);cookie(res,'nx_session',sid,28800);res.redirect('/')});
auth.post('/logout',requireAuth,csrf,async(req,res)=>{await q("session.delete",[hash(req.sid)]);cookie(res,'nx_session','',0);res.json({ok:true})});
