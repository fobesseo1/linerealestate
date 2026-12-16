"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";
import {isOwner} from "@/lib/visits/owner";

const key="sanbon-visit";

/** Reports each public page a visitor opens, for /visitor. The first page of a tab also says where the visitor came from. No cookie is used. The owner's own browsers are left out. */
export function VisitBeacon(){
 const path=usePathname(),last=useRef("");
 useEffect(()=>{
  if(last.current===path||navigator.webdriver||isOwner())return;
  last.current=path;
  let first=true;
  try{first=!sessionStorage.getItem(key);sessionStorage.setItem(key,"1");}catch{}
  const body=JSON.stringify({path,first,...(first&&{referrer:document.referrer.slice(0,500),query:location.search.slice(0,1000)})});
  fetch("/api/visits",{method:"POST",body,keepalive:true}).catch(()=>{});
 },[path]);
 return null;
}
