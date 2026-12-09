import type {Metadata} from "next";
import {Breadcrumb,EditorialHeading} from "@/components/site/editorial";
import {ListingsMap} from "@/components/listings/listings-map";
import {getPublicationCards} from "@/lib/content/public";

export const metadata:Metadata={title:"산본중심상가 매물지도",description:"선부동산이 올린 산본 중심상가 매물을 지도에서 위치별로 찾아보세요."};

export default async function Page(){
 const items=(await getPublicationCards()||[]).filter(i=>i.content.kind!=="work"&&i.status==="active");
 return <div className="page pb-18 pt-4">
  <Breadcrumb>중심상가 매물지도</Breadcrumb>
  <EditorialHeading eyebrow="SANBON LISTINGS MAP" title={<>산본중심상가 매물지도</>}>숫자는 그 자리에 있는 매물 수예요. 숫자를 누르면 매물 목록이 열리고, 지도를 확대하면 더 자세히 나뉘어요. 주소를 공개한 매물만 지도에 나와요.</EditorialHeading>
  <ListingsMap items={items} className="h-[calc(100svh-220px)] min-h-120 max-md:min-h-0"/>
 </div>;
}
