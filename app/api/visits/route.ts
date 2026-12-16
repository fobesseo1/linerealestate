import {readBody,sameOrigin} from "@/lib/inquiries/server";
import {deviceOf,isRobot,postTag,visitSource} from "@/lib/visits/source";
import {dailyVisitor,saveVisit} from "@/lib/visits/server";
export const runtime="nodejs";

// At most 60 pages a minute per visitor, so one program cannot fill the table.
const recent=new Map<string,number>();
let minute=0;
function tooMany(visitor:string){
 const now=Math.floor(Date.now()/60_000);
 if(now!==minute){minute=now;recent.clear();}
 const n=(recent.get(visitor)||0)+1;
 recent.set(visitor,n);
 return n>60;
}

/** One page view, sent by components/visitor/visit-beacon.tsx. */
export async function POST(request:Request){
 if(!sameOrigin(request))return new Response(null,{status:403});
 const ua=request.headers.get("user-agent");
 if(!ua||isRobot(ua))return new Response(null,{status:204});
 let input;try{input=await readBody(request);}catch{return new Response(null,{status:400});}
 if(typeof input.path!=="string"||!input.path.startsWith("/"))return new Response(null,{status:400});
 const ip=request.headers.get("x-vercel-forwarded-for")?.split(",")[0]||request.headers.get("x-forwarded-for")?.split(",")[0]||"unknown";
 const visitor=dailyVisitor(ip.trim(),ua);
 if(tooMany(visitor))return new Response(null,{status:429});
 const query=new URLSearchParams(typeof input.query==="string"?input.query:"");
 const ownHost=new URL(request.headers.get("origin")!).hostname;
 const source=input.first===true?visitSource(typeof input.referrer==="string"?input.referrer:"",query.get("utm_source"),ownHost):null;
 try{
  await saveVisit({kind:"view",path:input.path,source,visitor,campaign:source?postTag(query):null,device:deviceOf(ua)});
  return new Response(null,{status:204});
 }catch(error){
  console.error(error instanceof Error?error.message:error);
  return new Response(null,{status:503});
 }
}
