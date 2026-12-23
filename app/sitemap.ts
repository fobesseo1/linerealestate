import type {MetadataRoute} from "next";
import {getPublications} from "@/lib/content/public";
import {detailHref} from "@/lib/content/format";
import {site} from "@/lib/site";
import {stories,storyHref} from "@/lib/stories";

export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const pages=["/","/listings","/market","/calculators","/calculators/store-cost","/calculators/yield","/calculators/startup","/calculators/brokerage","/works","/stories",...stories.map(storyHref)].map(path=>({url:`${site.url}${path}`}));
 const items=(await getPublications())||[];
 return [...pages,...items.map(item=>({url:`${site.url}${detailHref(item)}`,lastModified:item.published_at}))];
}
