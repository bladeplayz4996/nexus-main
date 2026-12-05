import {fetchProvider} from '../global_addons/safe_url.js';
import {command,user,reply,target,string,text,requireThat} from './common.js';
import {randomInt} from 'node:crypto';
import {roleSafe} from '../global_addons/permission_guard.js';
const pick=a=>a[randomInt(a.length)];
const simple=(name,desc,responses)=>command(name,desc,[],i=>reply(i,pick(responses)));
export default [
simple('joke','Community-safe joke',['Why did the computer get cold? It left its Windows open.','Why do circuits tell good jokes? They have perfect timing.']),
simple('meme','Original text meme',['Me: one more game.\nAlso me: sees sunrise.','When the build works on the first try: suspicious.']),
command('roast','A friendly fictional roast',[user('user',false)],i=>reply(i,'Your loading screen has a loading screen.')),
command('compliment','A kind compliment',[user('user',false)],i=>reply(i,target(i).username+', your creativity makes this community brighter!')),
command('wanted','Fictional wanted poster',[user('user',false)],i=>reply(i,{embeds:[{title:'WANTED: '+target(i).username,description:'For spreading good vibes. Reward: an imaginary high five.',image:{url:target(i).displayAvatarURL({size:512})},color:0xffbc70}]})),
command('color','Random RGB/HEX color',[],i=>{const c=randomInt(0x1000000);return reply(i,{embeds:[{title:'#'+c.toString(16).padStart(6,'0').toUpperCase(),description:'RGB '+[(c>>16)&255,(c>>8)&255,c&255].join(', '),color:c}]})}),
command('colorgrid','Color palette',[],i=>reply(i,{embeds:[{title:'Nexus palette',description:'🟦 #378BFF\n🟩 #22C55E\n🟨 #FACC15\n🟥 #F87171\n🟪 #A78BFA',color:0x378bff}]})),
command('colorrole','Select an administrator-configured color role',[],async i=>{const r=i.guild.roles.cache.find(x=>x.name==='Nexus Blue');requireThat(roleSafe(i.guild,r)&&r.color===0x378bff,'Administrator must create a safe role named Nexus Blue with the exact Nexus blue color');requireThat(r.permissions.bitfield===0n,'Color role must have no permissions');await i.member.roles.add(r);await reply(i,'Nexus Blue assigned')}),
...['dog','cat','fox','panda','bird'].map(n=>command(n,'Random '+n+' picture',[],async i=>{const category=({dog:'Dogs',cat:'Cats',fox:'Foxes',panda:'Giant_pandas',bird:'Birds'}[n]);try{const url='https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',generator:'categorymembers',gcmtitle:'Category:'+category,gcmtype:'file',gcmlimit:'30',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'640'});const r=JSON.parse(await fetchProvider(url,{headers:{'User-Agent':'NexusBot/2.0 (Discord community utility)'}}));const entries=Object.values(r.query?.pages??{}).map(p=>p.imageinfo?.[0]).filter(v=>v?.thumburl&&v?.descriptionurl&&v.thumburl.startsWith('https://upload.wikimedia.org/')&&/\.(jpg|jpeg|png|webp)(?:$|\?)/i.test(v.thumburl)&&/^(CC|Public domain)/i.test(v.extmetadata?.LicenseShortName?.value??''));if(!entries.length)throw Error('No licensed image');const e=pick(entries);return reply(i,{embeds:[{title:'Random '+n+' photo',url:e.descriptionurl,image:{url:e.thumburl},description:'License: '+e.extmetadata.LicenseShortName.value+' · Click title for source and attribution.',color:0x378bff}]})}catch{return reply(i,'Wikimedia image provider unavailable. Try later: https://commons.wikimedia.org/wiki/Category:'+category)}}))
];
