import type {Metadata} from "next";
import {ListingsView} from "@/components/listings/listings-view";
import {getPublicationCards} from "@/lib/content/public";

export const metadata:Metadata={title:"산본 상가 매물",description:"산본 상가 임대차·매매 매물을 사진과 조건으로 비교해 보세요.",alternates:{canonical:"/listings"}};

// Reading searchParams keeps this page rendered per request, so each ?page=N arrives as finished HTML.
export default async function Page({searchParams}:PageProps<"/listings">){
 await searchParams;
 return <ListingsView initial={await getPublicationCards()}/>;
}
