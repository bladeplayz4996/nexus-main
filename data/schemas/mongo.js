// Versioned additive MongoDB indexes and validators. Snowflakes are strings.
// Collections are created ahead of transactions, never on every event.
const unique=(keys)=>({keys,options:{unique:true}});
const idx=(keys,options={})=>({keys,options});
export const schema={
 guilds:[unique({id:1})],
 configurations:[unique({guild_id:1,module:1})],
 revisions:[unique({guild_id:1,module:1,revision:1}),idx({guild_id:1,created_at:-1})],
 audit_events:[unique({guild_id:1,id:1}),idx({guild_id:1,created_at:-1})],
 sessions:[unique({id_hash:1}),idx({expires_at:1},{expireAfterSeconds:0})],
 oauth_states:[unique({id_hash:1}),idx({expires_at:1},{expireAfterSeconds:0})],
 operations:[unique({id:1}),idx({status:1,created_at:1}),idx({guild_id:1,created_at:-1})],
 records:[unique({guild_id:1,kind:1,id:1}),idx({guild_id:1,kind:1,created_at:-1}),idx({guild_id:1,kind:1,actor:1,created_at:-1})],
 xp_accounts:[unique({guild_id:1,user_id:1}),idx({guild_id:1,xp:-1})],
 economy_accounts:[unique({guild_id:1,user_id:1})],
 economy_ledger:[unique({guild_id:1,user_id:1,reference:1}),unique({guild_id:1,id:1})],
 cooldowns:[unique({guild_id:1,scope:1,subject:1}),idx({expires_at:1},{expireAfterSeconds:0})],
 jobs:[unique({id:1}),idx({status:1,due_at:1}),idx({guild_id:1,due_at:-1})],
 cases:[unique({guild_id:1,id:1}),idx({guild_id:1,target:1,kind:1,active:1,id:-1})],
 inventory:[unique({guild_id:1,user_id:1,item_id:1})],
 xp_periods:[unique({guild_id:1,user_id:1,kind:1,period:1}),idx({guild_id:1,kind:1,period:1,xp:-1}),idx({expires:1},{expireAfterSeconds:0})],
 voice_xp_ticks:[unique({guild_id:1,user_id:1,minute:1}),idx({expires:1},{expireAfterSeconds:0})],
 case_material:[unique({guild_id:1,id:1}),idx({guild_id:1,case:1,createdAt:-1}),idx({expires:1},{expireAfterSeconds:0})],
 event_logs:[idx({guild_id:1,createdAt:-1}),idx({expires:1},{expireAfterSeconds:0})],
 social_preferences:[unique({guild_id:1,user_id:1})],
 relationships:[unique({guild_id:1,id:1}),idx({guild_id:1,status:1,members:1}),idx({expires:1},{expireAfterSeconds:0})],
 verification_challenges:[unique({guild_id:1,user_id:1}),idx({expires:1},{expireAfterSeconds:0})],
 lockdown_channels:[unique({guild_id:1,channel:1})],
 counting_state:[unique({guild_id:1})],
 support_tickets:[unique({guild_id:1,id:1}),idx({guild_id:1,channel:1},{unique:true,partialFilterExpression:{channel:{$exists:true}}}),idx({guild_id:1,opener:1,status:1}),idx({guild_id:1,status:1,lastActivity:1})],
 ticket_deployments:[unique({guild_id:1,id:1})],
 arcade_sessions:[unique({guild_id:1,id:1}),idx({expires:1},{expireAfterSeconds:0})],
 legendary_games:[unique({guild_id:1,id:1}),idx({guild_id:1,user_id:1,daily:1},{unique:true,partialFilterExpression:{daily:{$exists:true}}}),idx({expires:1},{expireAfterSeconds:0})],
 legendary_scores:[unique({guild_id:1,user_id:1,game:1}),idx({guild_id:1,game:1,wins:-1})],
 reputation:[unique({guild_id:1,from:1,to:1}),idx({guild_id:1,to:1})],
 global_settings:[],
 sequences:[], runtime_leases:[], migrations:[unique({version:1})]
};
export const validators={
 economy_accounts:{$jsonSchema:{bsonType:'object',required:['guild_id','user_id','wallet','bank'],properties:{guild_id:{bsonType:'string'},user_id:{bsonType:'string'},wallet:{bsonType:['int','long','double','decimal'],minimum:0},bank:{bsonType:['int','long','double','decimal'],minimum:0}}}},
 xp_accounts:{$jsonSchema:{bsonType:'object',required:['guild_id','user_id','xp'],properties:{guild_id:{bsonType:'string'},user_id:{bsonType:'string'},xp:{bsonType:['int','long','double','decimal'],minimum:0}}}},
 inventory:{$jsonSchema:{bsonType:'object',required:['guild_id','user_id','item_id','quantity'],properties:{quantity:{bsonType:['int','long','double','decimal'],minimum:0}}}}
};
