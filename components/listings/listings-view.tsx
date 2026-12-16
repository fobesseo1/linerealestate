"use client";
import {useEffect,useRef} from "react";
import {useSearchParams} from "next/navigation";
import {ChevronLeft,ChevronRight,RotateCcw} from "lucide-react";
import {Button} from "@/components/ui/button";
import {NativeSelect} from "@/components/ui/native-select";
import {usePublications} from "@/lib/content/use-publications";
import type {Publication} from "@/lib/content/types";
import {filterKeys,areaInStep,areaSteps,floorIds,floorSteps,inStep,rentSteps,salePriceSteps,type Step} from "@/lib/content/format";
import {cn} from "@/lib/utils";
import {CompactListingCard,ListingCard} from "./listing-card";
import {rememberList} from "./last-list";

type ListingFilters={type?:"lease"|"sale";rent?:string;price?:string;area?:string;floor?:string;q?:string;page?:number};


const perPage=12;


function toQuery(f:ListingFilters){
 const params=new URLSearchParams();
 if(f.type)params.set("type",f.type);
 for(const key of filterKeys)if(f[key])params.set(key,f[key]);
 if(f.page&&f.page>1)params.set("page",String(f.page));
 const query=params.toString();
 return query?`?${query}`:"";
}

function fromQuery(params:{get:(key:string)=>string|null}){
 const type=params.get("type");
 const filters:ListingFilters={type:type==="lease"||type==="sale"?type:undefined,page:Number(params.get("page"))||undefined};
 for(const key of filterKeys)filters[key]=params.get(key)||undefined;
 return filters;
}

/** Public listings. The address is the only place filters and the page number live, so shared links and the browser's back button show the same list. */
export function ListingsView({initial}:{initial:Publication[]|null}){
 const {items,failed}=usePublications(initial);
 const filters=fromQuery(useSearchParams()),query=toQuery(filters);
 const show=(next:ListingFilters)=>window.history.replaceState(null,"",`/listings${toQuery(next)}`);
 const top=useRef<HTMLDivElement>(null);
 // Any filter change starts again from the first page.
 const setFilters=(next:ListingFilters)=>show({...next,page:undefined});
 useEffect(()=>rememberList(query),[query]);
 const sale=filters.type==="sale";
 const title=filters.type==="sale"?"산본 상가 매매":filters.type==="lease"?"산본 상가 임대차":"산본 상가 매물";
 const shown=items.filter(({content:c})=>c.kind!=="work"
  &&(filters.type!=="lease"||c.kind==="lease")
  &&(filters.type!=="sale"||c.kind==="sale")
  &&(sale||inStep(c.rent,filters.rent,rentSteps))
  &&(!sale||inStep(c.salePrice,filters.price,salePriceSteps))
  &&areaInStep(c.area,filters.area)
  &&(!filters.floor||floorIds(c.floor).includes(filters.floor))
  &&(!filters.q||`${c.title} ${c.industry} ${c.showMap?c.address:""}`.includes(filters.q)));
 const pages=Math.max(1,Math.ceil(shown.length/perPage)),page=Math.min(filters.page||1,pages);
 return <>
  <section className="page pt-10 max-md:pt-6">
   <h1 className="text-[clamp(27px,3vw,44px)] font-heavy tracking-[-1px]">{title}</h1>
   <div className="mb-5 flex flex-wrap items-center justify-between gap-5 border-b border-t border-b-gray-200 border-t-[#222] py-5 max-md:flex-col max-md:items-start max-md:gap-3">
    <div className="flex items-center gap-3 text-xs max-md:w-full max-md:flex-wrap">
     {sale?<StepSelect label="매매가" all="매매가 전체" steps={salePriceSteps} value={filters.price} onChange={price=>setFilters({...filters,price})}/>
      :<StepSelect label="월세" all="월세 전체" steps={rentSteps} value={filters.rent} onChange={rent=>setFilters({...filters,rent})}/>}
     <StepSelect label="평수" all="평수 전체" steps={areaSteps} value={filters.area} onChange={area=>setFilters({...filters,area})}/>
     <StepSelect label="층수" all="층수 전체" steps={floorSteps.map(([id,label])=>({id,label,min:0,max:0}))} value={filters.floor} onChange={floor=>setFilters({...filters,floor})}/>
     <Button variant="outline" aria-label="조건 초기화" title="조건 초기화" className="size-11 rounded-sm bg-white p-0 text-gray-900 hover:bg-gray-50" onClick={()=>setFilters({type:filters.type})}><RotateCcw size={18}/></Button>
    </div>
    <span className="text-xs text-gray-800 max-md:hidden">사진과 조건을 확인하고, 현장에서 함께 살펴보세요.</span>
   </div>
  </section>
  {shown.length?<section ref={top} className="page scroll-mt-6 pb-18 pt-2">
   <p className="mb-4 text-xs text-gray-600"><b className="text-ink">{shown.length}개</b> 매물 · 김영선 공인중개사가 확인하고 게시한 자료입니다.</p>
   <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-3">
    {shown.slice((page-1)*perPage,page*perPage).map(item=><CompactListingCard key={item.id} item={item}/>)}
   </div>
   {pages>1&&<Pagination page={page} pages={pages} href={n=>`/listings${toQuery({...filters,page:n})}`} onPage={next=>{show({...filters,page:next});top.current?.scrollIntoView({behavior:"smooth"});}}/>}
  </section>
   :<EmptyState>{failed?"자료를 불러오지 못했습니다. 새로고침해 주세요.":"조건에 맞는 공개 매물이 없습니다. 조건을 넓혀 살펴보세요."}</EmptyState>}
 </>;
}

export function WorksView({initial}:{initial:Publication[]|null}){
 const {items,failed}=usePublications(initial);
 const works=items.filter(item=>item.content.kind==="work");
 if(!works.length)return <EmptyState>{failed?"사례를 불러오지 못했습니다. 새로고침해 주세요.":"아직 게시된 중개 사례가 없습니다."}</EmptyState>;
 return <CardGrid title="계약 너머, 오픈까지 함께한 사례" heading="h1">{works.map(item=><ListingCard key={item.id} item={item}/>)}</CardGrid>;
}

function CardGrid({title,heading:Heading="h2",children}:{title:string;heading?:"h1"|"h2";children:React.ReactNode}){
 return <section className="page pb-18 pt-7">
  <div className="mb-4"><Heading className="text-[30px] font-extrabold leading-normal tracking-[-1px]">{title}</Heading><p className="mb-5 mt-3 text-xs text-gray-500">김영선 공인중개사가 확인하고 게시한 자료입니다.</p></div>
  <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">{children}</div>
 </section>;
}

export function EmptyState({children}:{children:React.ReactNode}){
 return <div className="page flex min-h-65 flex-col items-center justify-center gap-4 p-8 text-center text-gray-600">{children}</div>;
}

function StepSelect({label,all,steps,value,onChange}:{label:string;all:string;steps:Step[];value?:string;onChange:(value:string|undefined)=>void}){
 return <NativeSelect aria-label={label} value={value||"all"} wrapperClassName="min-w-38 max-md:min-w-0 max-md:flex-[1_1_40%]" onChange={event=>onChange(event.target.value==="all"?undefined:event.target.value)}>
  <option value="all">{all}</option>
  {steps.map(step=><option key={step.id} value={step.id}>{step.label}</option>)}
 </NativeSelect>;
}

// Page numbers are real links (/listings?page=2) so search engines can reach every listing; clicks stay in-page.
function Pagination({page,pages,href,onPage}:{page:number;pages:number;href:(page:number)=>string;onPage:(page:number)=>void}){
 const item="grid size-10 place-items-center border border-gray-300 bg-white text-sm disabled:opacity-35";
 return <nav aria-label="매물 페이지" className="mt-10 flex items-center justify-center gap-2">
  <button className={item} disabled={page===1} onClick={()=>onPage(page-1)} aria-label="이전 페이지"><ChevronLeft size={16}/></button>
  {Array.from({length:pages},(_,i)=>i+1).map(n=><a key={n} href={href(n)} onClick={event=>{event.preventDefault();onPage(n);}} aria-current={n===page?"page":undefined} className={cn(item,n===page&&"border-ink bg-ink font-bold text-white")}>{n}</a>)}
  <button className={item} disabled={page===pages} onClick={()=>onPage(page+1)} aria-label="다음 페이지"><ChevronRight size={16}/></button>
 </nav>;
}
