import type {ReactNode} from "react";
import {ChevronRight} from "lucide-react";
import {Badge} from "@/components/ui/badge";
import {Card} from "@/components/ui/card";
import type {Kpi,Row,Source,Stats} from "@/lib/visits/stats";
import {DayChart} from "./day-chart";

const fmt=(n:number)=>n.toLocaleString("ko-KR");

export function StatsView({stats:s,days}:{stats:Stats;days:number}){
 const empty="이 기간에는 기록이 없어요.";
 return <div className="grid gap-4">
  {s.alert&&<Card role="status" className="border-l-4 border-l-brand p-4 text-sm font-semibold">⚠ {s.alert}</Card>}
  <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">{s.kpis.map(k=><Tile key={k.label} k={k} days={days}/>)}</div>
  <Section title="최근 30일" desc="맨 오른쪽은 오늘 지금까지의 수예요. 그래프를 누르면 그날 숫자가 나와요.">
   <div className="grid gap-6">
    <DayChart title="방문자" unit="명" color="var(--color-ink)" points={s.chart.map(p=>({day:p.day,n:p.people}))}/>
    <DayChart title="AI가 가져간 횟수" unit="번" color="var(--color-brand)" points={s.chart.map(p=>({day:p.day,n:p.ai}))}/>
   </div>
  </Section>
  <div className="grid grid-cols-2 items-start gap-4 max-lg:grid-cols-1">
   <Section title="들어온 곳" desc="방문이 시작된 횟수예요. 누르면 자세히 펼쳐져요.">
    {s.groups.length?s.groups.map(g=><Fold key={g.label} label={g.label} n={g.n}>
     {g.note?<><p className="text-xs text-gray-800">{g.note}</p>{g.sources.map(x=><Detail key={x.label} s={x}/>)}</>
      :g.sources.map(x=><Fold key={x.label} label={x.label} n={x.n} prev={x.prev} small><Detail s={x}/></Fold>)}
    </Fold>):<Empty>{empty}</Empty>}
   </Section>
   <Section title="많이 본 화면" desc="화면을 연 횟수예요."><Rows rows={s.pages} empty={empty}/></Section>
   <Section title="AI가 가져간 곳" desc={`‘실시간 질문’은 누군가 AI에 물어본 그 순간 읽어 간 거예요. 이 기간 ${fmt(s.liveAsks)}번이에요.`}>
    <Rows rows={s.aiBots} empty={empty}/>
    {s.aiPaths.length>0&&<><h3 className="mb-2 mt-5 text-sm font-bold">많이 가져간 화면</h3><Rows rows={s.aiPaths} empty={empty}/></>}
    {s.searchBots.length>0&&<p className="mt-4 text-xs text-gray-800">검색 로봇이 읽어 간 횟수: {s.searchBots.map(b=>`${b.label} ${fmt(b.n)}`).join(" · ")}</p>}
   </Section>
   <Section title="AI 답에서 들어온 사람" desc="챗GPT·퍼플렉시티 등이 보여 준 링크를 눌러 들어온 횟수예요."><Rows rows={s.aiVisits} empty={empty}/></Section>
  </div>
 </div>;
}

function Section({title,desc,children}:{title:string;desc:string;children:ReactNode}){
 return <Card className="min-w-0 p-6 max-md:p-5"><h2 className="text-lg font-extrabold">{title}</h2><p className="mb-4 mt-1 text-xs text-gray-800">{desc}</p>{children}</Card>;
}
const Empty=({children}:{children:ReactNode})=><p className="bg-gray-50 p-4 text-sm text-gray-800">{children}</p>;

function Change({n,prev}:{n:number;prev?:number|null}){
 if(prev==null||(prev===0&&n===0))return null;
 const percent=prev?Math.round((n-prev)/prev*100):0;
 return <span className="whitespace-nowrap text-xs text-gray-800">{prev===0?"새로 생김":percent===0?"전과 같음":`${percent>0?"▲":"▼"} ${fmt(Math.abs(percent))}%`}</span>;
}

function Tile({k,days}:{k:Kpi;days:number}){
 return <Card className="p-5">
  <p className="text-sm text-gray-800">{k.label}</p>
  <p className="mt-1 flex flex-wrap items-baseline gap-x-3"><strong className="text-[30px] font-heavy">{fmt(k.n)}<span className="ml-0.5 text-base font-bold">{k.unit}</span></strong>{k.prev!=null&&<span className="text-xs text-gray-800"><Change n={k.n} prev={k.prev}/> {days===1?"그 전날":`그 전 ${days}일`} {fmt(k.prev)}{k.unit}</span>}</p>
  <p className="mt-2 border-t border-gray-100 pt-2 text-sm">오늘 지금까지 <b>{fmt(k.today)}{k.unit}</b></p>
  {k.note&&<p className="mt-1 text-xs text-gray-800">{k.note}</p>}
 </Card>;
}

function RowLabel({r}:{r:Row}){
 return <span className="min-w-0 flex-1">
  {r.href?<a href={r.href} target="_blank" rel="noreferrer" className="hover:underline">{r.label}</a>:r.label}
  {r.badge&&<Badge className="ml-2">{r.badge}</Badge>}
  {r.sub&&<small className="block text-xs text-gray-800">{r.sub}</small>}
 </span>;
}

function Rows({rows,empty}:{rows:Row[];empty:string}){
 if(!rows.length)return <Empty>{empty}</Empty>;
 const top=Math.max(...rows.map(r=>r.n));
 return <ul className="grid gap-1">{rows.map(r=><li key={r.href||r.label} className="relative px-3 py-2 text-sm">
  <span aria-hidden className="absolute inset-y-0 left-0 rounded-r-sm bg-gray-100" style={{width:`${r.n/top*100}%`}}/>
  <span className="relative flex items-center gap-3"><RowLabel r={r}/><Change n={r.n} prev={r.prev}/><b className="tabular-nums">{fmt(r.n)}</b></span>
 </li>)}</ul>;
}

function Fold({label,n,prev,small,children}:{label:string;n:number;prev?:number|null;small?:boolean;children:ReactNode}){
 return <details className="border-t border-gray-200 first-of-type:border-t-0 [&[open]>summary>svg]:rotate-90">
  <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-2 py-2 [&::-webkit-details-marker]:hidden ${small?"text-sm":"text-md font-bold"}`}><ChevronRight size={16}/><span className="min-w-0 flex-1">{label}</span><Change n={n} prev={prev}/><b className="tabular-nums">{fmt(n)}</b></summary>
  <div className="pb-4 pl-6">{children}</div>
 </details>;
}

function Detail({s}:{s:Source}){
 return <>
  <List title="어느 글에서 왔나 (링크 꼬리표)" rows={s.campaigns}/>
  <List title="처음 연 화면" rows={s.tops}/>
  <Chips title="기기" rows={s.devices}/>
  <Chips title="많이 오는 시간" rows={s.hours}/>
 </>;
}
function List({title,rows}:{title:string;rows:Row[]}){
 return rows.length?<div className="mt-3"><h4 className="mb-1 text-xs font-bold">{title}</h4><ul className="grid gap-1">{rows.map(r=><li key={r.href||r.label} className="flex items-center gap-3 bg-gray-50 px-3 py-2 text-sm"><RowLabel r={r}/><b className="tabular-nums">{fmt(r.n)}</b></li>)}</ul></div>:null;
}
function Chips({title,rows}:{title:string;rows:Row[]}){
 return rows.length?<div className="mt-3"><h4 className="mb-1 text-xs font-bold">{title}</h4><p className="flex flex-wrap gap-2 text-xs">{rows.map(r=><span key={r.label} className="bg-gray-50 px-2 py-1">{r.label} {fmt(r.n)}</span>)}</p></div>:null;
}
