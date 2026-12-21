import type {Metadata} from "next";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {calculators} from "@/lib/calculators";
import {Breadcrumb,ContactButton,EditorialHeading} from "@/components/site/editorial";

export const metadata:Metadata={title:"똑똑한 부동산 계산기",description:"점포 비용 비교, 상가 투자수익률, 창업비용, 중개보수를 바로 계산해 보세요.",alternates:{canonical:"/calculators"}};

export default function Page(){
 return <div className="page min-h-[65vh] pb-18 pt-4">
  <Breadcrumb>부동산 계산기</Breadcrumb>
  <EditorialHeading eyebrow="SMART CALCULATORS" title={<>똑똑한 부동산 계산기</>}>상가를 알아볼 때 가장 많이 묻는 네 가지 돈 계산이에요. 숫자만 넣으면 바로 결과가 나와요.</EditorialHeading>
  <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1 max-md:gap-3">
   {calculators.map(({slug,title,summary,description,icon:Icon})=><Link key={slug} href={`/calculators/${slug}`} className="group flex flex-col gap-3 rounded-md border border-gray-200 bg-white p-7 transition-colors hover:border-brand max-md:p-5">
    <Icon size={24} className="text-brand"/>
    <h2 className="flex items-center justify-between text-xl font-heavy">{title}<ArrowUpRight size={20} className="text-gray-400 group-hover:text-brand"/></h2>
    <span className="text-xs font-semibold text-gray-700">{summary}</span>
    <p className="text-body leading-[1.7] text-gray-600">{description}</p>
   </Link>)}
  </div>
  <p className="mb-6 mt-6 text-caption text-gray-500">계산 결과는 입력한 숫자에 따른 참고용이에요. 실제 조건은 상담할 때 함께 확인해요.</p>
  <ContactButton>내 조건으로 상담 요청</ContactButton>
 </div>;
}
