import {regexMatches} from '../global_addons/safe_regex.js';
import {config} from '../global_addons/config_service.js';
import {cooldown} from '../global_addons/cooldown_manager.js';
import {q} from '../global_addons/db.js';
import {context} from '../global_addons/variable_parser.js';
import {renderMessage} from '../global_addons/embed_renderer.js';
export function matches(rule,content){if(rule.match==='regex')return regexMatches(rule.keyword,content);const a=content.toLowerCase(),b=rule.keyword.toLowerCase();if(rule.match==='exact')return a===b;if(rule.match==='contains')return a.includes(b);if(rule.match==='starts')return a.startsWith(b);if(rule.match==='ends')return a.endsWith(b);if(rule.match==='wildcard'){const parts=b.split('*');if(parts.length>10)return false;let cursor=0;for(let j=0;j<parts.length;j++){const part=parts[j];if(!part)continue;const ix=a.indexOf(part,cursor);if(ix<0||(j===0&&ix!==0))return false;cursor=ix+part.length}return !parts.at(-1)||a.endsWith(parts.at(-1))}return false}
export async function automation(m){const c=await config(m.guildId,'automation_plus');if(!c.enabled)return;const rules=(await q('record.list',[m.guildId,'response_rules'])).rows;for(const r of rules){const d=r.data;if((d.channel&&d.channel!==m.channelId)||(d.requiredRole&&!m.member.roles.cache.has(d.requiredRole))||!matches(d,m.content)||!await cooldown(m.guildId,'rule:'+r.id,m.author.id,d.cooldown))continue;await m.reply(renderMessage(d.message,context(m.guild,m.author,m.channel,{keyword:d.keyword,trigger:d.keyword,'message.content':m.content})));break}}
