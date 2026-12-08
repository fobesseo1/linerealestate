"use client";
import Link from "next/link";
import {useRef,useState,type ReactNode} from "react";
import {ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";
import {cn} from "@/lib/utils";

import {calculators} from "@/lib/calculators";

/** 만원 → "1억 2,345만원" / "85.5만원". Rounds to 0.1만원 (1,000원). */
export function manwon(value:number){
 if(!Number.isFinite(value))return "-";
 const sign=value<0?"−":"",n=Math.round(Math.abs(value)*10)/10;
 if(n<10000)return `${sign}${n.toLocaleString("ko-KR")}만원`;
 const rest=Math.round((n%10000)*10)/10;
 return `${sign}${Math.floor(n/10000).toLocaleString("ko-KR")}억${rest?` ${rest.toLocaleString("ko-KR")}만`:""}원`;
}
/** 만원 → "2,700,000원" */
export const won=(value:number)=>`${Math.round(value*10000).toLocaleString("ko-KR")}원`;
export const percent=(value:number,digits=2)=>Number.isFinite(value)?`${value.toFixed(digits)}%`:"-";

/** Home section: the calculator cards in a row that scrolls sideways, with ‹ › buttons. */
export function CalculatorCarousel(){
 const row=useRef<HTMLDivElement>(null);
 const move=(step:number)=>{const el=row.current;if(el)el.scrollBy({left:step*el.clientWidth*0.8,behavior:"smooth"});};
 const arrow="absolute top-1/2 z-2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm hover:border-ink max-md:size-9";
 return <div className="relative">
  <button aria-label="이전 계산기" onClick={()=>move(-1)} className={cn(arrow,"-left-5 max-md:-left-2")}><ChevronLeft size={18}/></button>
  <div ref={row} className="grid snap-x snap-mandatory auto-cols-[calc((100%-48px)/3)] grid-flow-col gap-6 overflow-x-auto pb-2 [scrollbar-width:none] max-lg:auto-cols-[calc((100%-24px)/2)] max-md:auto-cols-[85%] max-md:gap-3">
   {calculators.map(({slug,title,summary,icon:Icon})=><Link key={slug} href={`/calculators/${slug}`} className="group flex snap-start flex-col gap-3 rounded-md border border-gray-200 bg-white p-6 transition-colors hover:border-brand max-md:p-5">
    <Icon size={22} className="text-brand"/>
    <b className="flex items-center justify-between text-lead font-heavy">{title}<ArrowUpRight size={18} className="text-gray-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"/></b>
    <span className="text-xs text-gray-600">{summary}</span>
   </Link>)}
  </div>
  <button aria-label="다음 계산기" onClick={()=>move(1)} className={cn(arrow,"-right-5 max-md:-right-2")}><ChevronRight size={18}/></button>
 </div>;
}

/* ---------- shared pieces ---------- */

function NumberField({label,unit="만원",value,onChange,hint,step="any"}:{label:string;unit?:string;value:number;onChange:(value:number)=>void;hint?:string;step?:string}){
 // Keep what the person typed, so clearing a box leaves it empty instead of "0" (typing then made "022").
 const [text,setText]=useState(Number.isFinite(value)?String(value):"");
 const shown=(Number(text)||0)===value?text:String(value);
 function change(raw:string){
  let next=raw.replace(/[^0-9.]/g,"").replace(/(\..*)\./g,"$1").replace(/^0+(?=\d)/,"");
  if(step!=="any"&&!step.includes("."))next=next.replace(/\..*/,"");
  setText(next);
  onChange(Number(next)||0);
 }
 return <label className="flex flex-col gap-1.5">
  <span className="text-xs font-semibold text-gray-800">{label}</span>
  <span className="flex items-center gap-2 rounded-sm border border-gray-300 bg-white px-3 focus-within:border-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
   <input type="text" inputMode="decimal" value={shown} onChange={event=>change(event.target.value)} className="h-11 min-w-0 flex-1 rounded-none border-0 bg-transparent text-md font-semibold outline-none focus-visible:outline-none max-md:text-base"/>
   <span className="shrink-0 text-xs text-gray-500">{unit}</span>
  </span>
  {hint&&<small className="text-caption leading-normal text-gray-500">{hint}</small>}
 </label>;
}

function Choice<T extends string>({label,value,options,onChange}:{label:string;value:T;options:[T,string][];onChange:(value:T)=>void}){
 return <fieldset className="flex flex-col gap-1.5">
  <legend className="mb-1.5 text-xs font-semibold text-gray-800">{label}</legend>
  <div className="flex flex-wrap gap-2">{options.map(([id,text])=><button key={id} type="button" aria-pressed={value===id} onClick={()=>onChange(id)} className="h-11 rounded-sm border border-gray-300 bg-white px-4 text-body aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{text}</button>)}</div>
 </fieldset>;
}

function Panel({title,children,className}:{title?:string;children:ReactNode;className?:string}){
 return <section className={cn("rounded-md border border-gray-200 bg-white p-6 max-md:p-4",className)}>
  {title&&<h2 className="mb-5 text-lead font-heavy">{title}</h2>}
  {children}
 </section>;
}

function Result({rows,total}:{rows:[string,string][];total?:[string,string]}){
 return <dl className="flex flex-col">
  {rows.map(([label,value])=><div key={label} className="flex items-baseline justify-between gap-4 border-b border-gray-100 py-3 text-body"><dt className="text-gray-600">{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}
  {total&&<div className="mt-3 flex items-baseline justify-between gap-4 rounded-sm bg-brand-tint px-4 py-4"><dt className="text-sm font-bold">{total[0]}</dt><dd className="text-right text-2xl font-heavy text-brand max-md:text-xl">{total[1]}</dd></div>}
 </dl>;
}

export function Note({children,className}:{children:ReactNode;className?:string}){
 return <div className={cn("mt-6 rounded-md bg-gray-50 p-5 text-caption leading-[1.8] text-gray-600 [&_li]:ml-4 [&_li]:list-disc",className)}>{children}</div>;
}

const grid="grid grid-cols-2 gap-4 max-md:grid-cols-1";

/* ---------- 1. 점포 비용 비교 ---------- */

type Store={deposit:number;rent:number;management:number;premium:number;interior:number};
const blankStore:Store={deposit:3000,rent:200,management:20,premium:0,interior:3000};

export function StoreCostCalculator(){
 const [stores,setStores]=useState<[Store,Store]>([{...blankStore},{deposit:5000,rent:150,management:15,premium:3000,interior:2000}]);
 const [months,setMonths]=useState(24);
 const [vat,setVat]=useState<"yes"|"no">("yes");
 const set=(i:0|1,key:keyof Store,value:number)=>setStores(s=>{const next=[...s] as [Store,Store];next[i]={...next[i],[key]:value};return next;});
 const calc=(s:Store)=>{
  const monthly=s.rent*(vat==="yes"?1.1:1)+s.management;
  const start=s.deposit+s.premium+s.interior;
  // 보증금 comes back at the end, so it is not part of what the store "costs" over the term.
  const spent=s.premium+s.interior+monthly*months;
  return {monthly,start,spent,converted:s.deposit+s.rent*100};
 };
 const results=stores.map(calc);
 const cheaper=results[0].spent===results[1].spent?null:results[0].spent<results[1].spent?0:1;
 return <>
  <Panel className="mb-6"><div className={grid}>
   <NumberField label="비교할 계약 기간" unit="개월" step="1" value={months} onChange={setMonths} hint="상가 임대차는 보통 2년(24개월) 단위로 계약해요."/>
   <Choice label="월세 부가세(10%)" value={vat} options={[["yes","월세에 더하기"],["no","더하지 않기"]]} onChange={setVat}/>
  </div></Panel>
  <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
   {stores.map((s,i)=>{const r=results[i];return <Panel key={i} title={`${i?"B":"A"} 점포`} className={cn(cheaper===i&&"border-2 border-brand")}>
    <div className="mb-5 flex flex-col gap-4">
     <NumberField label="보증금" value={s.deposit} onChange={v=>set(i as 0|1,"deposit",v)}/>
     <NumberField label="월세" value={s.rent} onChange={v=>set(i as 0|1,"rent",v)}/>
     <NumberField label="관리비 (월)" value={s.management} onChange={v=>set(i as 0|1,"management",v)}/>
     <NumberField label="권리금" value={s.premium} onChange={v=>set(i as 0|1,"premium",v)} hint="없으면 0을 넣어요."/>
     <NumberField label="인테리어·시설 공사비" value={s.interior} onChange={v=>set(i as 0|1,"interior",v)}/>
    </div>
    <Result rows={[["처음에 필요한 돈 (보증금+권리금+공사비)",manwon(r.start)],["매달 나가는 돈 (월세+관리비)",manwon(r.monthly)],["환산보증금 (보증금+월세×100)",manwon(r.converted)]]} total={[`${months}개월 동안 쓰는 돈`,manwon(r.spent)]}/>
    {cheaper===i&&<p className="mt-3 text-xs font-bold text-brand">{months}개월 기준으로 {manwon(Math.abs(results[0].spent-results[1].spent))} 덜 들어요.</p>}
   </Panel>;})}
  </div>
  <Note><ul>
   <li>‘쓰는 돈’은 권리금, 공사비, 계약 기간의 월세·관리비를 더한 값이에요. 보증금은 계약이 끝나면 돌려받는 돈이라 빼고 계산했어요.</li>
   <li>권리금은 나중에 다음 임차인에게 다시 받을 수도 있지만, 받을 수 있다고 정해진 돈이 아니어서 쓰는 돈에 넣었어요.</li>
   <li>환산보증금은 상가건물 임대차보호법이 어디까지 적용되는지 따질 때 쓰는 값이에요.</li>
   <li>입력한 숫자로 계산한 참고용 예시예요. 실제 조건은 매물마다 다르니 상담할 때 함께 확인해요.</li>
  </ul></Note>
 </>;
}

/* ---------- 2. 상가 투자수익률 ---------- */

export function YieldCalculator(){
 const [v,setV]=useState({price:50000,deposit:5000,rent:250,loan:20000,rate:4.5,taxRate:4.6,other:500,vacancy:0});
 const set=(key:keyof typeof v)=>(value:number)=>setV(s=>({...s,[key]:value}));
 const tax=v.price*v.taxRate/100;
 const equity=v.price+tax+v.other-v.deposit-v.loan;
 const income=v.rent*(12-Math.min(12,v.vacancy));
 const interest=v.loan*v.rate/100;
 const net=income-interest;
 const yieldOnEquity=equity>0?net/equity*100:NaN;
 const simple=v.price-v.deposit>0?v.rent*12/(v.price-v.deposit)*100:NaN;
 return <div className="grid grid-cols-[1.1fr_1fr] gap-6 max-lg:grid-cols-1">
  <Panel title="입력"><div className={grid}>
   <NumberField label="매매가" value={v.price} onChange={set("price")}/>
   <NumberField label="임대 보증금" value={v.deposit} onChange={set("deposit")} hint="임차인에게 받는 보증금이에요."/>
   <NumberField label="월세" value={v.rent} onChange={set("rent")}/>
   <NumberField label="공실 예상" unit="개월/년" step="1" value={v.vacancy} onChange={set("vacancy")} hint="1년 중 월세를 못 받을 것 같은 달 수예요."/>
   <NumberField label="대출금" value={v.loan} onChange={set("loan")}/>
   <NumberField label="대출 금리" unit="%/년" value={v.rate} onChange={set("rate")}/>
   <NumberField label="취득세 등 세율" unit="%" value={v.taxRate} onChange={set("taxRate")} hint="상가는 보통 4.6%예요 (취득세 4% + 농어촌특별세 0.2% + 지방교육세 0.4%)."/>
   <NumberField label="기타 매입 비용" value={v.other} onChange={set("other")} hint="중개보수, 법무사 비용 등이에요."/>
  </div></Panel>
  <Panel title="결과">
   <Result rows={[
    ["취득세 등",manwon(tax)],
    ["실제 내 돈 (매매가+세금+기타 − 보증금 − 대출)",manwon(equity)],
    ["1년 월세 수입",manwon(income)],
    ["1년 대출 이자",manwon(interest)],
    ["1년 순수익 (월세 수입 − 이자)",manwon(net)],
    ["단순 수익률 (대출·세금 빼고)",percent(simple)],
   ]} total={["내 돈 대비 수익률",percent(yieldOnEquity)]}/>
   {equity<=0&&<p className="mt-3 text-xs text-brand">보증금과 대출이 매입 비용보다 커서 내 돈 대비 수익률을 계산할 수 없어요.</p>}
  </Panel>
  <Note className="col-span-full mt-0"><ul>
   <li>내 돈 대비 수익률 = (1년 월세 수입 − 1년 대출 이자) ÷ (매매가 + 취득세 등 + 기타 비용 − 보증금 − 대출금) × 100</li>
   <li>단순 수익률 = 1년 월세 ÷ (매매가 − 보증금) × 100. 대출과 세금을 넣지 않은 값이에요.</li>
   <li>재산세, 종합소득세, 건물 수선비, 중개보수 같은 보유·운영 비용은 넣지 않았어요. 실제 수익률은 이보다 낮을 수 있어요.</li>
   <li>세율은 상가 유상 취득의 일반 세율이에요. 사는 사람과 물건에 따라 다를 수 있으니 세무 전문가에게 확인해 주세요.</li>
  </ul></Note>
 </div>;
}

/* ---------- 3. 창업비용 ---------- */

export function StartupCostCalculator(){
 const [v,setV]=useState({pyeong:15,deposit:3000,rent:200,management:20,premium:0,interiorPer:200,equipment:1500,sign:300,stock:300,etc:200,reserveMonths:3});
 const set=(key:keyof typeof v)=>(value:number)=>setV(s=>({...s,[key]:value}));
 const interior=v.pyeong*v.interiorPer;
 // 중개보수 상한 for 상가 임대차: 0.9% of 보증금 + 월세×100 (×70 when that total is under 5,000만원), plus 부가세 10%.
 const base=v.deposit+v.rent*100<5000?v.deposit+v.rent*70:v.deposit+v.rent*100;
 const brokerage=base*0.009*1.1;
 const monthly=v.rent*1.1+v.management;
 const reserve=monthly*v.reserveMonths;
 const items:[string,number][]=[["보증금",v.deposit],["권리금",v.premium],[`인테리어 (${v.pyeong}평 × ${manwon(v.interiorPer)})`,interior],["주방·집기·설비",v.equipment],["간판",v.sign],["첫 재료·물품",v.stock],["중개보수 상한 (부가세 포함)",brokerage],["기타 (인허가·보험·홍보 등)",v.etc],[`여유 운영자금 (${v.reserveMonths}개월 월세·관리비)`,reserve]];
 const total=items.reduce((sum,[,n])=>sum+n,0);
 return <div className="grid grid-cols-[1.1fr_1fr] gap-6 max-lg:grid-cols-1">
  <Panel title="입력"><div className={grid}>
   <NumberField label="전용면적" unit="평" value={v.pyeong} onChange={set("pyeong")} hint={`약 ${(v.pyeong*3.3058).toFixed(1)}㎡`}/>
   <NumberField label="인테리어 평당 비용" value={v.interiorPer} onChange={set("interiorPer")} hint="업종과 마감 수준에 따라 크게 달라요. 견적을 받아 넣어 주세요."/>
   <NumberField label="보증금" value={v.deposit} onChange={set("deposit")}/>
   <NumberField label="월세" value={v.rent} onChange={set("rent")}/>
   <NumberField label="관리비 (월)" value={v.management} onChange={set("management")}/>
   <NumberField label="권리금" value={v.premium} onChange={set("premium")}/>
   <NumberField label="주방·집기·설비" value={v.equipment} onChange={set("equipment")}/>
   <NumberField label="간판" value={v.sign} onChange={set("sign")}/>
   <NumberField label="첫 재료·물품" value={v.stock} onChange={set("stock")}/>
   <NumberField label="기타 비용" value={v.etc} onChange={set("etc")}/>
   <NumberField label="여유 운영자금" unit="개월" step="1" value={v.reserveMonths} onChange={set("reserveMonths")} hint="매출이 자리 잡을 때까지 버틸 월세·관리비예요."/>
  </div></Panel>
  <Panel title="결과">
   <Result rows={items.map(([label,n])=>[label,manwon(n)])} total={["창업에 필요한 돈",manwon(total)]}/>
   <p className="mt-3 text-xs text-gray-600">이 가운데 보증금 {manwon(v.deposit)}은 계약이 끝나면 돌려받는 돈이에요.</p>
  </Panel>
  <Note className="col-span-full mt-0"><ul>
   <li>입력한 숫자로 더한 참고용 계산이에요. 인테리어·설비 비용은 업종과 마감 수준에 따라 크게 달라서, 실제 견적을 받아 넣는 것이 정확해요.</li>
   <li>월세에는 부가세 10%를 더해 운영자금을 계산했어요.</li>
   <li>중개보수는 상가 임대차의 법정 상한(0.9%)으로 계산했어요. 실제 금액은 이 안에서 협의해요.</li>
   <li>가맹비, 교육비, 인건비, 개업 후 매출은 넣지 않았어요.</li>
  </ul></Note>
 </div>;
}

/* ---------- 4. 중개보수 ---------- */

export function BrokerageCalculator(){
 const [kind,setKind]=useState<"lease"|"sale">("lease");
 const [v,setV]=useState({price:50000,deposit:3000,rent:200,rate:0.9});
 const [vat,setVat]=useState<"general"|"simple">("general");
 const set=(key:keyof typeof v)=>(value:number)=>setV(s=>({...s,[key]:value}));
 const rate=Math.min(0.9,v.rate);
 const hundred=v.deposit+v.rent*100,small=hundred<5000;
 const base=kind==="sale"?v.price:small?v.deposit+v.rent*70:hundred;
 const fee=base*rate/100;
 const tax=vat==="general"?fee*0.1:0;
 return <div className="grid grid-cols-[1.1fr_1fr] gap-6 max-lg:grid-cols-1">
  <Panel title="입력"><div className="flex flex-col gap-5">
   <Choice label="거래 종류" value={kind} options={[["lease","임대차"],["sale","매매"]]} onChange={setKind}/>
   <div className={grid}>
    {kind==="sale"?<NumberField label="매매가" value={v.price} onChange={set("price")}/>
     :<><NumberField label="보증금" value={v.deposit} onChange={set("deposit")}/><NumberField label="월세" value={v.rent} onChange={set("rent")}/></>}
    <NumberField label="중개보수 요율" unit="%" value={v.rate} onChange={set("rate")} hint="상가는 0.9% 안에서 중개사와 협의해 정해요. 0.9%보다 크게 넣어도 0.9%로 계산해요."/>
   </div>
   <Choice label="중개사무소 과세 유형" value={vat} options={[["general","일반과세자 (부가세 10%)"],["simple","간이과세자 등 (부가세 없음)"]]} onChange={setVat}/>
  </div></Panel>
  <Panel title="결과">
   <Result rows={[
    ...(kind==="lease"?[["거래금액 계산",small?"보증금 + 월세 × 70":"보증금 + 월세 × 100"] as [string,string]]:[]),
    ["거래금액",manwon(base)],
    [`중개보수 (${rate}%)`,won(fee)],
    ["부가세",won(tax)],
   ]} total={["최대 중개보수",won(fee+tax)]}/>
  </Panel>
  <Note className="col-span-full mt-0"><ul>
   <li>상가(주택이 아닌 건물)의 중개보수는 매매·임대차 모두 거래금액의 0.9% 안에서 중개사와 의뢰인이 협의해 정해요 (공인중개사법 시행규칙 제20조제4항).</li>
   <li>임대차 거래금액은 보증금 + 월세 × 100이에요. 이 합계가 5,000만원보다 적으면 보증금 + 월세 × 70으로 다시 계산해요.</li>
   <li>중개보수는 거래 당사자 양쪽이 각각 내요. 위 금액은 한쪽이 내는 최대 금액이에요.</li>
   <li>부가세는 중개사무소가 일반과세자일 때 더해져요.</li>
  </ul></Note>
 </div>;
}
