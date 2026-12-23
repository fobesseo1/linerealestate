"use client";
import {useRef,useState} from "react";
import {ChevronLeft,ChevronRight} from "lucide-react";
import type {StoryArt,StoryCard} from "@/lib/stories";
import {cn} from "@/lib/utils";

const tones={red:"bg-brand text-white",ink:"bg-ink text-white",yellow:"bg-[#ffd900] text-ink",white:"bg-white text-ink"} as const;
const marks={red:"bg-[#ffd900] text-ink",ink:"bg-[#ffd900] text-ink",yellow:"bg-brand text-white",white:"bg-brand text-white"} as const;
const poster="font-heavy [font-family:'Black_Han_Sans',Pretendard,sans-serif] [font-synthesis:none]";

/** The picture half of a slide. Charts and speech bubbles are drawn with real text, never as images. */
function Art({art,mark}:{art:StoryArt;mark:string}){
 if(art.kind==="photo")return <img src={art.src} alt="산본 상가" className="absolute inset-0 size-full object-cover"/>;
 if(art.kind==="talk")return <ul className="flex size-full flex-col justify-center gap-5 max-md:gap-2.5">{art.items.map(item=><li key={item.text} className={cn("relative max-w-[88%] px-7 py-5 text-[26px] font-heavy leading-[1.35] max-md:px-4 max-md:py-2.5 max-md:text-base",item.me?`self-end rounded-[28px] rounded-br-none ${mark}`:"self-start rounded-[28px] rounded-bl-none border-3 border-current")}>{item.text}</li>)}</ul>;
 return <div className="flex size-full flex-col">
  <div className="min-h-0 flex-1"><Chart art={art} mark={mark}/></div>
  {art.caption&&<p className="mt-5 text-base font-bold opacity-80 max-md:mt-2 max-md:text-xs">{art.caption}</p>}
 </div>;
}

function Chart({art,mark}:{art:Exclude<StoryArt,{kind:"photo"|"talk"}>;mark:string}){
 if(art.kind==="columns"){
  const max=Math.max(...art.items.map(item=>item.value));
  return <ul className="flex size-full items-end gap-5 max-md:gap-3">{art.items.map(item=><li key={item.label} className="flex h-full flex-1 flex-col justify-end text-center">
   <b className="text-xl font-heavy whitespace-nowrap max-md:text-[13px]">{item.text}</b>
   <span className={cn("mt-2 block min-h-1 max-md:mt-1",item.strong?mark:"bg-current opacity-45")} style={{height:`${item.value/max*70}%`}}/>
   <span className="mt-3 text-lg font-bold whitespace-nowrap max-md:mt-1.5 max-md:text-[13px]">{item.label}</span>
  </li>)}</ul>;
 }
 if(art.kind==="ranges")return <ul className="flex size-full flex-col justify-center gap-10 max-md:gap-4">{art.items.map(item=><li key={item.label}>
  <p className="flex items-baseline justify-between gap-3 text-xl font-bold max-md:text-[13px]"><span>{item.label}</span><b className="font-heavy">{item.text}</b></p>
  <span className="relative mt-3 block h-14 max-md:mt-1.5 max-md:h-7"><span className="absolute inset-0 bg-current opacity-15"/><span className={cn("absolute inset-y-0",mark)} style={{left:`${item.from/art.max*100}%`,width:`${(item.to-item.from)/art.max*100}%`}}/></span>
 </li>)}</ul>;
 if(art.kind==="list")return <ul className="flex size-full flex-col justify-center gap-3 max-md:gap-1.5">{art.items.map(item=><li key={item.text} className={cn("flex min-h-[72px] items-center gap-5 px-6 text-2xl font-heavy max-md:min-h-9 max-md:gap-3 max-md:px-3.5 max-md:text-[15px]",item.strong?mark:"border-2 border-current")}>
  <span className="min-w-7 shrink-0 text-[28px] leading-none max-md:min-w-4 max-md:text-xl">{item.mark}</span>{item.text}
 </li>)}</ul>;
 return <ul className="grid size-full grid-cols-2 content-center gap-4 max-md:gap-2">{art.items.map(item=><li key={item.label} className={cn("flex h-36 flex-col justify-between p-5 max-md:h-[72px] max-md:p-3",item.open?"border-4 border-dashed border-current max-md:border-2":mark)}>
  <b className="text-xl font-heavy whitespace-nowrap max-md:text-sm">{item.label}</b><span className={cn(poster,"text-right text-[38px] leading-none whitespace-nowrap max-md:text-xl")}>{item.value??(item.open?"?":"✓")}</span>
 </li>)}</ul>;
}

/** Card news shown one big slide at a time: swipe on a phone, arrows on a computer. */
export function StorySlides({cards}:{cards:StoryCard[]}){
 const track=useRef<HTMLOListElement>(null);
 const [at,setAt]=useState(0);
 const last=cards.length-1;
 const go=(next:number)=>{const el=track.current,slide=el?.children[Math.min(Math.max(next,0),last)] as HTMLElement|undefined;if(!el||!slide)return;
  el.scrollTo({left:slide.offsetLeft-el.offsetLeft,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
 const onScroll=()=>{const el=track.current;if(!el)return;
  if(el.scrollLeft+el.clientWidth>=el.scrollWidth-4)return setAt(last);
  const lefts=[...el.children].map(child=>Math.abs((child as HTMLElement).offsetLeft-el.offsetLeft-el.scrollLeft));
  setAt(lefts.indexOf(Math.min(...lefts)));};
 const arrow="flex size-14 cursor-pointer items-center justify-center rounded-full bg-ink text-white hover:bg-brand disabled:cursor-default disabled:bg-gray-300 max-md:size-11";
 return <section aria-label="카드 뉴스">
  <ol ref={track} onScroll={onScroll} tabIndex={0} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] max-md:-mx-4 max-md:gap-3 max-md:px-4 max-md:[scroll-padding:16px]">
   {cards.map((card,i)=>{const art:StoryArt|undefined=card.art??(card.photo?{kind:"photo",src:card.photo}:undefined);return <li key={i} className={cn("grid h-[500px] w-[93%] shrink-0 snap-start grid-cols-2 overflow-hidden [word-break:keep-all] max-md:h-[500px] max-md:w-[90%] max-md:grid-cols-1 max-md:grid-rows-[auto_1fr]",tones[card.tone])}>
    <div className="flex flex-col p-14 pr-6 max-md:p-6 max-md:pb-4">
     <p className={cn(poster,"text-[30px] leading-[1.25] tracking-[-.02em] opacity-75 max-md:text-xl")}>{card.lead}</p>
     <p className={cn(poster,"mt-6 text-[88px] leading-[1.06] tracking-[-.04em] max-md:mt-3 max-md:text-[54px]")}>{card.big.map(line=><span key={line} className={cn("block whitespace-nowrap",line===card.accent&&"text-brand")}>{line} </span>)}</p>
     <p className="mt-auto text-xl font-bold leading-[1.6] max-md:mt-3 max-md:text-[15px]">{card.note}</p>
    </div>
    {art&&<div className={cn("relative min-h-0",art.kind!=="photo"&&"p-14 pl-6 max-md:p-6 max-md:pt-0")}><Art art={art} mark={marks[card.tone]}/></div>}
   </li>;})}
  </ol>
  <div className="mt-5 flex items-center justify-between">
   <p aria-live="polite" className="text-xl font-heavy max-md:text-lg"><span className="text-brand">{at+1}</span> / {cards.length}</p>
   <div className="flex gap-2">
    <button type="button" aria-label="이전 카드" disabled={at===0} onClick={()=>go(at-1)} className={arrow}><ChevronLeft size={26}/></button>
    <button type="button" aria-label="다음 카드" disabled={at===last} onClick={()=>go(at+1)} className={arrow}><ChevronRight size={26}/></button>
   </div>
  </div>
 </section>;
}
