// Turns the database answer (lineestate_sanbon_visit_stats) into what /visitor shows.
// No imports here so `node --test` can load this file directly.

export const periods=[{days:1,label:"어제"},{days:7,label:"7일"},{days:30,label:"30일"}] as const;

export type RawStats={
 today:string;start:string;end:string;prev_start:string;chart_start:string;since:string|null;
 people:[string,number][];bots:[string,string,number][];bot_paths:[string,string,number][];pages:[string,number][];inquiries:[string,number][];
 totals:[string,number,number][];devices:[string,string,number][];hours:[string,number,number][];campaigns:[string,string,number][];tops:[string,string,number,string][];
 names:Record<string,string>;
};
/** prev is null when counting had not started yet, so no comparison is shown. */
export type Row={label:string;n:number;prev?:number|null;badge?:string;sub?:string;href?:string};
export type Source={label:string;n:number;prev:number|null;campaigns:Row[];tops:Row[];devices:Row[];hours:Row[]};
export type Group={label:string;n:number;note?:string;sources:Source[]};
export type Kpi={label:string;n:number;prev:number|null;today:number;unit:string;note?:string};
export type Point={day:string;people:number|null;ai:number|null};
export type Stats={range:string;since:string|null;alert:string|null;kpis:Kpi[];chart:Point[];aiBots:Row[];aiPaths:Row[];searchBots:Row[];liveAsks:number;aiVisits:Row[];groups:Group[];pages:Row[]};

const botInfo:Record<string,{label:string;ai:boolean;live?:boolean}>={
 "chatgpt-user":{label:"챗GPT 질문",ai:true,live:true},"oai-searchbot":{label:"챗GPT 검색",ai:true},gptbot:{label:"챗GPT 학습",ai:true},
 "claude-user":{label:"클로드 질문",ai:true,live:true},"claude-searchbot":{label:"클로드 검색",ai:true},claudebot:{label:"클로드 학습",ai:true},
 "perplexity-user":{label:"퍼플렉시티 질문",ai:true,live:true},perplexitybot:{label:"퍼플렉시티",ai:true},
 "google-ai":{label:"구글 AI",ai:true},"meta-ai":{label:"메타 AI",ai:true},amazonbot:{label:"아마존",ai:true},
 googlebot:{label:"구글",ai:false},bingbot:{label:"빙",ai:false},"naver-yeti":{label:"네이버",ai:false},daumbot:{label:"다음",ai:false},applebot:{label:"애플",ai:false},
};
const groupOrder=["검색","SNS·블로그","AI 답","출처 모름","기타"];
const aiNames:Record<string,string>={chatgpt:"챗GPT",perplexity:"퍼플렉시티",gemini:"제미나이",claude:"클로드",copilot:"코파일럿"};
const snsNames:Record<string,string>={"naver-blog":"네이버 블로그",instagram:"인스타그램",facebook:"페이스북",youtube:"유튜브",threads:"스레드",tiktok:"틱톡",twitter:"X"};
const searchNames:Record<string,string>={naver:"네이버",google:"구글",daum:"다음",bing:"빙"};
const otherNames:Record<string,string>={"lineestate.co.kr":"선아파트"};

function placeOf(source:string):[string,string]{
 if(aiNames[source])return ["AI 답",aiNames[source]];
 if(snsNames[source])return ["SNS·블로그",snsNames[source]];
 if(searchNames[source])return ["검색",searchNames[source]];
 if(source==="direct")return ["출처 모름","출처 모름"];
 return ["기타",otherNames[source]||source];
}

const pageNames:Record<string,string>={"/":"홈","/listings":"매물 목록","/stories":"산본 상가 이야기","/stories/cafe":"이야기 · 카페 하신다고요?","/stories/no-premium":"이야기 · 권리금 0원","/stories/rent-100":"이야기 · 월세 100만원 1층","/stories/rent-free":"이야기 · 월세 깎기","/stories/three-streets":"이야기 · 산본 손님","/stories/cannot-sign":"이야기 · 계약하면 안 되는 자리","/stories/opening-cost":"이야기 · 가게 여는 돈","/stories/maintenance-fee":"이야기 · 관리비","/stories/clinic":"이야기 · 병원 자리","/stories/popular-shops":"이야기 · 많이 찾는 가게","/stories/regrets":"이야기 · 후회 세 가지","/stories/two-years":"이야기 · 자리 찾는 데 2년","/market":"산본 상권 분석","/calculators":"부동산 계산기","/calculators/store-cost":"계산기 · 점포 비용","/calculators/yield":"계산기 · 수익률","/calculators/startup":"계산기 · 창업 비용","/calculators/brokerage":"계산기 · 중개보수","/works":"중개 완료 사례","/map":"매물지도"};
export function pageLabel(path:string,names:Record<string,string>):string{
 if(pageNames[path])return pageNames[path];
 const number=path.match(/^\/(?:property|works)\/([^/]+)$/)?.[1];
 if(number)return names[number]?`${number} · ${names[number]}`:number;
 try{return decodeURIComponent(path);}catch{return path;}
}

const md=(day:string)=>`${Number(day.slice(5,7))}.${Number(day.slice(8,10))}`;
const byCount=(a:{n:number},b:{n:number})=>b.n-a.n;
const total=(list:number[])=>list.reduce((a,b)=>a+b,0);
function addDay(day:string,n:number){const d=new Date(`${day}T00:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function sums(list:[string,number][]){const m=new Map<string,number>();for(const [k,n] of list)m.set(k,(m.get(k)||0)+n);return m;}

export function buildStats(raw:RawStats):Stats{
 const inCur=(d:string)=>d>=raw.start&&d<=raw.end,inPrev=(d:string)=>d>=raw.prev_start&&d<raw.start;
 // The first day is only partly counted, so the earlier period is comparable only when it starts after that day.
 const comparable=!!raw.since&&raw.prev_start>raw.since;
 const prev=(n:number)=>comparable?n:null;
 const isAi=(s:string)=>!!botInfo[s]?.ai;
 const aiDays=raw.bots.filter(([,s])=>isAi(s)).map(([d,,n]):[string,number]=>[d,n]);
 const sumDays=(list:[string,number][],ok:(d:string)=>boolean)=>total(list.filter(([d])=>ok(d)).map(([,n])=>n));

 const botSums=(ok:(d:string)=>boolean)=>sums(raw.bots.filter(([d])=>ok(d)).map(([,s,n])=>[s,n]));
 const botPrev=botSums(inPrev);
 const botRows=(ai:boolean):Row[]=>[...botSums(inCur)].filter(([s])=>isAi(s)===ai).map(([s,n])=>({label:botInfo[s]?.label||s,n,prev:prev(botPrev.get(s)||0),badge:botInfo[s]?.live?"실시간 질문":undefined})).sort(byCount);
 const aiBots=botRows(true);

 const sources=raw.totals.filter(([,n])=>n>0).map(([source,n,before])=>{
  const [group,label]=placeOf(source);
  const detail:Source={label,n,prev:prev(before),
   campaigns:raw.campaigns.filter(([s])=>s===source).map(([,tag,c])=>({label:tag,n:c})).sort(byCount),
   tops:raw.tops.filter(([s])=>s===source).map(([,path,c,last])=>({label:pageLabel(path,raw.names),n:c,sub:`마지막 ${last}`,href:path})).sort(byCount),
   devices:raw.devices.filter(([s])=>s===source).map(([,d,c])=>({label:d==="phone"?"휴대폰":"PC",n:c})).sort(byCount),
   hours:raw.hours.filter(([s])=>s===source).map(([,h,c])=>({label:`${h}시`,n:c})).sort(byCount).slice(0,3),
  };
  return {group,detail};
 });
 const groups=groupOrder.map((label):Group=>{
  const list=sources.filter(x=>x.group===label).map(x=>x.detail).sort(byCount);
  return {label,n:total(list.map(s=>s.n)),sources:list,note:label==="출처 모름"?"주소를 직접 쳤거나 즐겨찾기·카카오톡 등으로 들어와 어디서 왔는지 알 수 없는 방문이에요.":undefined};
 }).filter(g=>g.n>0);

 const peopleByDay=new Map(raw.people),aiByDay=sums(aiDays),chart:Point[]=[];
 for(let day=raw.chart_start;day<=raw.today;day=addDay(day,1)){
  const counted=!!raw.since&&day>=raw.since;
  chart.push({day,people:counted?peopleByDay.get(day)||0:null,ai:counted?aiByDay.get(day)||0:null});
 }

 // Yesterday under half of the seven days before it. Needs all seven days fully counted and at least 5 people a day, so small swings stay quiet.
 let alert:string|null=null;
 const week=Array.from({length:7},(_,i)=>addDay(raw.end,-1-i));
 if(raw.since&&week[6]>raw.since){
  const average=total(week.map(d=>peopleByDay.get(d)||0))/7,yesterday=peopleByDay.get(raw.end)||0;
  if(average>=5&&yesterday<average/2)alert=`어제 방문자가 ${yesterday}명으로, 그 전 7일 하루 평균 ${Math.round(average)}명의 절반보다 적어요.`;
 }

 const kpi=(label:string,list:[string,number][],unit:string,note?:string,compare=comparable):Kpi=>({label,n:sumDays(list,inCur),prev:compare?sumDays(list,inPrev):null,today:sumDays(list,d=>d===raw.today),unit,note});
 return {
  range:raw.start===raw.end?md(raw.end):`${md(raw.start)} ~ ${md(raw.end)}`,since:raw.since&&md(raw.since),alert,chart,groups,aiBots,searchBots:botRows(false),
  kpis:[
   kpi("방문자",raw.people,"명",raw.start===raw.end?undefined:"하루 방문자를 더한 수"),
   // Inquiries were stored before visit counting began, so they can always be compared.
   kpi("상담 문의",raw.inquiries,"건",undefined,true),
   kpi("AI가 가져간 횟수",aiDays,"번"),
  ],
  liveAsks:total(aiBots.filter(r=>r.badge).map(r=>r.n)),
  aiPaths:[...sums(raw.bot_paths.filter(([s])=>isAi(s)).map(([,p,n])=>[p,n]))].map(([p,n])=>({label:pageLabel(p,raw.names),n,href:p})).sort(byCount).slice(0,5),
  aiVisits:sources.filter(x=>x.group==="AI 답").map(({detail:s})=>({label:s.label,n:s.n,prev:s.prev})).sort(byCount),
  pages:raw.pages.map(([p,n])=>({label:pageLabel(p,raw.names),n,href:p})),
 };
}
