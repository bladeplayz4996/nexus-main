import {Router} from 'express';
import {q} from '../../bot/global_addons/db.js';
export const economyRoutes=Router({mergeParams:true});
economyRoutes.get('/accounts',async(req,res)=>res.json({items:(await q("account.top100",[req.guild.id])).rows}));
economyRoutes.get('/ledger',async(req,res)=>res.json({items:(await q("ledger.list",[req.guild.id])).rows}));
