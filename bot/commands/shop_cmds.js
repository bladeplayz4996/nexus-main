import {command,string,reply,text} from './common.js';
import {economy} from '../features/economy_shop_feature.js';
export default ['shop','buy','inventory','use'].map(n=>command(n,'Virtual shop: '+n,['buy','use'].includes(n)?[string('item','Item ID')]:[],async i=>reply(i,await economy(i,n,{item:text(i,'item')})),0n,'economy'));
