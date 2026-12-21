import type {Metadata} from "next";
import Link from "next/link";
import type {ReactNode} from "react";
import {ArrowUpRight} from "lucide-react";
import {Breadcrumb,ContactButton,EditorialHeading} from "@/components/site/editorial";

export const metadata:Metadata={
 title:"산본 상권 분석",
 description:"산본 중심상가의 역사, 산본역 이용객, 배후 인구, 점포 구성을 공공 자료로 정리했어요. 산본에서 점포를 열고 싶은 사장님을 위한 상권 안내.",
 alternates:{canonical:"/market"},
};

/*
 * Every number here comes from a public source listed in `sources` with its base date (owner decision 2026-12-03:
 * only verified public data, source and year beside each number, nothing unverified).
 * Station figures: 서울 열린데이터광장 CardSubwayStatsNew, 2026-10 daily data, 승차+하차.
 * Store counts: 소상공인시장진흥공단 상가(상권)정보, 2026-09, counted inside the 공단 상권 boundaries (lib/lab/data/gunpo-snapshot.json).
 */

const stations:[string,number,string][]=[
 ["금정",63763,"1·4호선 환승"],["범계",63335,"평촌 중심"],["서현",50856,"분당 중심"],["산본",37749,"산본 중심"],["주엽",19877,"일산"],["중동",19549,"중동"],
];

const zones:[string,number][]=[["산본역 3번 출구 (산본 중심상가)",1797],["금정역 4번 출구",618],["군포역 1번 출구",330],["산본시장",311],["군포2동 주민센터",266]];

const mix:[string,number][]=[["음식점",523],["소매",311],["미용·수리 등 생활 서비스",287],["학원·교육",171],["전문·기술 서비스",162],["병원·약국 등 보건의료",129],["운동·예술·여가",104]];

const timeline:[string,string][]=[
 ["1989년 2월","산본이 1기 신도시(분당·일산·평촌·산본·중동)로 지정됐어요. 계획 인구는 16만 8천 명이에요."],
 ["1992년 4월","첫 입주를 시작했어요. 산본역과 군포시청 사이에 계획된 상업지구가 지금의 중심상가가 됐어요."],
 ["1994년 4월","산본역이 지하철 4호선 계통으로 운행을 시작했어요. 서울 도심까지 갈아타지 않고 갈 수 있어요."],
 ["2024년 11월","노후계획도시 정비 선도지구로 산본 2곳, 4,620호가 선정됐어요."],
 ["2025년 12월","선도지구 2곳이 특별정비구역으로 지정됐어요. 정비가 끝나면 산본의 세대 수가 늘어날 예정이에요."],
];

const sources:[string,string,string][]=[
 ["산본역 등 역별 승하차 인원","서울 열린데이터광장, 지하철 호선별 역별 승하차 인원 (2026년 10월, 교통카드 기준)","https://data.seoul.go.kr/dataList/OA-12914/S/1/datasetView.do"],
 ["상권별 점포 수·업종","소상공인시장진흥공단 상가(상권)정보, 공공데이터포털 (2026년 9월 기준)","https://www.data.go.kr/data/15012005/openapi.do"],
 ["군포시·산본동 인구","행정안전부 주민등록 인구통계 (2026년 10월 말). 숫자는 이를 정리한 k-calc.com에서 확인했어요","https://jumin.mois.go.kr/statMonth.do"],
 ["1기 신도시 지정·계획 인구","국토교통부 제1기 신도시 건설 안내, 국가기록원 1기 신도시","https://theme.archives.go.kr/next/govpo/detail.do?policySeq=317"],
 ["산본 선도지구 선정","서울신문 2024년 11월 27일 기사","https://m.go.seoul.co.kr/news/2024/11/27/20241127500205"],
 ["특별정비구역 지정·사업시행자","뉴스토마토 2026년 3월 기사","https://newstomato.com/ReadNews.aspx?no=1294947"],
 ["산본역 개통 연혁","위키백과 산본역 (코레일 공식 문서로는 확인하지 못했어요)","https://en.wikipedia.org/wiki/Sanbon_station"],
];

export default function Page(){
 const maxStation=Math.max(...stations.map(([,n])=>n)),maxZone=zones[0][1],maxMix=mix[0][1];
 return <div className="page min-h-[65vh] pb-18 pt-4">
  <Breadcrumb>산본 상권 분석</Breadcrumb>
  <EditorialHeading eyebrow="SANBON MARKET REPORT" title={<>사람이 모이는 곳, <span className="text-brand">산본 중심상가</span></>}>
   산본역 앞 중심상가는 군포에서 점포가 가장 많이 모인 상권이에요. 가게 자리를 찾는 사장님이 알아야 할 숫자를 공공 자료로 정리했어요. 숫자 옆에는 기준 시점을, 맨 아래에는 출처를 적었어요.
  </EditorialHeading>

  <div className="mb-14 grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:gap-3">
   <Stat value="1,797곳" label="산본역 상권의 점포 수" note="군포시 2위 상권의 약 3배 · 2026년 9월"/>
   <Stat value="3.8만 명" label="산본역 평일 하루 이용객" note="승차+하차 · 2026년 10월"/>
   <Stat value="10.2만 명" label="산본동 주민" note="군포시 인구의 41% · 2026년 10월"/>
   <Stat value="1992년" label="첫 입주" note="30년 넘게 다져진 생활 상권"/>
  </div>

  <Section eyebrow="01 · HISTORY" title="계획해서 만든 신도시의 한가운데">
   <p className="mb-6 max-w-200 text-sm leading-[1.9] text-gray-700 max-md:text-body">산본은 1기 신도시 다섯 곳 가운데 하나예요. 처음부터 역과 시청, 상업지구, 아파트 단지를 함께 설계했어요. 그래서 산본역을 중심으로 상가가 한곳에 모여 있고, 주민의 생활 동선이 중심상가를 지나요.</p>
   <ol className="flex flex-col border-l-2 border-brand">
    {timeline.map(([when,what])=><li key={when} className="relative py-3 pl-6 before:absolute before:-left-[7px] before:top-5 before:size-3 before:rounded-full before:bg-brand before:content-['']">
     <b className="block text-sm font-heavy">{when}</b><span className="text-body leading-[1.8] text-gray-700">{what}</span>
    </li>)}
   </ol>
  </Section>

  <Section eyebrow="02 · STORES" title="군포에서 점포가 가장 많이 모인 상권">
   <p className="mb-6 max-w-200 text-sm leading-[1.9] text-gray-700 max-md:text-body">소상공인시장진흥공단이 정한 군포시 상권 다섯 곳의 점포 수를 비교했어요. 산본역 3번 출구 상권, 곧 산본 중심상가에 1,797곳이 있어요. 두 번째로 큰 금정역 상권(618곳)의 약 3배예요.</p>
   <Bars rows={zones.map(([name,n],i)=>({label:name,value:n,text:`${n.toLocaleString("ko-KR")}곳`,strong:i===0,max:maxZone}))}/>
   <Caption>소상공인시장진흥공단 상가(상권)정보, 2026년 9월 기준. 공단의 상권 경계 안에 있는 점포를 세었어요.</Caption>
   <h3 className="mb-4 mt-10 text-lead font-heavy">어떤 가게가 있나요?</h3>
   <p className="mb-6 max-w-200 text-sm leading-[1.9] text-gray-700 max-md:text-body">음식점만 많은 상권이 아니에요. 병원·약국, 학원, 미용실, 운동시설이 고르게 섞여 있어요. 주민이 밥 먹고, 아이 학원 보내고, 병원에 들르는 생활 상권이라서 업종을 고를 폭이 넓어요.</p>
   <Bars rows={mix.map(([name,n])=>({label:name,value:n,text:`${n}곳`,max:maxMix}))}/>
   <Caption>같은 자료, 산본역 3번 출구 상권 안의 대분류 업종. 세부 업종으로는 미용실 등 이용·미용 228곳, 한식 152곳, 의원 117곳 순이에요.</Caption>
  </Section>

  <Section eyebrow="03 · TRAFFIC" title="역 하나에 모이는 사람들">
   <p className="mb-6 max-w-200 text-sm leading-[1.9] text-gray-700 max-md:text-body">산본신도시 한가운데에는 지하철역이 산본역 하나예요. 평일 하루 약 3만 8천 명이 산본역에서 타고 내려요. 일산(주엽역)과 중동(중동역)의 중심 역보다 2배 가까이 많아요. 역 바로 옆에 군포시청 등 관공서와 쇼핑몰(롯데피트인 산본점)이 있어요.</p>
   <Bars rows={stations.map(([name,n,note])=>({label:`${name}역`,sub:note,value:n,text:`${n.toLocaleString("ko-KR")}명`,strong:name==="산본",max:maxStation}))}/>
   <Caption>평일 하루 평균 승차+하차 인원. 서울 열린데이터광장, 2026년 10월 교통카드 기준. 일회용 승차권 이용은 빠져 있을 수 있어요.</Caption>
  </Section>

  <Section eyebrow="04 · PEOPLE" title="10만 명이 사는 배후 주거지">
   <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
    <Card title="두꺼운 배후 인구">산본동에는 101,944명, 45,236세대가 살아요. 군포시 인구(248,760명)의 41%예요. 대부분 아파트 단지여서 걸어서 오는 단골 손님이 많아요.</Card>
    <Card title="병원·생활 서비스 수요">산본동 주민의 평균 나이는 46.3세이고, 50대가 가장 많아요. 의원·약국, 건강·생활 서비스처럼 꾸준히 찾는 업종의 수요가 커요.</Card>
    <Card title="학원·교육 수요">30·40대 주민이 약 2만 7천 명이에요. 상권 안에 학원·교육 점포가 171곳 있어, 학부모 손님을 노리는 업종도 자리 잡고 있어요.</Card>
    <Card title="정비 뒤 늘어날 세대">선도지구 정비가 끝나면 산본의 주택이 더 늘어날 예정이에요. 군포시는 약 1만 5천 호 늘어난다고 설명했어요.</Card>
   </div>
   <Caption>인구: 행정안전부 주민등록 인구통계, 2026년 10월 말. 정비 계획: 서울신문 2024년 11월 27일 기사(군포시 설명).</Caption>
  </Section>

  <Section eyebrow="05 · CHECK" title="계약 전에 함께 확인할 점">
   <p className="mb-6 max-w-200 text-sm leading-[1.9] text-gray-700 max-md:text-body">좋은 상권도 자리마다 사정이 달라요. 선부동산은 아래 점을 사장님과 함께 확인하고 계약을 도와요.</p>
   <ul className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
    {[
     ["인구 변화","산본동 인구는 2022년 약 10.9만 명에서 2026년 10월 약 10.2만 명으로 조금 줄었어요. 주 고객 나이대에 맞는 업종인지 같이 따져 봐요."],
     ["재건축 이주 시기","정비 공사 동안에는 해당 단지 주민이 잠시 다른 곳으로 옮겨 살 수 있어요. 점포 가까운 단지의 일정을 확인해요."],
     ["같은 상권 안의 위치","같은 중심상가라도 층, 동선, 출입구 방향에 따라 손님 수가 달라요. 현장에서 시간대별로 함께 봐요."],
     ["공실·임대료","산본 상권만 따로 낸 공식 공실률·임대료 자료는 찾지 못했어요. 대신 실제 매물과 최근 계약 조건으로 비교해 드려요."],
    ].map(([title,text])=><li key={title} className="rounded-md border border-gray-200 bg-white p-6 max-md:p-5"><b className="mb-2 block text-md font-heavy">{title}</b><span className="text-body leading-[1.8] text-gray-700">{text}</span></li>)}
   </ul>
  </Section>

  <div className="my-14 flex items-center justify-between gap-6 border-t-4 border-brand bg-ink p-10 text-white max-md:flex-col max-md:items-start max-md:p-6">
   <div><b className="text-2xl font-heavy">산본에서 가게 자리를 찾고 계신가요?</b><p className="mt-2 text-sm text-gray-400">업종과 예산을 알려 주시면, 맞는 자리를 골라 현장에서 함께 확인해요.</p></div>
   <div className="flex shrink-0 gap-3 max-md:w-full max-md:flex-col">
    <Link href="/listings?type=lease" className="flex h-11 items-center justify-center gap-2 rounded-sm border border-white/40 px-5 text-sm font-bold hover:bg-white hover:text-ink">상가 매물 보기 <ArrowUpRight size={16}/></Link>
    <ContactButton className="h-11">상담 요청</ContactButton>
   </div>
  </div>

  <section aria-labelledby="sources" className="border-t border-gray-200 pt-8">
   <h2 id="sources" className="mb-4 text-md font-heavy">자료 출처</h2>
   <ul className="flex flex-col gap-2 text-caption leading-[1.7] text-gray-600">
    {sources.map(([what,source,url])=><li key={what}><b className="text-gray-800">{what}</b> · {source} · <a href={url} target="_blank" rel="noopener noreferrer" className="break-all underline">{url}</a></li>)}
   </ul>
   <p className="mt-4 text-caption text-gray-500">공공 자료를 2026년 12월에 확인해 정리했어요. 자료가 새로 나오면 숫자가 달라질 수 있어요.</p>
  </section>
 </div>;
}

function Stat({value,label,note}:{value:string;label:string;note:string}){
 return <div className="flex flex-col gap-1 border-t-4 border-brand bg-white p-6 max-md:p-4">
  <b className="text-[34px] font-heavy leading-tight text-brand max-md:text-2xl">{value}</b>
  <span className="text-sm font-bold max-md:text-xs">{label}</span>
  <small className="text-caption text-gray-500">{note}</small>
 </div>;
}

function Section({eyebrow,title,children}:{eyebrow:string;title:string;children:ReactNode}){
 return <section className="mb-14 border-t-2 border-ink pt-10 max-md:pt-8">
  <span className="mb-3 block text-tiny font-bold tracking-[2px] text-brand">{eyebrow}</span>
  <h2 className="mb-5 text-[30px] font-heavy leading-tight tracking-[-1px] max-md:text-2xl">{title}</h2>
  {children}
 </section>;
}

function Bars({rows}:{rows:{label:string;sub?:string;value:number;text:string;strong?:boolean;max:number}[]}){
 return <div className="flex flex-col gap-3 rounded-md border border-gray-200 bg-white p-6 max-md:p-4">
  {rows.map(row=><div key={row.label} className="grid grid-cols-[minmax(120px,240px)_1fr] items-center gap-4 max-md:grid-cols-1 max-md:gap-1">
   <span className={row.strong?"text-sm font-heavy text-brand":"text-sm text-gray-800"}>{row.label}{row.sub&&<small className="ml-2 text-tiny text-gray-500">{row.sub}</small>}</span>
   <span className="flex items-center gap-3">
    <span className={`h-6 rounded-sm ${row.strong?"bg-brand":"bg-gray-300"}`} style={{width:`${Math.max(2,row.value/row.max*100)*0.8}%`}}/>
    <b className={`whitespace-nowrap text-sm ${row.strong?"text-brand":"text-gray-700"}`}>{row.text}</b>
   </span>
  </div>)}
 </div>;
}

function Card({title,children}:{title:string;children:ReactNode}){
 return <div className="rounded-md border border-gray-200 bg-white p-6 max-md:p-5"><b className="mb-2 block text-md font-heavy">{title}</b><p className="text-body leading-[1.8] text-gray-700">{children}</p></div>;
}

function Caption({children}:{children:ReactNode}){
 return <p className="mt-3 text-caption leading-[1.7] text-gray-500">{children}</p>;
}
