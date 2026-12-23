import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowUpRight,Phone} from "lucide-react";
import {Breadcrumb} from "@/components/site/editorial";
import {StoryPanel} from "@/components/site/story-cards";
import {StorySlides} from "@/components/site/story-slides";
import {site} from "@/lib/site";
import {stories,storyDate,storyHref} from "@/lib/stories";

type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return stories.map(({slug})=>({slug}));}
const find=async(params:Props["params"])=>{const {slug}=await params;return stories.find(story=>story.slug===slug);};

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const story=await find(params);
 if(!story)return {};
 return {title:story.title,description:story.summary,alternates:{canonical:storyHref(story)},
  openGraph:{type:"article",siteName:site.name,locale:"ko_KR",title:story.title,description:story.summary,url:storyHref(story),publishedTime:story.published,images:[story.cover]}};
}

export default async function StoryPage({params}:Props){
 const story=await find(params);
 if(!story)notFound();
 const {evidence}=story;
 const at=stories.indexOf(story),others=[1,2,3].map(n=>stories[(at+n)%stories.length]).filter(other=>other!==story);
 const jsonLd={"@context":"https://schema.org","@type":"Article",headline:story.title,description:story.summary,datePublished:story.published,inLanguage:"ko",
  image:`${site.url}${story.cover}`,mainEntityOfPage:`${site.url}${storyHref(story)}`,author:{"@type":"Person",name:site.agent,jobTitle:"공인중개사"},publisher:{"@id":`${site.url}/#office`}};
 return <article className="page pb-16 [word-break:keep-all]">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/>
  <Breadcrumb><Link href="/stories" className="inline-block py-2">산본 상가 이야기</Link></Breadcrumb>
  <header className="mb-7">
   <h1 className="text-[clamp(30px,4vw,48px)] font-heavy leading-[1.25] tracking-[-0.045em]">{story.title}</h1>
   <p className="mt-3 text-sm text-gray-800">{site.name} {site.agent} 공인중개사 · <time dateTime={story.published}>{storyDate(story.published)}</time></p>
  </header>

  <StorySlides cards={story.cards}/>

  <div className="mx-auto max-w-180">
   <section className="mt-16 max-md:mt-12">
    <h2 className="text-[34px] font-heavy leading-[1.3] tracking-[-1.2px] max-md:text-[27px]">{evidence.title}</h2>
    <p className="mt-4 text-lead leading-[1.8] text-gray-900">{evidence.intro}</p>
    {evidence.bars&&<><dl className="mt-7 grid gap-4">
     {evidence.bars.map(bar=><div key={bar.label} className="grid grid-cols-[76px_1fr] items-center gap-3">
      <dt className="text-base font-bold">{bar.label}</dt>
      <dd className="flex h-14 items-center gap-3"><span className={`h-full shrink-0 ${bar.strong?"bg-brand":"bg-ink"}`} style={{width:`${bar.width*.6}%`}}/><b className={`whitespace-nowrap text-xl font-heavy ${bar.strong?"text-brand":""}`}>{bar.text}</b></dd>
     </div>)}
    </dl>
    <p className="mt-3 text-sm leading-[1.7] text-gray-800">{evidence.barsNote}</p></>}
    <dl className="mt-9 border-t-2 border-ink">
     {evidence.facts.map(fact=><div key={fact.label} className="grid grid-cols-[190px_1fr] items-center gap-x-6 border-b border-gray-200 py-5 max-md:grid-cols-1">
      <dd className="text-[34px] font-heavy leading-tight tracking-[-1px] text-brand">{fact.value}</dd>
      <dt className="text-lead font-bold">{fact.label}<span className="mt-1 block text-sm font-normal text-gray-800">{fact.note}</span></dt>
     </div>)}
    </dl>
    <p className="mt-4 text-sm leading-[1.7] text-gray-800">{evidence.caution}</p>
   </section>

   {story.sections.map(section=><section key={section.title} className="mt-12">
    <h2 className="text-2xl font-heavy leading-[1.4] tracking-[-.6px]">{section.title}</h2>
    {section.paragraphs.map(text=><p key={text} className="mt-3 text-lead leading-[1.85] text-gray-900">{text}</p>)}
   </section>)}

   <p className="mt-12 text-lead leading-[1.85] text-gray-900">{story.closing}</p>
   <div className="mt-7 flex gap-3 max-md:flex-col">
    <a href={site.mobileHref} className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-sm bg-brand px-5 text-lead font-bold text-white hover:bg-brand-hover"><Phone size={18}/>{story.call}</a>
    <Link href="/listings?type=lease" className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-sm border border-ink px-5 text-lead font-bold hover:bg-ink hover:text-white">산본 임대 매물 보기 <ArrowUpRight size={18}/></Link>
   </div>

   <section aria-labelledby="sources" className="mt-14 border-t border-gray-300 pt-6">
    <h2 id="sources" className="text-base font-heavy">숫자는 여기서 가져왔어요</h2>
    <ul className="mt-3 grid gap-2 text-sm leading-[1.7] text-gray-800">
     {story.sources.map(item=><li key={item.what}><b className="text-gray-900">{item.what}</b> · {item.url.startsWith("/")?<Link href={item.url} className="underline underline-offset-2">{item.source}</Link>:<a href={item.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{item.source}</a>}</li>)}
    </ul>
   </section>
  </div>

  <nav aria-labelledby="more-stories" className="mt-16 border-t-2 border-ink pt-8">
   <h2 id="more-stories" className="text-2xl font-heavy">다른 이야기</h2>
   <ul className="mt-5 grid grid-cols-3 gap-4 max-md:grid-cols-2 max-md:gap-3">
    {others.map(other=><li key={other.slug} className="max-md:last:hidden"><Link href={storyHref(other)}><StoryPanel card={other.cards[0]}/><b className="mt-3 block text-base leading-[1.5]">{other.title}</b></Link></li>)}
   </ul>
  </nav>
 </article>;
}
