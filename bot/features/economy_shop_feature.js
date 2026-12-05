import {q,tx} from '../global_addons/db.js';
import {config} from '../global_addons/config_service.js';
import {cooldown} from '../global_addons/cooldown_manager.js';
import {AppError} from '../global_addons/error_logger.js';
import {randomInt} from 'node:crypto';
const assert=(v,m)=>{if(!v)throw new AppError(m)};
export async function account(query,g,u,c){await query("account.ensure",[g,u,Math.min(c.startingWallet,c.walletCap),Math.min(c.startingBank,c.cap)]);const row=(await query("account.locked_get",[g,u])).rows[0];return {wallet:Number(row.wallet),bank:Number(row.bank)}}
export async function economy(i,action,{amount,user,item}={}){const g=i.guildId,u=i.user.id,c=await config(g,'economy');assert(c.enabled,'Economy disabled');return tx(async query=>{
await query("guild.transaction_lock",[g]);
const a=await account(query,g,u,c);let out;
const apply=async(id,old,dw,db)=>{const w=old.wallet+dw,b=old.bank+db;assert(w>=0&&b>=0,'Insufficient balance');assert(w<=c.walletCap&&b<=c.cap,'Capacity exceeded');await query("ledger.create",[g,id,action,dw,db,u,i.id]);await query("account.update",[g,id,w,b]);return {wallet:w,bank:b}};
if(action==='balance'){assert(!user||user===u||i.memberPermissions.has('Administrator'),'Only your own balance is visible');const v=user&&user!==u?await account(query,g,user,c):a;return 'Wallet: '+v.wallet+' · Bank: '+v.bank+' '+c.currency}
if(action==='deposit'||action==='withdraw'){const v=amount==='all'?(action==='deposit'?a.wallet:a.bank):Number(amount);assert(Number.isSafeInteger(v)&&v>0,'Enter a positive integer or all');const sign=action==='deposit'?-1:1;out=await apply(u,a,v*sign,-v*sign);return 'Wallet: '+out.wallet+' · Bank: '+out.bank}
if(action==='give'){assert(c.transfers&&user!==u,'Transfers disabled or invalid target');const b=await account(query,g,user,c);await apply(u,a,-amount,0);await apply(user,b,amount,0);return 'Transferred '+amount+' '+c.currency}
if(['credit','debit'].includes(action)){const b=await account(query,g,user,c);await apply(user,b,amount*(action==='credit'?1:-1),0);return 'Balance adjusted.'}
if(['work','daily','weekly','monthly','hunt','fish','mine','crime'].includes(action)){const e=await config(g,'earning');assert(e[action+'Enabled'],'Action disabled');assert(await cooldown(g,'earn:'+action,u,e[action+'Cooldown'],query),'Reward is on cooldown');if(action==='crime'&&randomInt(100)>=e.crimeSuccess){const fine=Math.min(a.wallet,e.crimeFine);await apply(u,a,-fine,0);return 'Fictional heist failed. Virtual fine: '+fine;}const v=randomInt(e[action+'Min'],e[action+'Max']+1);await apply(u,a,v,0);return 'You earned '+v+' '+c.currency+' (virtual points).'}
if(action==='rob'){assert(c.robEnabled&&user!==u,'Robbery is disabled or target invalid');const permit=await query("record.rob_optin.get",[g,user]);assert(permit.rowCount,'Target has not opted into fictional robbery');assert(await cooldown(g,'rob',u,c.robCooldown,query),'Robbery is on cooldown');assert(await cooldown(g,'rob_target',user,c.robCooldown,query),'Target is protected by cooldown');const b=await account(query,g,user,c);const v=Math.min(b.wallet,c.robMax,c.walletCap-a.wallet);assert(v>0,'No virtual points available');if(randomInt(2)===0)return 'Fictional robbery failed. No points lost.';await apply(user,b,-v,0);await apply(u,a,v,0);return 'Fictional robbery succeeded: '+v+' virtual points.'}
if(action==='richlist'){assert(c.leaderboard,'Wealth rankings disabled');return (await query("account.top10",[g])).rows.map((r,j)=>(j+1)+'. <@'+r.user_id+'> — '+r.total).join('\n')||'No accounts yet'}
if(action==='shop'){assert((await config(g,'shop')).enabled,'Shop disabled');const rows=(await query("record.shop.list20",[g])).rows;return rows.map(r=>r.id+' — '+r.data.name+' · '+r.data.price+' '+c.currency+' · Stock '+r.data.stock).join('\n')||'Shop is empty'}
if(action==='buy'){assert((await config(g,'shop')).enabled,'Shop disabled');const r=(await query("record.shop.get",[g,item])).rows[0];assert(r&&r.data.stock>0,'Item missing or out of stock');await apply(u,a,-r.data.price,0);await query("record.shop.stock",[g,item,r.data.stock-1]);await query("inventory.add",[g,u,item]);return 'Purchased '+r.data.name}
if(action==='inventory'){return (await query("inventory.list",[g,u])).rows.map(r=>r.item_id+' × '+r.quantity).join('\n')||'Inventory empty'}
if(action==='use'){const r=await query("inventory.consume",[g,u,item]);assert(r.rowCount,'Item not owned');return 'Consumed virtual collectible; remaining '+r.rows[0].quantity}
throw new AppError('Unsupported economy operation');
})}
