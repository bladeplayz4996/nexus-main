import {AppError} from '../global_addons/error_logger.js';
export const string=(name,description,required=true)=>({type:3,name,description,required,max_length:2000});
export const user=(name='user',required=true)=>({type:6,name,description:'Discord member',required});
export const role=(name='role')=>({type:8,name,description:'Discord role',required:true});
export const integer=(name,min=1,max=100000000,required=true)=>({type:4,name,description:name.replaceAll('_',' '),required,min_value:min,max_value:max});
export function command(name,description,options,run,permission=0n,module=null){return {name,description,options,run,permission,module,manifest:{name,description,options,dm_permission:false,...(permission?{default_member_permissions:String(permission)}:{})}}}
export const text=(i,n)=>i.options.getString(n);
export const num=(i,n)=>i.options.getInteger(n);
export const target=(i)=>i.options.getUser('user')??i.user;
export const requireThat=(ok,message)=>{if(!ok)throw new AppError(message)};
export const reply=(i,message)=>i.editReply(typeof message==='string'?{content:message,allowedMentions:{parse:[]}}:{...message,allowedMentions:{parse:[]}});
