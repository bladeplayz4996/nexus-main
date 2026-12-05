import {command,user,string,integer,role,target,num,text,reply} from './common.js';
import {q} from '../global_addons/db.js';
import {randomInt} from 'node:crypto';
import {overview} from '../global_addons/discord_resources.js';
export default [
command('ping','Check gateway latency',[],i=>reply(i,'Nexus latency: '+i.client.ws.ping+'ms')),
command('uptime','Runtime uptime',[],i=>reply(i,Math.floor(process.uptime())+' seconds')),
command('roll','Roll a die',[integer('sides',2,1000000,false)],i=>reply(i,'🎲 '+randomInt(1,(num(i,'sides')??6)+1))),
command('coinflip','Flip a virtual coin',[],i=>reply(i,randomInt(2)?'Heads':'Tails')),
command('userinfo','Inspect a member',[user('user',false)],async i=>{const u=target(i),m=await i.guild.members.fetch(u.id);await reply(i,{embeds:[{title:u.username,description:'ID: '+u.id+'\nJoined: '+(m.joinedAt?.toISOString()??'Unknown')+'\nRoles: '+m.roles.cache.filter(r=>r.id!==i.guildId).map(r=>r.name).join(', ').slice(0,1200),thumbnail:{url:u.displayAvatarURL()},color:0x378bff}]})}),
command('serverinfo','Server statistics',[],i=>{const o=overview(i.guild);return reply(i,o.name+' · '+o.members+' members · '+o.channels+' channels · '+o.roles+' roles · '+o.boosts+' boosts')}),
command('roleinfo','Role information',[role()],i=>{const r=i.options.getRole('role');return reply(i,r.name+' · '+r.id+' · '+r.hexColor+'\n'+r.permissions.toArray().join(', '))}),
command('channelinfo','Current channel information',[],i=>reply(i,i.channel.name+' · '+i.channelId+' · Type '+i.channel.type)),
command('avatar','Member avatar',[user('user',false)],i=>reply(i,{embeds:[{title:target(i).username,image:{url:target(i).displayAvatarURL({size:1024})},color:0x378bff}]})),
command('banner','Member banner',[user('user',false)],async i=>{const u=await i.client.users.fetch(target(i).id,{force:true});return reply(i,u.bannerURL()?{embeds:[{title:u.username,image:{url:u.bannerURL({size:1024})}}]}:'No public banner')}),
command('afk','Set away status',[string('reason','Reason',false)],async i=>{await q("record.afk.upsert",[i.guildId,i.user.id,JSON.stringify({reason:(text(i,'reason')??'Away').slice(0,200)})]);await reply(i,'AFK status set; speaking clears it.')}),
command('pickteam','Shuffle participants into two teams',[string('names','Comma-separated participant names')],i=>{const a=text(i,'names').split(',').map(x=>x.trim()).filter(Boolean).slice(0,40);for(let n=a.length-1;n>0;n--){const j=randomInt(n+1);[a[n],a[j]]=[a[j],a[n]]}return reply(i,'**Team A:** '+a.filter((_,j)=>j%2===0).join(', ')+'\n**Team B:** '+a.filter((_,j)=>j%2===1).join(', '))}),
command('lovecalc','Fictional entertainment score',[user()],i=>reply(i,'Purely for fun: '+i.user.username+' + '+target(i).username+' = '+randomInt(101)+'%'),0n,'love'),
command('help','Show Nexus commands',[{...string('command','Command name',false),autocomplete:true}],i=>{const key=text(i,'command');const all=i.client.nexusCommands;if(key){const c=all.get(key.replace(/^\//,''));if(!c)return reply(i,'Unknown command');const syntax=(o)=>o.map(x=>x.type===1||x.type===2?x.name+' '+syntax(x.options??[]):(x.required?'<':'[')+x.name+(x.required?'>':']')).join(' ');return reply(i,('/'+c.name+' — '+c.description+'\nCategory: '+c.category+' · permission: '+(c.permission?String(c.permission):'Any member')+'\nSyntax: /'+c.name+' '+syntax(c.options)+'\nGlobal and server command cooldowns apply.').slice(0,1950))}const groups={};for(const c of all.values())(groups[c.category]??=[]).push('/'+c.name);return reply(i,Object.entries(groups).map(([k,v])=>'**'+k+'** — '+v.join(' · ')).join('\n').slice(0,1950))})
];
