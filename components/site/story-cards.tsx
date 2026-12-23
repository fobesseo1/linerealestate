import "@fontsource/black-han-sans/400.css";
import type {StoryCard} from "@/lib/stories";
import {cn} from "@/lib/utils";

const tones={red:"bg-brand text-white",ink:"bg-ink text-white",yellow:"bg-[#ffd900] text-ink",white:"bg-white text-ink"} as const;

// Heavy Pretendard stands in while the poster font loads; synthesis is off so the poster font itself is never fake-bolded.
const poster="relative z-10 font-heavy [font-family:'Black_Han_Sans',Pretendard,sans-serif] [font-synthesis:none]";

/** One card-news panel. All words are real text, so search engines and AI can read them. `compact` drops the small note for thumbnails. */
export function StoryPanel({card,className,compact}:{card:StoryCard;className?:string;compact?:boolean}){
 return <div className={cn("relative flex aspect-[4/5] flex-col overflow-hidden p-[7.5%] [container-type:inline-size] [word-break:keep-all]",tones[card.tone],compact&&!card.photo&&"aspect-square",className)}>
  <p className={cn(poster,"text-[8.6cqw] leading-[1.2] tracking-[-.02em]",card.tone==="ink"&&"text-gray-400",card.tone==="white"&&"text-gray-800",card.tone==="yellow"&&"text-[#5c4e00]")}>{card.lead}</p>
  <p className={cn(poster,"tracking-[-.04em]",card.photo?"mt-[4cqw] text-[27cqw] leading-none":"mt-[8cqw] text-[20cqw] leading-[1.06]")}>
   {card.big.map(line=><span key={line} className={cn("block whitespace-nowrap",line===card.accent&&"text-brand")}>{line} </span>)}
  </p>
  {card.photo&&<img src={card.photo} alt="산본 상가" className="absolute inset-x-0 bottom-0 h-[38%] w-full object-cover"/>}
  {!compact&&<p className={cn("relative z-10 font-bold",card.photo?"absolute bottom-[35.5%] left-[7.5%] bg-ink text-white px-[3cqw] py-[1.6cqw] text-[4.4cqw]":"mt-auto text-[5cqw] leading-[1.5]")}>{card.note}</p>}
 </div>;
}
