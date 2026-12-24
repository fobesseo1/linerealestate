"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ArrowRight,ChevronDown} from "lucide-react";
import {StoryPanel} from "@/components/site/story-cards";
import {stories,storyHref} from "@/lib/stories";
import {storyThemes} from "@/lib/story-questions";
import {cn} from "@/lib/utils";

const poster="font-heavy";

/** One column grid for the whole page: heading, theme boxes, hooks and cards share the same halves and gaps (12px, 8px on phones).
 * Pick one of four themes and see only its questions. Every answer stays in the HTML, so search engines and AI read all of them. */
export function StoryThemes(){
 const [active,setActive]=useState(storyThemes[0].id);
 // The theme lives in the address, so coming back from a story lands on the same theme.
 useEffect(()=>{const id=location.hash.slice(1);if(storyThemes.some(theme=>theme.id===id))setActive(id);},[]);
 const pick=(id:string)=>{setActive(id);history.replaceState(history.state,"",`#${id}`);};
 return <>
  <div role="group" aria-label="주제 고르기" className="grid auto-rows-fr grid-cols-4 gap-3 max-lg:grid-cols-2 max-md:gap-2">
   {storyThemes.map((theme,i)=>{const on=theme.id===active;return <button key={theme.id} type="button" aria-pressed={on} onClick={()=>pick(theme.id)} className={cn("flex cursor-pointer flex-col border-2 p-5 text-left transition-colors max-md:p-3",on?"border-brand bg-brand text-white":"border-gray-300 bg-white text-ink")}>
    <span className={cn("flex items-baseline justify-between text-sm font-bold",on?"text-white":"text-gray-700")}><span className={cn(poster,"text-[28px] leading-none max-md:text-2xl",!on&&"text-brand")}>{i+1}</span>질문 {theme.questions.length}개</span>
    <span className={cn(poster,"mt-3 block text-[27px] leading-tight tracking-[-.03em] max-md:mt-2 max-md:text-lg")}>{theme.title}</span>
   </button>;})}
  </div>
  {storyThemes.map((theme,t)=><section key={theme.id} hidden={theme.id!==active} aria-label={theme.title} className="mt-10 max-md:mt-7">
   <h2 className="border-b-2 border-ink pb-4 text-[32px] font-heavy leading-tight tracking-[-1px] max-md:text-2xl"><span className="mr-3 text-brand">{t+1}</span>{theme.title}</h2>
   {theme.questions.map(({q,hook,a,slug,cards=[]},i)=>{
    const story=stories.find(item=>item.slug===slug);
    return <details key={q} open={i===0} className="group border-b border-gray-300">
     <summary className="grid cursor-pointer list-none grid-cols-[52px_calc(50%-78px)_1fr_24px] items-center gap-x-4 py-6 max-md:grid-cols-[34px_1fr_24px] max-md:gap-x-2 max-md:py-5 [&::-webkit-details-marker]:hidden">
      <span className="text-lg font-heavy text-gray-600 max-md:self-start max-md:pt-1 max-md:text-base">{t+1}-{i+1}</span>
      <h3 className="text-[22px] font-heavy leading-[1.4] tracking-[-.6px] group-hover:underline max-md:text-xl">{q}</h3>
      <p className="text-lg font-bold leading-[1.5] text-brand max-md:col-start-2 max-md:row-start-2 max-md:mt-1 max-md:text-base">{hook}</p>
      <ChevronDown aria-hidden size={24} className="transition-transform group-open:rotate-180 max-md:col-start-3 max-md:row-start-1 max-md:mt-0.5 max-md:self-start"/>
     </summary>
     <div className="grid grid-cols-2 items-start gap-x-3 gap-y-6 pb-9 max-lg:grid-cols-1 max-lg:pl-17 max-md:pl-0">
      <div className="pr-8 pl-17 max-lg:p-0">
       {a.map(text=><p key={text} className="mb-2 text-lg leading-[1.8] text-gray-900">{text}</p>)}
       {story&&<Link href={storyHref(story)} aria-label={`${story.title} 자세히 보기`} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-sm bg-ink px-6 text-lead font-bold text-white hover:bg-brand">자세히 보기 <ArrowRight size={18}/></Link>}
      </div>
      {story&&<ul className="grid grid-cols-3 gap-3 max-md:grid-cols-2 max-md:gap-2">
       {cards.map(n=><li key={n} className="max-md:nth-3:hidden"><Link href={storyHref(story)} tabIndex={-1} className="block transition-opacity hover:opacity-85"><StoryPanel card={story.cards[n]} compact/></Link></li>)}
      </ul>}
     </div>
    </details>;
   })}
  </section>)}
 </>;
}
