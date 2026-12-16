"use client";
import {useSyncExternalStore} from "react";
import type {Publication} from "@/lib/content/types";

const key="sanbon-last-list";

/** Keeps the list the visitor is looking at (type, conditions, page) for this browser tab. */
export function rememberList(query:string){
 try{sessionStorage.setItem(key,query);}catch{}
}

function lastList(){
 try{return sessionStorage.getItem(key)||"";}catch{return "";}
}

/** Where "목록으로" goes: the list this tab last showed, unless that list was for the other deal type. */
export function useListHref(kind:Publication["content"]["kind"]){
 const query=useSyncExternalStore(()=>()=>{},lastList,()=>"");
 if(kind==="work")return "/works";
 const type=new URLSearchParams(query).get("type");
 return type&&type!==kind?"/listings":`/listings${query}`;
}
