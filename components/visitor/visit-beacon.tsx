"use client";
import {useEffect,useRef} from "react";
import {usePathname} from "next/navigation";

const key="sanbon-visit";

/** Reports each public page a visitor opens, for /visitor. The first page of a tab also says where the visitor came from. No cookie is used. */
export function VisitBeacon(){
 const path=usePathname(),last=useRef("");
 useEffect(()=>{
  if(last.current===path||navigator.webdriver)return;
  last.current=path;
  let first=true;
  try{first=!sessionStorage.getItem(key);sessionStorage.setItem(key,"1");}catch{}
  const body=JSON.stringify({path,first,...(first&&{referrer:document.referrer.slice(0,500),query:location.search.slice(0,1000)})});
  fetch("/api/visits",{method:"POST",body,keepalive:true}).catch(()=>{});
 },[path]);
 return null;
}
