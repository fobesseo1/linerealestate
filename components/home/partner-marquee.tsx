import type {CSSProperties} from "react";
import {cn} from "@/lib/utils";

/** "선부동산과 함께하는 분들": logos of the stores and companies we brokered for (owner supplied or official sites, 2026-12-09). */
// fill: a signboard photo, cropped to cover the whole tile.
// tall: round or square logos (no long wordmark) fill the tile height so they read as large as the wide ones.
const partners:{name:string;file:string;dark?:boolean;tall?:boolean;fill?:boolean}[]=[
 {name:"KB국민은행",file:"kb"},
 {name:"이랜드",file:"eland"},
 {name:"맘스터치",file:"momstouch",dark:true}, // dark: white lettering, so it sits on the ink tile
 {name:"메가MGC커피",file:"megamgc"},
 {name:"bhc치킨",file:"bhc"},
 {name:"이차돌",file:"ichadol"},
 {name:"폴바셋",file:"paulbassett",dark:true},
 {name:"포케올데이",file:"pokeallday"},
 {name:"옥된장",file:"okdoenjang-v2",tall:true},
 {name:"무등소갈비",file:"mudeung-v2",tall:true},
 {name:"광명대창집",file:"gwangmyeong"},
 {name:"맛찬들왕소금구이",file:"matchandeul"},
 {name:"콤마PC카페",file:"comma-v2",fill:true},
 {name:"편백회관",file:"pyeonbaek",dark:true},
 {name:"옵티멈존PC카페",file:"optimumzone",dark:true},
 {name:"서울아산이비인후과의원",file:"seoulasan-ent",dark:true},
 {name:"잘해주는치과의원",file:"gooddent"},
 {name:"365산본플란트치과의원",file:"365implant"},
 {name:"산본중심치과의원",file:"sanbon-dental"},
];

export function PartnerMarquee(){
 return <section data-section="partners" aria-label="선부동산과 함께하는 분들" className="border-b-2 border-ink bg-white py-8 max-md:py-6">
  <p className="mb-5 px-gutter text-center text-sm font-extrabold max-md:mb-4 max-md:text-body">선부동산과 함께하는 분들</p>
  <div className="overflow-hidden">
   <ul className="flex w-max animate-ticker hover:[animation-play-state:paused]" style={{"--ticker-duration":`${partners.length*5}s`} as CSSProperties}>
    {[0,1,2].map(copy=>partners.map(p=><li key={`${copy}-${p.file}`} aria-hidden={copy>0||undefined} className={cn("mr-4 flex h-20 w-48 shrink-0 items-center justify-center border border-gray-200 px-5 max-md:h-16 max-md:w-36",p.dark?"bg-ink":"bg-white",p.tall&&"py-1",p.fill&&"overflow-hidden px-0")}>
     <img src={`/partners/${p.file}.webp`} alt={copy>0?"":p.name} loading="lazy" className={p.fill?"size-full object-cover":`max-w-full object-contain ${p.tall?"max-h-[72px] max-md:max-h-14":"max-h-12 max-md:max-h-10"}`}/>
    </li>))}
   </ul>
  </div>
 </section>;
}
