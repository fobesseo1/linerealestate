"use client";

import Link from "next/link";
import Script from "next/script";
import {useEffect,useMemo,useRef,useState} from "react";
import {MapPin,X} from "lucide-react";
import config from "@/lib/maps/public-config.json";
import {kindLabel,type Publication} from "@/lib/content/types";
import {detailHref,floorLabel,price,pyeong} from "@/lib/content/format";
import {cn} from "@/lib/utils";

/* Loose types for the parts of the Naver Maps SDK this file calls. */
type LatLng={lat():number;lng():number};
type NMap={autoResize():void;panTo(p:LatLng):void;getProjection():{fromCoordToOffset(p:LatLng):{x:number;y:number}};getBounds():{hasLatLng(p:LatLng):boolean};fitBounds(b:object,m?:object):void;setCenter(p:LatLng):void;setZoom(z:number,e?:boolean):void;getZoom():number;destroy():void};
type NMarker={setMap(m:NMap|null):void};
type SDK={
 LatLng:new(lat:number,lng:number)=>LatLng;
 LatLngBounds:new(a:LatLng,b:LatLng)=>{extend(p:LatLng):void};
 Point:new(x:number,y:number)=>object;
 Map:new(el:HTMLElement,o:object)=>NMap;
 Marker:new(o:object)=>NMarker;
 Event:{addListener(t:object,n:string,f:()=>void):object;removeListener(l:object):void};
};
type MapWindow=Window&{naver?:{maps:SDK};navermap_authFailure?:()=>void};

type Spot={item:Publication;lat:number;lng:number};
// Listings closer than this many screen pixels share one circle, like the Naver real-estate map.
const GROUP_PX=64;

/** Map of the listings we published ourselves. Only listings with a public address carry coordinates, so hidden addresses never appear. */
export function ListingsMap({items,className}:{items:Publication[];className?:string}){
 const clientId=process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID?.trim()||config.clientId;
 // The home page hands a new array on every render (its hero slide changes every 3 seconds).
 // Key the spots on the listing ids and coordinates, so the map is only rebuilt when the listings really change.
 const key=items.map(i=>`${i.id}:${i.content.latitude}:${i.content.longitude}`).join("|");
 const latest=useRef(items);latest.current=items;
 const spots=useMemo<Spot[]>(()=>latest.current.flatMap(item=>{
  const {latitude:lat,longitude:lng}=item.content;
  return Number.isFinite(lat)&&Number.isFinite(lng)?[{item,lat:lat as number,lng:lng as number}]:[];
 }),[key]);
 const box=useRef<HTMLDivElement>(null);
 const [ready,setReady]=useState(false);
 const [error,setError]=useState("");
 const [visible,setVisible]=useState(0);
 const [picked,setPicked]=useState<Publication[]|null>(null);
 // The map lives outside React state; these refs let the list open/close resize it, re-centre it and redraw the highlight.
 const api=useRef<{map:NMap;maps:SDK;draw():void}|null>(null);
 const pickedIds=useRef(new Set<string>());
 const pickedAt=useRef<LatLng|null>(null);

 // The SDK reports a key/domain mismatch through this global callback (same as the property-page map).
 useEffect(()=>{
  const target=window as MapWindow,previous=target.navermap_authFailure;
  const fail=()=>setError("지도를 표시하지 못했어요. 잠시 뒤 다시 열어 주세요.");
  target.navermap_authFailure=fail;
  return()=>{if(target.navermap_authFailure===fail)target.navermap_authFailure=previous;};
 },[]);

 useEffect(()=>{
  const maps=(window as MapWindow).naver?.maps;
  if(!ready||!maps||!box.current||spots.length===0)return;
  let map:NMap,markers:NMarker[]=[];const listeners:object[]=[];
  try{
   // Start on the middle of the listings (median, so one far listing does not pull the view away), zoomed in like the Naver real-estate map.
   const mid=(list:number[])=>[...list].sort((a,b)=>a-b)[Math.floor(list.length/2)];
   const center=new maps.LatLng(mid(spots.map(s=>s.lat)),mid(spots.map(s=>s.lng)));
   map=new maps.Map(box.current,{center,zoom:17,minZoom:13,zoomControl:true,zoomControlOptions:{position:(maps as unknown as {Position?:{TOP_RIGHT:number}}).Position?.TOP_RIGHT},scrollWheel:false,mapDataControl:false,scaleControl:false});
  }catch{setError("지도를 표시하지 못했어요.");return;}

  const draw=()=>{
   markers.forEach(m=>m.setMap(null));markers=[];
   const projection=map.getProjection(),bounds=map.getBounds();
   const groups:{x:number;y:number;spots:Spot[]}[]=[];
   let inView=0;
   for(const s of spots){
    const at=new maps.LatLng(s.lat,s.lng);
    if(bounds.hasLatLng(at))inView++;
    const {x,y}=projection.fromCoordToOffset(at);
    const near=groups.find(g=>Math.hypot(g.x-x,g.y-y)<GROUP_PX);
    if(near)near.spots.push(s);else groups.push({x,y,spots:[s]});
   }
   setVisible(inView);
   for(const g of groups){
    const lat=g.spots.reduce((a,s)=>a+s.lat,0)/g.spots.length,lng=g.spots.reduce((a,s)=>a+s.lng,0)/g.spots.length;
    const n=g.spots.length,size=n>9?48:40;
    const on=g.spots.some(s=>pickedIds.current.has(s.item.id));
    const marker=new maps.Marker({zIndex:on?100:1,map,position:new maps.LatLng(lat,lng),title:`매물 ${n}개`,icon:{
     content:`<button type="button" aria-label="매물 ${n}개 보기" class="flex items-center justify-center rounded-full ${on?"border-4 border-ink":"border-2 border-white"} bg-brand text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(0,0,0,.25)] transition-transform hover:scale-110 ${n>9?"size-12":"size-10"}">${n}</button>`,
     anchor:new maps.Point(size/2,size/2),
    }});
    listeners.push(maps.Event.addListener(marker,"click",()=>{
     pickedIds.current=new Set(g.spots.map(s=>s.item.id));pickedAt.current=new maps.LatLng(lat,lng);
     setPicked(g.spots.map(s=>s.item));draw();
    }));
    markers.push(marker);
   }
  };
  listeners.push(maps.Event.addListener(map,"idle",draw));
  api.current={map,maps,draw};
  draw();
  return()=>{
   if((window as MapWindow).naver?.maps!==maps)return;
   try{listeners.forEach(l=>maps.Event.removeListener(l));markers.forEach(m=>m.setMap(null));map.destroy();api.current=null;}catch{/* Keep the page usable if SDK cleanup fails. */}
  };
 },[ready,spots]);

 // Opening or closing the list changes the map's width: resize the map, then keep the picked circle in view.
 useEffect(()=>{
  if(!picked){pickedIds.current=new Set();pickedAt.current=null;}
  const a=api.current;if(!a)return;
  const frame=requestAnimationFrame(()=>{
   try{a.map.autoResize();if(pickedAt.current)a.map.panTo(pickedAt.current);a.draw();}catch{/* Resize is cosmetic. */}
  });
  return()=>cancelAnimationFrame(frame);
 },[picked]);

 const message=spots.length===0?"지도에 표시할 매물이 아직 없어요. 주소를 공개한 매물만 지도에 나와요.":!clientId?"지도를 불러올 수 없어요.":error||(!ready?"네이버 지도를 불러오는 중이에요…":"");

 // PC: list on the left, map on the right, side by side, so the list never covers the map.
 // Phone: the list slides over most of the map like the Naver real-estate app; a strip of map stays visible on top.
 return <div className={cn("relative flex flex-row-reverse overflow-hidden border-2 border-ink bg-gray-50 max-md:h-auto max-md:flex-col",className)}>
  <div className="relative min-w-0 flex-1 max-md:h-120 max-md:flex-none">
   <div ref={box} className="size-full" aria-label="매물 위치 네이버 지도"/>
   {message&&<div role="status" className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-gray-50 p-6 text-center text-body text-gray-700"><MapPin size={24} aria-hidden/><p>{message}</p></div>}
   {spots.length>0&&ready&&!error&&<div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border-2 border-ink bg-white px-6 py-2 text-sm font-bold shadow-[0_4px_12px_rgba(0,0,0,.18)]">매물 <span className="text-brand">{visible}</span></div>}
  </div>

  {picked&&<aside aria-label="매물 목록" className="flex w-90 shrink-0 flex-col border-r-2 border-ink bg-white max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:top-16 max-md:z-[1000] max-md:w-auto max-md:border-r-0 max-md:border-t-4 max-md:border-t-brand max-md:shadow-[0_-8px_24px_rgba(0,0,0,.2)]">
   <span aria-hidden className="mx-auto mt-2 hidden h-1 w-12 rounded-full bg-gray-300 max-md:block"/>
   <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
    <h3 className="text-lead font-extrabold">매물 목록 <span className="text-brand">{picked.length}</span></h3>
    <button type="button" onClick={()=>setPicked(null)} aria-label="목록 닫기" className="text-gray-700 hover:text-brand"><X size={20}/></button>
   </div>
   <ul className="flex-1 overflow-y-auto">
    {picked.map(item=>{const c=item.content;return <li key={item.id} className="border-b border-gray-200 last:border-b-0">
     <Link href={detailHref(item)} className="group flex flex-col gap-1 px-5 py-4 hover:bg-brand-tint">
      <span className="flex items-center gap-2 text-tiny text-gray-500"><b className="rounded-sm bg-brand px-1 py-0.5 text-tiny font-bold text-white">{kindLabel[c.kind]}</b>{[item.number,floorLabel(c),c.area?`약 ${pyeong(c.area)}평`:""].filter(Boolean).join(" · ")}</span>
      <strong className="text-lg font-strong text-brand">{c.kind==="sale"?`매매 ${price(c.salePrice)}`:`${price(c.deposit)} / ${price(c.rent)}`}</strong>
      <span className="line-clamp-2 text-body font-semibold group-hover:text-brand">{c.title}</span>
      {c.address&&<span className="flex items-center gap-1 text-caption text-gray-600"><MapPin size={12} aria-hidden/>{c.address}</span>}
     </Link>
    </li>;})}
   </ul>
  </aside>}


  {clientId&&spots.length>0&&<Script id="naver-maps-sdk" src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(clientId)}`} strategy="afterInteractive" onReady={()=>{
   if((window as MapWindow).naver?.maps)setReady(true);else setError("지도를 표시하지 못했어요.");
  }} onError={()=>setError("지도를 불러오지 못했어요.")}/>}
 </div>;
}
