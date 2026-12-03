import {ChartNoAxesCombined,ReceiptText,Scale,Store} from "lucide-react";

/** The four calculators. Amounts on every calculator are entered in 만원, like the listings. */
export const calculators=[
 {slug:"store-cost",title:"점포 비용 비교",summary:"보증금·월세·권리금",description:"두 점포의 첫 비용과 계약 기간 동안 나가는 돈을 나란히 비교해요.",icon:Store},
 {slug:"yield",title:"상가 투자수익률",summary:"매매가·임대료·대출 반영",description:"상가를 사서 세를 줄 때, 내 돈 대비 1년에 몇 %가 남는지 계산해요.",icon:ChartNoAxesCombined},
 {slug:"startup",title:"창업비용 계산기",summary:"인테리어·초기 투자비",description:"가게를 열 때까지 드는 돈과 여유 운영자금을 항목별로 더해 봐요.",icon:ReceiptText},
 {slug:"brokerage",title:"중개보수 계산기",summary:"임대차·매매 중개보수",description:"상가 임대차·매매에서 법이 정한 중개보수 상한을 계산해요.",icon:Scale},
] as const;
