import "server-only";
import {privateHash,serverDB} from "@/lib/inquiries/server";
import type {RawStats} from "./stats";

// Rows written on a developer computer are marked and kept out of the real numbers; a developer computer shows only those.
const test=process.env.NODE_ENV!=="production";
const cleanPath=(path:string)=>path.split(/[?#]/)[0].replace(/(.)\/+$/,"$1").slice(0,200);

export type Visit={kind:"view"|"bot";path:string;source?:string|null;visitor?:string;campaign?:string|null;device?:string};

export async function saveVisit(visit:Visit){
 const {error}=await serverDB().from("lineestate_sanbon_visits").insert({...visit,path:cleanPath(visit.path),test});
 if(error)throw Error(`visit not saved: ${error.message}`);
}

export async function readStats(days:number):Promise<RawStats>{
 const {data,error}=await serverDB().rpc("lineestate_sanbon_visit_stats",{p_days:days,p_test:test});
 if(error)throw Error(`visit stats not read: ${error.message}`);
 return data;
}

/** Same person, same day → same value. The Korean date is mixed in, so it cannot follow anyone to the next day, and the IP itself is never stored. */
export function dailyVisitor(ip:string,ua:string){
 const day=new Date(Date.now()+9*3600_000).toISOString().slice(0,10);
 return privateHash(`visit:${day}:${ip}:${ua}`).slice(0,32);
}
