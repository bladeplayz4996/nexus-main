import {parse,variables} from './variable_parser.js';
import {AppError} from './error_logger.js';
const fail=m=>{throw new AppError(m)};
const txt=(v,n,l)=>{if(typeof v!=='string'||v.length>n)fail(l+' must be text of at most '+n+' characters');return v};
const url=v=>{try{const u=new URL(v);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error();return u.href}catch{fail('Invalid HTTP(S) URL')}};
export function renderMessage(payload,ctx={}){
if(typeof payload==='string')payload={content:payload};
if(!payload||!Array.isArray(payload.embeds??[]))fail('Invalid message');
const content=txt(parse(payload.content??'',ctx),2000,'Content');
let total=0;
if(Object.keys(payload).some(k=>!['content','embeds'].includes(k)))fail('Unsupported message fields');const embeds=(payload.embeds??[]).map(raw=>{if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).some(k=>!['title','description','color','url','author','footer','image','thumbnail','timestamp','fields'].includes(k)))fail('Invalid embed or unsupported fields');const e={};const text=(k,n)=>{if(raw[k]){e[k]=txt(parse(raw[k],ctx),n,k);total+=e[k].length}};text('title',256);text('description',4096);
if(raw.color!==undefined){if(typeof raw.color!=='number'&&!/^#?[0-9a-f]{6}$/i.test(raw.color))fail('Invalid color');const n=typeof raw.color==='number'?raw.color:Number.parseInt(String(raw.color).replace(/^#/,''),16);if(!Number.isInteger(n)||n<0||n>0xffffff)fail('Invalid color');e.color=n}
if(raw.url)e.url=url(parse(raw.url,ctx));
for(const k of ['image','thumbnail'])if(raw[k]?.url)e[k]={url:url(parse(raw[k].url,ctx))};
if(raw.author?.name){e.author={name:txt(parse(raw.author.name,ctx),256,'Author')};total+=e.author.name.length;if(raw.author.url)e.author.url=url(parse(raw.author.url,ctx));if(raw.author.icon_url)e.author.icon_url=url(parse(raw.author.icon_url,ctx))}
if(raw.footer?.text){e.footer={text:txt(parse(raw.footer.text,ctx),2048,'Footer')};total+=e.footer.text.length;if(raw.footer.icon_url)e.footer.icon_url=url(parse(raw.footer.icon_url,ctx))}
if(raw.timestamp)e.timestamp=new Date(raw.timestamp===true?Date.now():raw.timestamp).toISOString();
if(raw.fields){if(!Array.isArray(raw.fields)||raw.fields.length>25)fail('Maximum 25 fields');e.fields=raw.fields.map(f=>{const name=txt(parse(f.name,ctx),256,'Field name'),value=txt(parse(f.value,ctx),1024,'Field value');if(!name||!value)fail('Fields cannot be empty');total+=name.length+value.length;return {name,value,inline:!!f.inline}})}
if(!e.title&&!e.description&&!e.fields?.length&&!e.image&&!e.author&&!e.footer&&!e.thumbnail)fail('Empty embed');return e});
if(embeds.length>10||total>6000)fail('Maximum 10 embeds and 6000 combined embed characters');if(!content&&!embeds.length)fail('Message cannot be empty');return {content,embeds,allowedMentions:{parse:[],repliedUser:false}}}

export function validateTemplate(payload){const sample=Object.fromEntries(variables.map(v=>[v,['user.avatar','server.icon'].includes(v)?'https://cdn.discordapp.com/embed/avatars/0.png':v==='url'?'https://example.com/':'x']));return renderMessage(payload,sample)}
