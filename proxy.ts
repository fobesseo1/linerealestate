import {NextResponse,type NextFetchEvent,type NextRequest} from "next/server";
import {botSource} from "@/lib/visits/source";
import {saveVisit} from "@/lib/visits/server";

/** Counts pages read by AI and search robots for /visitor. Saved after the answer is sent; a failure never affects the page. */
export function proxy(request:NextRequest,event:NextFetchEvent){
 const source=request.method==="GET"?botSource(request.headers.get("user-agent")):null;
 if(source)event.waitUntil(saveVisit({kind:"bot",source,path:request.nextUrl.pathname}).catch(error=>console.error(error instanceof Error?error.message:error)));
 return NextResponse.next();
}

// Public pages only: no APIs, admin pages or files.
export const config={matcher:["/((?!api/|admin|visitor|_next/|.*\\.).*)"]};
