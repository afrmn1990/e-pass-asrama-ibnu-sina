import {json,fail,user} from './_lib.js';export async function onRequestGet({request,env}){const u=await user(request,env);return u?json({user:u}):fail('Belum log masuk.',401)}
