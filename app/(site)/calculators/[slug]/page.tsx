import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ChevronRight} from "lucide-react";
import {BrokerageCalculator,StartupCostCalculator,StoreCostCalculator,YieldCalculator} from "@/components/calculators/calculators";
import {calculators} from "@/lib/calculators";
import {Breadcrumb,ContactButton,EditorialHeading} from "@/components/site/editorial";

const tools={"store-cost":StoreCostCalculator,yield:YieldCalculator,startup:StartupCostCalculator,brokerage:BrokerageCalculator};
const find=(slug:string)=>calculators.find(c=>c.slug===slug);

export function generateStaticParams(){return calculators.map(({slug})=>({slug}));}
export const dynamicParams=false;

export async function generateMetadata({params}:PageProps<"/calculators/[slug]">):Promise<Metadata>{
 const calc=find((await params).slug);
 return calc?{title:calc.title,description:`${calc.description} 산본 상가 전문 선부동산.`,alternates:{canonical:`/calculators/${calc.slug}`}}:{};
}

export default async function Page({params}:PageProps<"/calculators/[slug]">){
 const {slug}=await params,calc=find(slug);
 if(!calc)notFound();
 const Tool=tools[calc.slug];
 return <div className="page min-h-[65vh] pb-18 pt-4">
  <Breadcrumb><Link href="/calculators" className="inline-block py-2">부동산 계산기</Link><ChevronRight size={12}/>{calc.title}</Breadcrumb>
  <EditorialHeading eyebrow="SMART CALCULATORS" title={calc.title}>{calc.description} 금액은 모두 만원 단위로 넣어요.</EditorialHeading>
  <nav aria-label="다른 계산기" className="mb-6 flex flex-wrap gap-2 max-md:grid max-md:grid-cols-2">
   {calculators.map(c=><Link key={c.slug} href={`/calculators/${c.slug}`} aria-current={c.slug===slug?"page":undefined} className="rounded-sm border border-gray-300 bg-white px-4 py-2.5 text-xs max-md:flex max-md:items-center max-md:justify-center max-md:px-2 max-md:text-center aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-white">{c.title}</Link>)}
  </nav>
  <Tool/>
  <div className="mt-8"><ContactButton>내 조건으로 상담 요청</ContactButton></div>
 </div>;
}
