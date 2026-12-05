import {q} from './db.js';
export async function cooldown(g,scope,user,seconds,query=q){if(!seconds)return true;const r=await query("cooldown.claim",[g,scope,user,seconds]);return !!r.rowCount}
