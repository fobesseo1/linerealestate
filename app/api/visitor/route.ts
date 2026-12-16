import {failure,requireAdmin} from "@/lib/inquiries/server";
import {readStats} from "@/lib/visits/server";
import {buildStats} from "@/lib/visits/stats";
export const runtime="nodejs";

/** Numbers for /visitor. Only a signed-in sanbon admin gets them. */
export async function GET(request:Request){
 try{
  await requireAdmin(request);
  const days=Number(new URL(request.url).searchParams.get("days"))||7;
  return Response.json(buildStats(await readStats(days)),{headers:{"Cache-Control":"no-store"}});
 }catch(error){
  if(!(error instanceof Error&&error.message==="UNAUTHORIZED"))console.error(error instanceof Error?error.message:error);
  return failure(error);
 }
}
