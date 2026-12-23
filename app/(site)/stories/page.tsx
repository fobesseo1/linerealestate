import type {Metadata} from "next";
import Link from "next/link";
import {Breadcrumb,EditorialHeading} from "@/components/site/editorial";
import {StoryPanel} from "@/components/site/story-cards";
import {StoryThemes} from "@/components/site/story-themes";
import {stories,storyHref} from "@/lib/stories";

export const metadata:Metadata={
 title:"산본 상가 이야기",
 description:"산본에서 가게 자리를 구할 때 많이 궁금해하는 것 16가지. 권리금, 월세, 관리비, 업종까지 산본 상가 중개사가 짧고 쉽게 답했어요.",
 alternates:{canonical:"/stories"},
};

export default function StoriesPage(){
 return <div className="page pb-16 [word-break:keep-all]">
  <Breadcrumb><span>산본 상가 이야기</span></Breadcrumb>
  <div className="grid grid-cols-[1fr_auto] gap-x-3 max-lg:grid-cols-1">
   <EditorialHeading eyebrow="SANBON STORIES" title="산본 상가 이야기">산본에서 상가를 중개하며 보고 들은 대로 답했어요. 궁금한 것부터 골라 보세요.</EditorialHeading>
   <ul className="mb-8 flex gap-3 max-lg:hidden">
    {stories.slice(0,3).map(story=><li key={story.slug} className="w-48 shrink-0"><Link href={storyHref(story)} className="block transition-opacity hover:opacity-85"><StoryPanel card={story.cards[0]} compact/></Link></li>)}
   </ul>
  </div>
  <StoryThemes/>
 </div>;
}
