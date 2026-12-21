import {HomePage} from "@/components/home/home-page";
import type {Metadata} from "next";
import {getDealRecords,getPublicationCards} from "@/lib/content/public";

// Page alternates replace the layout's, so the RSS link is repeated here.
export const metadata:Metadata={alternates:{canonical:"/",types:{"application/rss+xml":[{url:"/rss.xml",title:"선부동산 산본 상가 매물"}]}}};

export default async function Page(){
 const [publications,records]=await Promise.all([getPublicationCards(),getDealRecords()]);
 const since=(records||[]).map(r=>r.contracted_month).sort()[0]?.slice(0,4)||"";
 return <HomePage initial={publications} records={(records||[]).filter(r=>r.photo_path)} since={since}/>;
}
