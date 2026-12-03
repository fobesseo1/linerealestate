import type {Content, Publication} from "./types";

/** The one money format for the site. Amounts are stored in 만원: 10000 → "1억원", 25500 → "2억 5,500만원", 30 → "30만원", "" → "미확인". */
export function price(value:string){
 if(value==="")return "미확인";
 const n=Number(value);
 if(n<10000)return `${n.toLocaleString("ko-KR")}만원`;
 const rest=Number((n%10000).toFixed(2));
 return `${Math.floor(n/10000).toLocaleString("ko-KR")}억${rest?` ${rest.toLocaleString("ko-KR")}만`:""}원`;
}

export const floorLabel=(c:Content)=>c.floor?`${c.floor}${/(층|이상)$/.test(c.floor)?"":"층"}`:"";
export const pyeong=(area:string)=>(Number(area)/3.3058).toFixed(1);
/** Public location. Hidden addresses fall back to the 읍·면·동 entered for the listing (고시 제6조제1호다목). */
export const placeLabel=(c:Content)=>c.showMap&&c.address?c.address:c.locality||"군포·산본 · 상세 위치 상담";
/** 거래 형태 as the 고시 requires: 임대차 is split into 월세 and 전세. */
export const dealForm=(c:Content)=>c.kind==="sale"?"매매":c.rent===""?"임대차":Number(c.rent)>0?"임대차(월세)":"임대차(전세)";
/** 중개대상물 종류: 건축물 용도, plus 위반건축물·미등기건물 when recorded. */
export const objectType=(c:Content)=>[c.usage,c.buildingStatus].filter(Boolean).join(" · ")||"미확인";
/** "3층 / 총 8층" */
export const floorsLabel=(c:Content)=>`${floorLabel(c)||"미확인"} / 총 ${c.totalFloors?`${c.totalFloors.replace(/층$/,"")}층`:"미확인"}`;
export const isWork=(item:Publication)=>item.content.kind==="work";
export const detailHref=(item:Publication)=>`/${isWork(item)?"works":"property"}/${item.number}`;

/**
 * Search bar steps (owner's note, 2026-12-03). A value belongs to the step where min < value ≤ max;
 * the first step also takes everything below it, so no listing falls outside every step.
 */
export type Step={id:string;label:string;min:number;max:number};
const steps=(list:[string,string,number,number][]):Step[]=>list.map(([id,label,min,max])=>({id,label,min,max}));
/** 월세, 만원. 100만원 is in "50~100만원". */
export const rentSteps=steps([
 ["50-100","50~100만원",-Infinity,100],["100-150","100~150만원",100,150],["150-200","150~200만원",150,200],["200-250","200~250만원",200,250],["250-300","250~300만원",250,300],
 ["300-350","300~350만원",300,350],["350-400","350~400만원",350,400],["400-450","400~450만원",400,450],["450-500","450~500만원",450,500],["500+","500만원 이상",500,Infinity],
]);
/** 전용면적 in 평 (stored in ㎡). */
export const areaSteps=steps([
 ["0-10","10평 이하 (33㎡ 이하)",-Infinity,10],["10-20","10~20평 (33~66㎡)",10,20],["20-30","20~30평 (66~99㎡)",20,30],["30-40","30~40평 (99~132㎡)",30,40],["40+","40평 이상 (132㎡ 이상)",40,Infinity],
]);
/** 매매가, 만원. */
export const salePriceSteps=steps([
 ["0-3","3억원 이하",-Infinity,30000],["3-5","3억~5억원",30000,50000],["5-10","5억~10억원",50000,100000],["10-15","10억~15억원",100000,150000],["15-20","15억~20억원",150000,200000],["20+","20억원 초과",200000,Infinity],
]);
export const inStep=(value:string,id:string|undefined,list:Step[])=>{
 if(!id)return true;
 const step=list.find(s=>s.id===id);
 if(!step||value.trim()==="")return !step;
 const n=Number(value);
 return Number.isFinite(n)&&n>step.min&&n<=step.max;
};
export const areaInStep=(area:string,id:string|undefined)=>inStep(area===""?"":String(Number(area)/3.3058),id,areaSteps);

/** Floor choices, shared by the search bar and the admin form. "b" is any basement. */
export const floorSteps:[string,string][]=[["b","지하"],...[1,2,3,4,5,6,7,8].map(n=>[String(n),`${n}층`] as [string,string]),["9+","9층 이상"]];
/**
 * Floors a listing occupies, read from what the admin typed: "1", "1층", "1·2층", "지하 1층", "9층 이상".
 * Returns step ids ("b", "1" … "8", "9+").
 */
export function floorIds(floor:string):string[]{
 const text=floor.trim();
 if(!text)return [];
 if(/^(지하|B)/i.test(text))return ["b"];
 return [...new Set((text.match(/\d+/g)||[]).map(Number).filter(n=>n>0).map(n=>n>=9?"9+":String(n)))];
}
/** Ground floor, including split units such as "1·2층"; basements excluded. */
export const isGroundFloor=(c:Content)=>floorIds(c.floor).includes("1");

/** Floor values the admin form saves. 9층 and above share one choice, like the search bar. */
export const floorChoices=["지하 2층","지하 1층",...[1,2,3,4,5,6,7,8].map(n=>`${n}층`),"9층 이상"];
/** The admin choice for a stored floor ("1" → "1층", "지하 1" → "지하 1층", "12" → "9층 이상"). Values that fit no single choice, such as "1·2층", come back unchanged. */
export function floorChoice(floor:string){
 const text=floor.trim(),ids=floorIds(text);
 if(!text||floorChoices.includes(text))return text;
 if(ids.length!==1||(text.match(/\d+/g)||[]).length>1)return text;
 if(ids[0]==="b")return /2/.test(text)?"지하 2층":"지하 1층";
 return ids[0]==="9+"?"9층 이상":`${ids[0]}층`;
}

/** Search bar keys kept in the listings address (/listings?rent=100-150&floor=1). */
export const filterKeys=["rent","price","area","floor","q"] as const;
