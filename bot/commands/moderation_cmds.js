import {punishmentPolicy} from '../features/legendary_protection.js';
import {command,string,user,integer,target,text,num,reply,requireThat} from './common.js';
import {PermissionFlagsBits as P,PermissionFlagsBits} from 'discord.js';
import {q} from '../global_addons/db.js';
import {recordCase} from '../features/automod_logs_feature.js';
import {guardTarget} from '../global_addons/permission_guard.js';
const reason=string('reason','Required moderation reason');
const pun=(name,permission,action,extra=[])=>command(name,'Moderation: '+name,[user(),...extra,reason],async i=>{const u=target(i);const m=await i.guild.members.fetch(u.id);guardTarget(i,m);await action(i,m,text(i,'reason'));const id=await recordCase(i.guild,u.id,i.user.id,name,text(i,'reason'));await punishmentPolicy(i,m,name,text(i,'reason'),id);await reply(i,'Completed '+name+' · Case #'+id)},permission);
export default [
pun('ban',P.BanMembers,(i,m,r)=>m.ban({reason:r})),
pun('softban',P.BanMembers,async(i,m,r)=>{await m.ban({reason:r,deleteMessageSeconds:86400});await i.guild.members.unban(m.id,r)}),
pun('kick',P.KickMembers,(i,m,r)=>m.kick(r)),
pun('timeout',P.ModerateMembers,(i,m,r)=>m.timeout(num(i,'seconds')*1000,r),[integer('seconds',1,2419200)]),
pun('unmute',P.ModerateMembers,(i,m,r)=>m.timeout(null,r)),
pun('warn',P.ModerateMembers,async()=>{}),
command('unban','Unban a user by ID',[string('user_id','User ID'),reason],async i=>{await i.guild.members.unban(text(i,'user_id'),text(i,'reason'));await recordCase(i.guild,text(i,'user_id'),i.user.id,'unban',text(i,'reason'));await reply(i,'Unbanned')},P.BanMembers),
command('warnings','View active warnings',[user()],async i=>reply(i,(await q("case.warnings",[i.guildId,target(i).id])).rows.map(r=>'#'+r.id+' '+r.reason.slice(0,100)).join('\n')||'No active warnings'),P.ModerateMembers),
command('clearwarns','Deactivate warnings',[user(),reason],async i=>{const m=await i.guild.members.fetch(target(i).id);guardTarget(i,m);await q("case.clear_warnings",[i.guildId,m.id]);await recordCase(i.guild,m.id,i.user.id,'clearwarns',text(i,'reason'));await reply(i,'Warnings cleared')},P.ModerateMembers),
command('case','View case',[integer('case_id')],async i=>{const r=(await q("case.get",[i.guildId,num(i,'case_id')])).rows[0];await reply(i,r?'#'+r.id+' '+r.kind+' · '+r.target+' · '+r.reason.slice(0,1200):'Case not found')},P.ModerateMembers),
command('purge','Delete up to 100 recent unpinned messages',[integer('count',1,100),reason],async i=>{const msgs=await i.channel.messages.fetch({limit:num(i,'count')});const eligible=msgs.filter(m=>!m.pinned&&Date.now()-m.createdTimestamp<14*86400000);const done=await i.channel.bulkDelete(eligible,true);await recordCase(i.guild,i.channelId,i.user.id,'purge',text(i,'reason'));await reply(i,'Deleted '+done.size+' messages')},P.ManageMessages),
command('slowmode','Set channel slowmode',[integer('seconds',0,21600)],async i=>{await i.channel.setRateLimitPerUser(num(i,'seconds'));await reply(i,'Slowmode updated')},P.ManageChannels),
command('lock','Lock current channel',[reason],async i=>{const old=i.channel.permissionOverwrites.cache.get(i.guildId);await q("record.locks.create",[i.guildId,i.channelId,JSON.stringify({send:old?.allow.has(P.SendMessages)?true:old?.deny.has(P.SendMessages)?false:null}),i.user.id]);await i.channel.permissionOverwrites.edit(i.guildId,{SendMessages:false},{reason:text(i,'reason')});await reply(i,'Channel locked')},P.ManageChannels),
command('unlock','Restore Nexus channel lock',[reason],async i=>{const r=(await q("record.locks.get",[i.guildId,i.channelId])).rows[0];requireThat(r,'No Nexus lock record');requireThat(i.channel.permissionOverwrites.cache.get(i.guildId)?.deny.has(P.SendMessages),'Channel permissions changed; review manually');await i.channel.permissionOverwrites.edit(i.guildId,{SendMessages:r.data.send},{reason:text(i,'reason')});await q("record.locks.delete",[i.guildId,i.channelId]);await reply(i,'Channel restored')},P.ManageChannels)
];
