/**
 * "산본 상가 이야기": the owner's own words from the field, told as short cards plus a written story (owner decision 2026-12-23).
 * Claims about 산본 come from the owner's answers. Every outside number carries its source and base date.
 * Customer lines in quotes are typical remarks written for the story, not quotes from real customers.
 */
/** What fills the picture half of a big slide. Every figure must already appear in the story or its sources. */
export type StoryArt=
 |{kind:"photo";src:string}
 |{kind:"columns";caption?:string;items:{label:string;value:number;text:string;strong?:boolean}[]}
 |{kind:"ranges";caption?:string;max:number;items:{label:string;from:number;to:number;text:string}[]}
 |{kind:"blocks";caption?:string;items:{label:string;value?:string;open?:boolean}[]}
 |{kind:"list";caption?:string;items:{mark:string;text:string;strong?:boolean}[]}
 |{kind:"talk";items:{text:string;me?:boolean}[]};
export type StoryCard={tone:"red"|"ink"|"yellow"|"white";lead:string;big:string[];accent?:string;note:string;photo?:string;art?:StoryArt};
export type Story={
 slug:string;title:string;summary:string;published:string;cover:string;
 cards:StoryCard[];
 call:string;
 /** Bars: `width` is the drawn length in percent, `text` is the figure shown. A `strong` bar is red. */
 evidence:{title:string;intro:string;bars?:{label:string;width:number;text:string;strong?:boolean}[];barsNote?:string;facts:{value:string;label:string;note:string}[];caution:string};
 sections:{title:string;paragraphs:string[]}[];
 closing:string;
 sources:{what:string;source:string;url:string}[];
};

export const stories:Story[]=[{
 slug:"cafe",
 title:"카페 하신다고요? 저는 말려요",
 summary:"산본에서 상가를 중개하는 사람이 카페 창업을 먼저 말리는 이유. 국세청 통계로 본 카페 생존율과, 계약 전에 스스로 물어볼 세 가지를 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/sanbon-street.webp",
 call:"말려도 할래요, 전화하기",
 cards:[
  {tone:"red",lead:"카페 하신다고요?",big:["저는","말려요"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-street.webp"},
  {tone:"ink",lead:"계약해야 돈 버는 사람이 왜 말리냐고요?",big:["많이 열고","많이 닫아요"],note:"산본에서 카페, 음식점, 술집은 새로 들어오는 곳도 많고 접고 나가는 곳도 많아요.",art:{kind:"columns",caption:"전국 카페가 살아남은 비율, 2023년",items:[{label:"1년 뒤",value:83.5,text:"83.5%"},{label:"3년 뒤",value:53.2,text:"53.2%"},{label:"5년 뒤",value:34.6,text:"34.6%",strong:true}]}},
  {tone:"yellow",lead:"“열심히 하면 되죠.”",big:["그건","기본이고요"],note:"잘해야 해요. 열정만 믿고 시작했다가 후회하는 분들이 있어요.",art:{kind:"blocks",items:[{label:"열심히 하기",value:"기본"},{label:"잘하기",value:"?",open:true}]}},
  {tone:"white",lead:"“여기 사람 많이 다니잖아요.”",big:["그 사람들이","내 손님","인가요?"],accent:"내 손님",note:"지나가는 사람만 보고 자리를 정했다가 많이들 후회하세요.",art:{kind:"list",items:[{mark:"분수대",text:"물건 사는 손님"},{mark:"먹자골목",text:"저녁 손님"},{mark:"시청",text:"점심 손님"}]}},
  {tone:"ink",lead:"“월세는 낼 수 있어요.”",big:["내고 나면","얼마","남아요?"],note:"매출이 아니라 월세 내고 내 손에 남는 돈을 보세요.",art:{kind:"list",items:[{mark:"−",text:"월세, 관리비"},{mark:"−",text:"재료값"},{mark:"−",text:"사람 쓰는 돈"},{mark:"=",text:"내가 가져가는 돈",strong:true}]}},
  {tone:"red",lead:"여기까지 읽고도 하고 싶다면",big:["말려도","하실 분,","오세요"],note:"좋은 점, 나쁜 점, 위험한 점까지 다 말씀드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-alley.webp"}},
 ],
 evidence:{
  title:"세 곳 중 두 곳은 5년을 못 버텨요",
  intro:"제 느낌만은 아니에요. 새로 연 카페가 몇 년 뒤까지 남아 있는지, 국세청이 낸 숫자예요.",
  bars:[{label:"1년 뒤",width:83.5,text:"83.5%"},{label:"3년 뒤",width:53.2,text:"53.2%"},{label:"5년 뒤",width:34.6,text:"34.6%",strong:true}],
  barsNote:"전국 커피음료점 생존율, 2023년 기준. 국세청 자료를 세계일보가 보도했어요.",
  facts:[
   {value:"3,088곳",label:"2년 사이 줄어든 전국 카페",note:"2024년 9월 9만 6,554곳 → 2026년 9월 9만 3,466곳"},
   {value:"2,749곳",label:"반대로 늘어난 저가커피 매장",note:"6개 브랜드, 2024년 9,866곳 → 2026년 9월 1만 2,615곳"},
   {value:"4,542곳",label:"2025년 한 해 문 닫은 서울 카페",note:"서울시 상권분석 서비스"},
  ],
  caution:"산본 카페만 따로 낸 통계는 찾지 못했어요. 산본 이야기는 제가 중개하면서 본 것이에요.",
 },
 sections:[
  {title:"저도 계약하면 좋죠",paragraphs:[
   "저는 산본에서 상가를 중개해요. 계약이 돼야 돈을 버는 사람이에요. 그런데 카페나 술집을 하시겠다는 분이 오면, 일단 말려요.",
   "그래도 하시겠다면 세 가지만 답해 보세요."]},
  {title:"1. 여기 지나가는 사람이 내 손님인가요?",paragraphs:[
   "사람이 많은 길이라고 다 좋은 자리는 아니에요. 산본 중심상가 안에서도 손님이 달라요. 분수대 쪽은 물건 파는 가게가, 먹자골목은 저녁 손님을 받는 술집과 음식점이, 시청 쪽은 사무실과 점심 장사가 많아요.",
   "내 가게에 올 사람이 그 길을, 그 시간에 지나가는지 보세요."]},
  {title:"2. 월세 내고 얼마 남아요?",paragraphs:[
   "월세를 낼 수 있는지만 보면 안 돼요. 예상 매출에서 월세, 관리비, 재료값, 사람 쓰는 돈을 빼 보세요. 마지막에 남는 돈이 사장님 월급이에요."]},
  {title:"3. 열정 말고 뭐가 있어요?",paragraphs:[
   "열심히는 다들 해요. 잘해야 해요. 바로 옆에 저가커피가 생겨도 손님이 우리 가게로 올 이유가 있어야 해요."]},
 ],
 closing:"세 가지에 다 답하셨으면, 그때부터는 제대로 같이 찾아요. 첫 상담부터 1~2년을 같이 찾아서 원하던 자리에 들어간 손님도 있어요.",
 sources:[
  {what:"카페 생존율",source:"세계일보, 국세청 100대 생활업종 생존율 인용 (2026년 10월 9일)",url:"https://www.segye.com/newsView/20261009501247"},
  {what:"전국 카페 수, 저가커피 매장 수",source:"파이낸셜뉴스, 카페 수는 국세청, 저가커피는 업계 집계 (2026년 12월 1일)",url:"https://www.fnnews.com/news/202611301451468841"},
  {what:"서울 카페 폐업 수",source:"머니투데이, 서울시 상권분석 서비스 인용 (2026년 3월 25일)",url:"https://www.mt.co.kr/living/2026/03/25/2026032515485442938"},
 ],
},{
 slug:"no-premium",
 title:"권리금 0원, 좋아할 일일까요?",
 summary:"권리금 없는 상가가 비어 있는 데는 이유가 있어요. 산본에서 상가를 중개하는 사람이 본 세 가지 이유와, 그래도 잡아도 되는 경우를 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/empty-room.webp",
 call:"이 자리 왜 없는지 물어보기",
 cards:[
  {tone:"yellow",lead:"권리금 0원이래요!",big:["좋아할","일일까요?"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/empty-room.webp"},
  {tone:"ink",lead:"제일 많이 묻는 말, “권리금 있어요?”",big:["없으면","왜 없는지","물으세요"],note:"권리금이 없는 데는 이유가 있어요. 제가 본 건 세 가지예요.",art:{kind:"talk",items:[{text:"권리금 없는 자리예요!"},{text:"왜 없어요?",me:true}]}},
  {tone:"red",lead:"이유 하나",big:["사람이","안 지나가요"],note:"유동인구가 적은 자리예요. 지나가다 들어올 손님만 기다리면 힘들어요.",art:{kind:"blocks",items:[{label:"권리금",value:"0원"},{label:"지나가는 사람",value:"적어요",open:true}]}},
  {tone:"white",lead:"이유 둘",big:["월세가","옆집보다","비싸요"],accent:"비싸요",note:"권리금으로 아낀 돈이 다달이 월세로 나갈 수 있어요.",art:{kind:"columns",caption:"월세가 옆집보다 50만원 비쌀 때 더 내는 돈",items:[{label:"한 달",value:50,text:"50만원"},{label:"1년",value:600,text:"600만원"},{label:"2년",value:1200,text:"1,200만원",strong:true}]}},
  {tone:"ink",lead:"이유 셋",big:["딱 맞는","업종이","없어요"],note:"어떤 가게가 들어가도 애매해서 비어 있는 자리예요.",art:{kind:"blocks",items:[{label:"음식점",value:"?",open:true},{label:"미용실",value:"?",open:true},{label:"사무실",value:"?",open:true},{label:"학원",value:"?",open:true}]}},
  {tone:"red",lead:"그런데 내 업종에는 맞는다면",big:["그땐","잡으세요"],note:"광고나 입소문으로 찾아오는 가게라면 지나가는 사람이 적어도 괜찮아요.",art:{kind:"list",items:[{mark:"✓",text:"예약하고 오는 손님"},{mark:"✓",text:"광고 보고 오는 손님"},{mark:"✓",text:"소문 듣고 오는 손님"}]}},
 ],
 evidence:{
  title:"권리금 없는 자리, 1층은 드물어요",
  intro:"선부동산이 광고하는 산본동 임대 매물에서 ‘권리금 없음’이라고 적은 곳을 세어 봤어요. 모두 31곳이에요.",
  bars:[{label:"2층 이상",width:87.1,text:"27곳"},{label:"지하",width:6.5,text:"2곳"},{label:"1층",width:6.5,text:"2곳",strong:true}],
  barsNote:"2026년 12월 23일 기준. 권리금을 아직 적지 않은 매물은 뺐어요.",
  facts:[
   {value:"54.64%",label:"권리금이 있는 상가",note:"전국, 2025년 조사. 둘 중 하나는 권리금이 있어요"},
   {value:"3,394만원",label:"상가 평균 권리금",note:"전국, 2025년 6월 말 기준"},
   {value:"최고 2억",label:"제가 본 산본 1층 권리금",note:"1,000만원부터 2억까지. 2층 이상은 없는 곳부터 1억 5,000만원까지 봤어요"},
  ],
  caution:"산본만 따로 낸 권리금 통계는 찾지 못했어요. 산본 금액은 제가 중개하면서 본 범위예요. 평수와 업종에 따라 많이 달라요.",
 },
 sections:[
  {title:"0원이라는 말에 먼저 반하지 마세요",paragraphs:[
   "권리금은 앞 사장님이 만들어 둔 손님과 시설, 자리값을 넘겨받으면서 내는 돈이에요. 그게 0원이면 넘겨받을 것이 없거나, 달라고 하기 어려운 자리일 수 있어요."]},
  {title:"이유를 알면 답이 나와요",paragraphs:[
   "사람이 안 지나가는 자리라면, 우리 가게는 손님이 찾아오는 가게인지 보세요. 예약 손님이 대부분이면 괜찮을 수 있어요.",
   "월세가 비싼 자리라면, 권리금과 월세를 합쳐서 보세요. 옆집보다 월세가 50만원 비싸면 2년이면 1,200만원이에요.",
   "업종이 애매한 자리라면, 앞에 어떤 가게가 있었고 왜 나갔는지 물어보세요."]},
  {title:"시설비도 같이 보세요",paragraphs:[
   "권리금이 없는 빈 가게는 바닥부터 새로 꾸며야 할 때가 있어요. 권리금 있는 가게의 시설을 그대로 쓰는 것과 어느 쪽이 덜 드는지 비교해 보세요."]},
 ],
 closing:"왜 권리금이 없는지 저한테 물어보세요. 좋은 점만 말씀드리지 않고, 비어 있는 이유까지 말씀드릴게요.",
 sources:[
  {what:"권리금 있는 비율, 평균 권리금",source:"뉴시스 (2026년 1월 31일)",url:"https://www.newsis.com/view/NISX20260128_0003493771"},
  {what:"산본동 권리금 없는 매물 수",source:"선부동산 광고 매물 (2026년 12월 23일)",url:"/listings?type=lease"},
 ],
},{
 slug:"rent-100",
 title:"월세 100만원으로 산본 1층, 있을까요?",
 summary:"있어요. 2026년 12월 23일 선부동산 매물 기준으로 딱 한 곳이에요. 같은 1층인데 월세가 네 배 넘게 다른 이유와, 100만원으로 볼 수 있는 자리를 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/sanbon-alley.webp",
 call:"업종 말하고 전화하기",
 cards:[
  {tone:"ink",lead:"월세 100만원으로 산본 1층?",big:["있어요","딱 한 곳"],note:"12월 23일 선부동산 매물 기준",photo:"/images/stories/sanbon-alley.webp"},
  {tone:"yellow",lead:"월세 55만원, 6.4평",big:["건물","안쪽","1층"],note:"보증금 1,000만원. 알고 찾아오는 손님이 있는 가게에 맞아요.",art:{kind:"blocks",items:[{label:"월세",value:"55만원"},{label:"보증금",value:"1,000만"},{label:"크기",value:"6.4평"},{label:"자리",value:"안쪽"}]}},
  {tone:"red",lead:"월세 240만원, 5.3평",big:["길모퉁이","코너","1층"],note:"보증금 3,000만원. 더 작은데 월세는 네 배가 넘어요.",art:{kind:"blocks",items:[{label:"월세",value:"240만원"},{label:"보증금",value:"3,000만"},{label:"크기",value:"5.3평"},{label:"자리",value:"코너"}]}},
  {tone:"white",lead:"그래서 저는 이것부터 여쭤봐요",big:["어느 업종","하려고","하세요?"],accent:"어느 업종",note:"지나가다 보고 들어와야 하는 가게라면 잘 보이는 1층이 꼭 필요해요.",art:{kind:"talk",items:[{text:"100만원짜리 1층 있어요?"},{text:"어느 업종 하려고 하세요?",me:true}]}},
  {tone:"ink",lead:"손님이 찾아오는 가게라면",big:["꼭 1층","아니어도","돼요"],note:"광고나 입소문으로 오는 가게는 위층에서도 할 수 있어요.",art:{kind:"columns",caption:"월세 100만원 이하 19곳이 있는 층",items:[{label:"1층",value:1,text:"1곳",strong:true},{label:"지하",value:1,text:"1곳"},{label:"2·3층",value:4,text:"4곳"},{label:"4층 이상",value:13,text:"13곳"}]}},
  {tone:"red",lead:"100만원으로 되는 자리",big:["업종만","말씀해","주세요"],note:"가능한 자리와 주변 시세를 같이 보여 드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-street.webp"}},
 ],
 evidence:{
  title:"100만원 이하 19곳, 거의 위층이에요",
  intro:"선부동산이 광고하는 산본동 임대 매물 82곳 중에서 월세 100만원 이하는 19곳이에요. 어느 층에 있는지 세어 봤어요.",
  bars:[{label:"4층 이상",width:68.4,text:"13곳"},{label:"2·3층",width:21.1,text:"4곳"},{label:"지하",width:5.3,text:"1곳"},{label:"1층",width:5.3,text:"1곳",strong:true}],
  barsNote:"2026년 12월 23일 기준. 계약되면 달라져요.",
  facts:[
   {value:"330만원",label:"1층 월세",note:"매물 21곳을 싼 것부터 줄 세웠을 때 가운데 값"},
   {value:"240만원",label:"2층 월세",note:"매물 16곳의 가운데 값"},
   {value:"120만원",label:"3층 월세",note:"매물 10곳의 가운데 값"},
  ],
  caution:"선부동산 매물만 센 숫자예요. 산본 전체 시세가 아니에요. 가게 크기가 다르고, 부가세가 포함된 곳과 따로인 곳이 섞여 있어요.",
 },
 sections:[
  {title:"같은 1층인데 왜 네 배나 차이 나요?",paragraphs:[
   "월세 55만원 자리는 건물 안쪽에 있어요. 6.4평이고 월세에 부가세가 포함돼 있어요. 월세 240만원 자리는 전면이 넓은 코너예요. 5.3평이고 부가세는 따로예요.",
   "더 작은 가게가 훨씬 비싸요. 1층이라는 말보다, 길에서 우리 가게가 보이는지가 월세를 가르는 거예요."]},
  {title:"우리 가게는 어느 쪽인가요?",paragraphs:[
   "지나가다 눈에 띄어서 들어오는 가게라면 월세를 더 내더라도 잘 보이는 1층이 나아요.",
   "예약하고 오거나 소문 듣고 찾아오는 가게라면 안쪽이나 위층도 괜찮아요. 아낀 월세를 광고에 쓸 수도 있어요."]},
  {title:"월세만 보면 안 돼요",paragraphs:[
   "부가세가 포함인지, 관리비가 얼마인지 같이 물어보세요. 월세 100만원이라도 부가세와 관리비가 붙으면 다달이 나가는 돈은 더 커져요."]},
 ],
 closing:"어느 업종 하려고 하세요? 그것만 말씀해 주시면 100만원으로 되는 자리부터 찾아볼게요.",
 sources:[
  {what:"월세 55만원 1층",source:"선부동산 매물 SUN-1100",url:"/property/SUN-1100"},
  {what:"월세 240만원 1층",source:"선부동산 매물 SUN-1024",url:"/property/SUN-1024"},
  {what:"층별 매물 수와 월세",source:"선부동산 광고 매물 (2026년 12월 23일)",url:"/listings?type=lease"},
 ],
},{
 slug:"rent-free",
 title:"월세 깎아 달라고요? 차라리 이걸 물어보세요",
 summary:"산본 상가 월세는 잘 안 깎여요. 대신 월세 안 내는 기간(렌트프리 / 무료 임대 기간)을 받을 수 있어요. 산본에서는 보통 얼마나 주는지 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/sanbon-building.webp",
 call:"월세 안 내는 기간 물어보기",
 cards:[
  {tone:"white",lead:"월세 깎아 달라고요?",big:["잘 안","깎여요"],accent:"깎여요",note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-building.webp"},
  {tone:"ink",lead:"권리금 붙은 가게라면",big:["월세는","거의","그대로"],note:"권리금을 내고라도 들어올 사람이 있는 자리니까요.",art:{kind:"blocks",caption:"전국, 2026년 3분기",items:[{label:"비어 있는 상가",value:"13.7%"},{label:"석 달 월세 변화",value:"-0.02%"}]}},
  {tone:"yellow",lead:"깎이는 자리도 있어요",big:["비어 있고","권리금","없는 곳"],note:"이런 자리는 내놓은 월세에서 10% 정도 내려가기도 해요.",art:{kind:"columns",caption:"월세 200만원짜리로 계산한 예",items:[{label:"내놓은 월세",value:200,text:"200만원"},{label:"10% 내리면",value:180,text:"180만원",strong:true}]}},
  {tone:"white",lead:"차라리 이걸 물어보세요",big:["월세","안 내는","기간은요?"],accent:"안 내는",note:"렌트프리, 무료 임대 기간이라고도 해요. 처음 얼마 동안 월세를 안 내는 거예요.",art:{kind:"talk",items:[{text:"월세는 깎기 어려워요."},{text:"그럼 월세 안 내는 기간은요?",me:true}]}},
  {tone:"ink",lead:"산본에서는 보통",big:["일주일","~ 한 달"],note:"오래 비어 있던 자리는 2~6개월도 있어요. 인기 많은 자리는 아예 안 주기도 해요.",art:{kind:"ranges",max:6,items:[{label:"보통",from:0.25,to:1,text:"일주일~한 달"},{label:"오래 비어 있던 자리",from:2,to:6,text:"2~6개월"}]}},
  {tone:"red",lead:"말 꺼내기 어려우면",big:["제가","물어볼게요"],note:"되는 자리인지 안 되는 자리인지부터 말씀드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-street.webp"}},
 ],
 evidence:{
  title:"빈 상가는 느는데 월세는 그대로예요",
  intro:"상가가 비면 월세도 뚝 떨어질 것 같죠. 전국 숫자를 보면 그렇지 않아요.",
  facts:[
   {value:"13.7%",label:"비어 있는 상가",note:"전국 일반상가, 2026년 3분기. 1분기에는 13.1%였어요"},
   {value:"-0.02%",label:"석 달 동안 월세 변화",note:"전국 상가 임대가격지수, 2026년 3분기"},
   {value:"5.5%",label:"경기도 1층 상가 중 빈 곳",note:"2026년 2분기. 전국 1층은 6.7%"},
  ],
  caution:"산본만 따로 낸 공실 통계와 월세 안 내는 기간(렌트프리 / 무료 임대 기간) 통계는 찾지 못했어요. 산본에서 월세 안 내는 기간은 제가 중개하면서 본 것이에요. 자리마다 많이 달라요.",
 },
 sections:[
  {title:"둘 다 된다면 계산해 보세요",paragraphs:[
   "월세 200만원짜리 가게라고 해 볼게요. 월세 안 내는 기간(렌트프리 / 무료 임대 기간)이 한 달이면 200만원을 아껴요. 월세를 10% 깎으면 한 달에 20만원, 2년이면 480만원이에요.",
   "그러니까 깎아 준다면 깎는 게 나을 때도 있어요. 다만 월세를 깎아 주는 자리가 많지 않으니, 월세 안 내는 기간을 같이 물어보시라는 거예요."]},
  {title:"월세 안 내는 기간, 공사하는 동안 쓰세요",paragraphs:[
   "인테리어를 하는 동안에는 장사를 못 하는데 월세는 나가요. 월세 안 내는 기간이 있으면 그동안의 부담이 줄어요."]},
  {title:"계약서에 꼭 적으세요",paragraphs:[
   "며칠부터 며칠까지 월세를 안 내는지 날짜로 적으세요. 그동안 관리비는 누가 내는지도 같이 적으세요. 말로만 하면 나중에 서로 다르게 기억해요."]},
 ],
 closing:"깎아 달라는 말, 직접 하기 어려우시죠. 어디까지 되는 자리인지 제가 먼저 알아보고 말씀드릴게요.",
 sources:[
  {what:"2026년 3분기 공실률, 월세 변화",source:"SBS Biz, 한국부동산원 자료 인용 (2026년 10월 29일)",url:"https://biz.sbs.co.kr/amp/article/20000343101"},
  {what:"2026년 2분기 1층 공실률",source:"뉴시스, 한국부동산원 자료 인용 (2026년 7월 30일)",url:"https://www.newsis.com/view/NISX20260729_0003728100"},
  {what:"2026년 1분기 공실률",source:"뉴시스, 한국부동산원 자료 인용 (2026년 4월 30일)",url:"https://www.newsis.com/view/NISX20260430_0003613114"},
 ],
},{
 slug:"three-streets",
 title:"같은 산본인데 손님이 달라요",
 summary:"산본 중심상가도 분수대 근처, 먹자골목, 시청 쪽의 손님이 달라요. 어느 쪽에 어떤 가게가 맞는지 산본 상가 중개사가 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/sanbon-street.webp",
 call:"우리 업종은 어디가 맞나요?",
 cards:[
  {tone:"red",lead:"산본 중심상가, 다 똑같다고요?",big:["손님이","달라요"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-street.webp"},
  {tone:"ink",lead:"분수대 근처",big:["지나가다","들르는","손님"],note:"사람이 많이 지나가야 하는 판매점에 맞아요.",art:{kind:"list",items:[{mark:"손님",text:"지나가다 들러요"},{mark:"가게",text:"판매점",strong:true}]}},
  {tone:"yellow",lead:"먹자골목",big:["저녁에","머무는","손님"],note:"술집과 음식점처럼 저녁에 앉아서 쓰는 가게에 맞아요.",art:{kind:"list",items:[{mark:"손님",text:"저녁에 머물러요"},{mark:"가게",text:"술집, 음식점",strong:true}]}},
  {tone:"white",lead:"시청 쪽",big:["점심","먹으러","온 손님"],accent:"점심",note:"사무실과 점심 장사하는 식당에 맞아요.",art:{kind:"list",items:[{mark:"손님",text:"점심 먹으러 와요"},{mark:"가게",text:"식당, 사무실",strong:true}]}},
  {tone:"ink",lead:"유명한 자리 말고",big:["내 손님","있는","자리"],note:"장사할 요일, 장사할 시간에 직접 가서 보세요.",art:{kind:"list",items:[{mark:"1",text:"몇 살쯤인가요?"},{mark:"2",text:"멈춰 서나요?"},{mark:"3",text:"옆 가게에 손님이 있나요?"}]}},
  {tone:"red",lead:"어디가 맞을지 모르겠다면",big:["같이","걸어 봐요"],note:"업종을 알려 주시면 맞는 쪽부터 보여 드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-alley.webp"}},
 ],
 evidence:{
  title:"산본 중심상가에는 가게가 1,797곳 있어요",
  intro:"제일 많은 건 음식점이에요. 어떤 가게가 많은지 공공 자료로 봤어요.",
  bars:[{label:"음식점",width:100,text:"523곳",strong:true},{label:"소매",width:59.5,text:"311곳"},{label:"미용·수리",width:54.9,text:"287곳"},{label:"학원·교육",width:32.7,text:"171곳"}],
  barsNote:"산본역 3번 출구 상권, 2026년 9월 기준. 많은 업종 네 가지만 적었어요.",
  facts:[
   {value:"37,749명",label:"하루에 산본역을 타고 내린 사람",note:"2026년 10월 하루 평균, 교통카드 기준"},
  ],
  caution:"분수대, 먹자골목, 시청 쪽을 나눠서 낸 통계는 찾지 못했어요. 구역별 손님 이야기는 제가 중개하면서 본 것이에요.",
 },
 sections:[
  {title:"분수대가 제일 좋은 자리 아닌가요?",paragraphs:[
   "지나가다 사는 물건을 판다면 좋은 자리예요. 그런데 저녁에 앉아서 술 한잔하는 가게라면 이야기가 달라요. 비싼 월세를 내고도 우리 손님은 다른 길로 갈 수 있어요."]},
  {title:"낮에 한 번, 밤에 한 번 가 보세요",paragraphs:[
   "점심 장사를 할 거면 평일 점심에, 저녁 장사를 할 거면 저녁에 가 보세요. 주말에 북적이는 것만 보고 정하면 평일에 놀라요.",
   "가서 볼 것은 세 가지예요. 지나가는 사람이 몇 살쯤인지, 멈춰 서는지 그냥 지나가는지, 옆 가게에 손님이 앉아 있는지예요."]},
  {title:"금정역, 당동은요?",paragraphs:[
   "산본에서 가게를 하다가 2호점을 낼 때 그쪽을 보는 분이 있어요. 첫 가게로 찾는 분은 많지 않았어요."]},
 ],
 closing:"업종만 말씀해 주세요. 어느 쪽부터 볼지 말씀드리고, 그 자리의 단점도 같이 말씀드릴게요.",
 sources:[
  {what:"상권 점포 수와 업종",source:"소상공인시장진흥공단 상가(상권)정보 (2026년 9월)",url:"https://www.data.go.kr/data/15012005/openapi.do"},
  {what:"산본역 이용객",source:"서울 열린데이터광장 (2026년 10월)",url:"https://data.seoul.go.kr/dataList/OA-12914/S/1/datasetView.do"},
  {what:"더 자세한 산본 상권 숫자",source:"선부동산 산본 상권 분석",url:"/market"},
 ],
},{
 slug:"cannot-sign",
 title:"마음에 쏙 드는데 계약하면 안 되는 자리",
 summary:"자리도 월세도 좋은데 내 업종으로는 못 여는 가게가 있어요. 병원과 학원이 산본에서 못 들어간 이유와 계약 전에 물어볼 말을 적었어요.",
 published:"2026-12-23",
 cover:"/images/stories/vacant-unit.webp",
 call:"내 업종 되는지 물어보기",
 cards:[
  {tone:"yellow",lead:"자리가 마음에 쏙 들어도",big:["계약하면","안 돼요"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/vacant-unit.webp"},
  {tone:"ink",lead:"병원을 열려고 했는데",big:["장애인","시설을","못 놔요"],note:"꼭 있어야 하는 시설을 설치할 수 없어서 못 들어간 자리가 있어요.",art:{kind:"blocks",items:[{label:"자리",value:"좋아요"},{label:"월세",value:"좋아요"},{label:"장애인 시설",value:"안 돼요",open:true},{label:"계약",value:"멈춤",open:true}]}},
  {tone:"red",lead:"학원을 열려고 했는데",big:["건물","용도가","안 맞아요"],note:"용도를 바꿔야 하는데, 그게 어려운 건물이 있어요.",art:{kind:"blocks",caption:"학원은 크기에 따라 건물 용도가 달라요",items:[{label:"500㎡ 미만",value:"근린생활"},{label:"500㎡ 이상",value:"교육연구"}]}},
  {tone:"white",lead:"조용한 가게를 하려는데",big:["옆집이","쿵쿵","울려요"],accent:"쿵쿵",note:"조용해야 하는 가게와 음악, 운동처럼 소리 나는 가게는 서로 부딪쳐요.",art:{kind:"blocks",items:[{label:"우리 가게",value:"조용히",open:true},{label:"옆집",value:"쿵쿵!"}]}},
  {tone:"ink",lead:"계약금 보내기 전에 한마디만",big:["여기서","내 업종","돼요?"],note:"월세보다 이걸 먼저 물어보세요.",art:{kind:"talk",items:[{text:"여기서 내 업종 돼요?",me:true},{text:"안 되면 용도를 바꿀 수 있어요?",me:true},{text:"허가가 안 나면 계약금은요?",me:true}]}},
  {tone:"red",lead:"인테리어 견적보다 먼저",big:["업종부터","확인해요"],note:"그 자리에서 할 수 있는 업종인지 같이 알아볼게요.",art:{kind:"list",items:[{mark:"1",text:"업종 확인",strong:true},{mark:"2",text:"계약"},{mark:"3",text:"인테리어"}]}},
 ],
 evidence:{
  title:"법에도 이렇게 적혀 있어요",
  intro:"병원과 학원은 가게를 빌린다고 바로 열 수 있는 게 아니에요. 2026년 11월에 시행된 법에서 찾아봤어요.",
  facts:[
   {value:"모든 의원",label:"장애인 편의시설을 갖춰야 하는 곳에 들어가요",note:"의원, 치과의원, 한의원은 넓이 기준이 없어요. 작아도 대상이에요"},
   {value:"500㎡",label:"학원은 이 크기부터 건물 용도가 달라져요",note:"약 151평. 작으면 ‘제2종 근린생활시설’, 크면 ‘교육연구시설’이에요"},
   {value:"시청 허가",label:"일반 상가를 500㎡ 이상 학원으로 바꿀 때",note:"근린생활시설을 교육연구시설로 바꾸는 일이라 허가를 받아야 해요"},
  ],
  caution:"무엇을 갖춰야 하는지는 건물과 공사 내용에 따라 달라요. 계약 전에 군포시청 건축 부서에 주소를 말하고 꼭 확인하세요.",
 },
 sections:[
  {title:"건물에도 정해진 쓰임이 있어요",paragraphs:[
   "건물마다 ‘여기는 이런 용도로 쓴다’고 적어 둔 서류가 있어요. 건축물대장이에요. 내 업종과 용도가 다르면 바꿔야 하는데, 쉽게 되는 건물도 있고 어려운 건물도 있어요."]},
  {title:"옆집도 보세요",paragraphs:[
   "조용해야 하는 가게 옆이나 위에 음악 소리 나는 가게, 운동하는 가게가 있으면 서로 힘들어요. 반대로 내가 소리 나는 업종이면 이웃이 싫어할 수 있어요.",
   "그 가게들이 문 여는 시간에 가서 직접 들어 보세요."]},
  {title:"계약 전에 이 세 가지를 물어보세요",paragraphs:[
   "하나, 이 자리에서 내 업종으로 영업할 수 있나요?",
   "둘, 안 되면 용도를 바꿀 수 있나요? 돈은 누가 내나요?",
   "셋, 허가가 안 나오면 계약금은 어떻게 되나요? 답을 들었으면 계약서에 적으세요."]},
 ],
 closing:"마음에 드는 자리가 있으면 계약금부터 보내지 마세요. 업종을 말씀해 주시면 되는 자리인지부터 같이 볼게요.",
 sources:[
  {what:"의원의 장애인 편의시설",source:"장애인등편의법 시행령 별표 1, 국가법령정보센터",url:"https://www.law.go.kr/법령별표서식/(장애인ㆍ노인ㆍ임산부등의편의증진보장에관한법률시행령,별표1)"},
  {what:"의원과 학원의 건물 용도",source:"건축법 시행령 별표 1, 국가법령정보센터",url:"https://www.law.go.kr/법령별표서식/(건축법시행령,별표1)"},
  {what:"용도변경 허가",source:"건축법 제19조, 국가법령정보센터",url:"https://www.law.go.kr/법령/건축법/제19조"},
 ],
},{
 slug:"opening-cost",
 title:"가게 하나 여는 데 1억? 5억?",
 summary:"산본에서 음식점, 카페, 미용실을 열려면 보증금까지 합쳐 적어도 1억원에서 5억원은 봐요. 돈이 어디로 나가는지, 층마다 보증금이 얼마나 다른지 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/vacant-unit.webp",
 call:"내 예산으로 되는 자리 물어보기",
 cards:[
  {tone:"yellow",lead:"가게 하나 여는 데",big:["1억?","5억?"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/vacant-unit.webp"},
  {tone:"ink",lead:"음식점, 카페, 미용실이라면",big:["적어도","1억에서","5억"],note:"보증금까지 모두 합친 돈이에요. 더 드는 가게도 있어요.",art:{kind:"ranges",max:50000,items:[{label:"제가 본 산본",from:10000,to:50000,text:"1억~5억원"},{label:"전국 모든 업종 평균",from:0,to:8300,text:"8,300만원"}]}},
  {tone:"red",lead:"산본 1층 보증금, 가운데 값이",big:["6,000만원"],note:"선부동산 매물을 싼 것부터 줄 세웠을 때 가운데예요. 위층으로 갈수록 내려가요. (12월 23일)",art:{kind:"columns",items:[{label:"1층",value:6000,text:"6,000만",strong:true},{label:"2층",value:3500,text:"3,500만"},{label:"3층",value:2250,text:"2,250만"},{label:"4층 이상",value:2000,text:"2,000만"}]}},
  {tone:"white",lead:"앞 사장님께 드리는 돈",big:["권리금은","0원부터","2억까지"],accent:"2억까지",note:"평수와 업종에 따라 많이 달라요.",art:{kind:"ranges",max:20000,items:[{label:"1층",from:1000,to:20000,text:"1,000만~2억원"},{label:"2층 이상",from:0,to:15000,text:"0원~1억 5,000만원"}]}},
  {tone:"ink",lead:"가게를 다 꾸민 다음에도",big:["버틸 돈이","남아","있나요?"],note:"문을 열자마자 손님이 꽉 차지는 않아요. 월세는 첫 달부터 나가요.",art:{kind:"blocks",items:[{label:"보증금"},{label:"권리금"},{label:"꾸미는 돈"},{label:"버틸 돈",open:true}]}},
  {tone:"red",lead:"업종과 예산을 알려 주시면",big:["되는","자리부터","볼게요"],note:"안 되는 예산이면 안 된다고 말씀드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-building.webp"}},
 ],
 evidence:{
  title:"보증금만 해도 층마다 이렇게 달라요",
  intro:"선부동산이 광고하는 산본동 임대 매물 82곳의 보증금이에요. 싼 것부터 줄 세웠을 때 가운데 값을 적었어요.",
  bars:[{label:"1층",width:100,text:"6,000만원",strong:true},{label:"2층",width:58.3,text:"3,500만원"},{label:"3층",width:37.5,text:"2,250만원"},{label:"4층 이상",width:33.3,text:"2,000만원"}],
  barsNote:"2026년 12월 23일 기준. 1층 21곳, 2층 16곳, 3층 10곳, 4층 이상 32곳. 지하 3곳은 뺐어요.",
  facts:[
   {value:"8,300만원",label:"소상공인이 가게를 여는 데 쓴 평균",note:"전국, 2024년 기준. 이 가운데 자기 돈은 5,900만원"},
   {value:"9,895만원",label:"서울 소상공인이 처음에 넣은 돈",note:"2022~2024년 조사 평균"},
  ],
  caution:"두 평균은 여러 업종을 섞은 숫자예요. 산본만 따로 낸 창업 비용 통계는 찾지 못했어요. 1억원에서 5억원은 제가 음식점, 카페, 미용실을 중개하면서 본 범위예요.",
 },
 sections:[
  {title:"돈은 네 군데로 나가요",paragraphs:[
   "보증금, 권리금, 가게를 꾸미는 돈, 그리고 문 연 뒤에 버틸 돈이에요. 앞의 세 가지에 다 써 버리면 마지막 돈이 모자라요."]},
  {title:"돌려받는 돈과 아닌 돈을 나눠 보세요",paragraphs:[
   "보증금은 나갈 때 돌려받는 돈이에요. 밀린 월세가 있으면 그만큼 빼고 받아요.",
   "권리금은 달라요. 다음에 들어올 사장님이 줘야 받을 수 있어요. 낸 만큼 꼭 돌려받는다고 생각하면 안 돼요."]},
  {title:"예산이 빠듯하면 이렇게 줄여요",paragraphs:[
   "손님이 찾아오는 가게라면 위층을 보세요. 보증금도 월세도 내려가요.",
   "앞 가게의 시설을 그대로 쓸 수 있는 자리도 있어요. 권리금을 내더라도 새로 꾸미는 돈보다 적은지 비교해 보세요."]},
 ],
 closing:"얼마까지 쓸 수 있는지 편하게 말씀해 주세요. 그 돈으로 되는 자리와 안 되는 자리를 나눠서 말씀드릴게요.",
 sources:[
  {what:"전국 평균 창업비용",source:"파이낸셜뉴스, 2024년 소상공인실태조사 인용 (2026년 3월 13일)",url:"https://www.fnnews.com/news/202603130840507888"},
  {what:"서울 소상공인 초기 투자금",source:"서울시 내 손안에 서울, 서울시 소상공인 생활백서",url:"https://mediahub.seoul.go.kr/archives/2016341"},
  {what:"층별 보증금",source:"선부동산 광고 매물 (2026년 12월 23일)",url:"/listings?type=lease"},
 ],
},{
 slug:"maintenance-fee",
 title:"월세는 싼데 관리비가 세 배래요",
 summary:"산본 상가 관리비는 분양 평수로 한 평에 7,000원 정도예요. 그런데 세 배 넘게 나오는 건물도 있어요. 왜 그런지, 계약 전에 무엇을 물어볼지 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/sanbon-building.webp",
 call:"이 건물 관리비 물어보기",
 cards:[
  {tone:"white",lead:"월세 싸다고 좋아했는데",big:["관리비가","세 배"],accent:"세 배",note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-building.webp"},
  {tone:"ink",lead:"산본 상가 관리비는 보통",big:["한 평에","7,000원"],note:"전기를 얼마나 쓰는지에 따라 늘기도 하고 줄기도 해요.",art:{kind:"columns",caption:"분양 평수로 계산한 한 달 관리비",items:[{label:"10평",value:7,text:"7만원"},{label:"20평",value:14,text:"14만원"},{label:"30평",value:21,text:"21만원",strong:true}]}},
  {tone:"yellow",lead:"그 ‘한 평’은요",big:["가게 안","평수가","아니에요"],note:"복도와 계단처럼 같이 쓰는 곳까지 나눠 넣은 분양 평수예요.",art:{kind:"list",items:[{mark:"",text:"가게 안"},{mark:"+",text:"복도, 계단"},{mark:"+",text:"화장실"},{mark:"=",text:"분양 평수",strong:true}]}},
  {tone:"red",lead:"세 배 넘게 나오는 곳은",big:["복합","상가"],note:"같이 쓰는 면적이 넓어서 다른 건물보다 관리비가 많이 나와요.",art:{kind:"columns",caption:"분양 30평으로 계산한 예",items:[{label:"보통 건물",value:21,text:"21만원"},{label:"복합상가",value:63,text:"63만원",strong:true}]}},
  {tone:"white",lead:"계약 전에 이 한마디만",big:["지난달","관리비","얼마예요?"],accent:"관리비",note:"말로만 듣지 말고 고지서를 보여 달라고 하세요.",art:{kind:"talk",items:[{text:"지난달 관리비 얼마예요?",me:true},{text:"고지서 좀 보여 주세요.",me:true}]}},
  {tone:"red",lead:"월세만 비교하지 말고",big:["합친 돈을","보세요"],note:"월세와 관리비를 더해서 자리끼리 비교해 드릴게요.",art:{kind:"list",items:[{mark:"",text:"월세"},{mark:"+",text:"관리비"},{mark:"=",text:"다달이 내는 돈",strong:true}]}},
 ],
 evidence:{
  title:"30평이면 한 달에 42만원 차이예요",
  intro:"분양 평수가 30평인 가게로 계산해 봤어요. 한 평에 7,000원인 건물과 그 세 배인 건물이에요.",
  bars:[{label:"보통 건물",width:33.3,text:"21만원"},{label:"세 배 나오는 건물",width:100,text:"63만원",strong:true}],
  barsNote:"이해를 돕는 계산이에요. 한 달에 42만원, 1년이면 504만원 차이예요. 실제 금액은 건물과 전기 사용량에 따라 달라요.",
  facts:[
   {value:"14개 항목",label:"관리비 내역을 달라고 할 수 있어요",note:"2026년 5월 12일부터 바뀐 법이에요. 청소비, 경비비, 승강기 유지비 등이 들어가요"},
   {value:"월 10만원",label:"관리비가 이보다 적으면 간단히 알려 줘도 돼요",note:"금액 없이 어떤 항목이 들어 있는지만 알려 주면 돼요"},
  ],
  caution:"산본 상가만 따로 낸 관리비 통계는 찾지 못했어요. 한 평에 7,000원과 세 배는 제가 중개하면서 본 것이에요. 보증금과 월세가 아주 큰 계약은 바뀐 법을 그대로 적용받지 못할 수 있으니 계약 전에 확인하세요.",
 },
 sections:[
  {title:"전용 평수와 분양 평수가 달라요",paragraphs:[
   "전용 평수는 우리 가게 안쪽만 잰 넓이예요. 분양 평수는 거기에 복도, 계단, 화장실처럼 같이 쓰는 곳을 나눠 더한 넓이예요.",
   "가게 안은 똑같이 15평이어도 같이 쓰는 곳이 넓은 건물이면 분양 평수가 훨씬 커요. 관리비도 그만큼 올라가요."]},
  {title:"월세가 싼 자리가 더 비쌀 수 있어요",paragraphs:[
   "월세가 30만원 싸도 관리비가 40만원 더 나오면 다달이 10만원을 더 내는 거예요. 두 돈을 더해서 비교하세요."]},
  {title:"이렇게 물어보세요",paragraphs:[
   "하나, 지난여름과 지난겨울 관리비가 얼마였나요? 냉난방을 많이 쓰는 달은 다를 수 있어요.",
   "둘, 전기와 수도 요금이 관리비에 들어 있나요, 따로 내나요?",
   "셋, 가게가 비어 있을 때 밀린 관리비는 없나요?"]},
 ],
 closing:"마음에 드는 자리가 있으면 관리비부터 같이 확인해요. 월세와 더해서 한 달에 얼마 나가는지 알려 드릴게요.",
 sources:[
  {what:"관리비 내역을 요청할 권리",source:"법무부 보도자료 (2026년 5월 12일 시행)",url:"https://www.moj.go.kr/bbs/moj/182/606471/artclView.do"},
  {what:"14개 항목, 월 10만원 기준",source:"SBS Biz (2026년 5월 12일)",url:"https://biz.sbs.co.kr/amp/article/20000309698"},
 ],
},{
 slug:"clinic",
 title:"병원 원장님은 자리를 이렇게 봐요",
 summary:"산본역 상권에는 의원이 117곳 있어요. 병원 원장님들이 자리를 볼 때 무엇을 먼저 보는지, 좋은 자리인데도 왜 못 들어가는지 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/empty-room.webp",
 call:"병원 되는 자리 물어보기",
 cards:[
  {tone:"ink",lead:"병원 원장님들이 찾는 건",big:["일등 할","자리"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/empty-room.webp"},
  {tone:"red",lead:"첫째",big:["눈에","잘 띄나"],note:"어디에 있는지, 간판이 잘 보이는지를 봐요.",art:{kind:"photo",src:"/images/stories/sanbon-building.webp"}},
  {tone:"yellow",lead:"둘째",big:["안이","넓은가"],note:"가게 안은 클수록 좋아하세요.",art:{kind:"ranges",max:82,caption:"선부동산 매물, 2026년 12월 23일",items:[{label:"산본동 임대 매물",from:0,to:82,text:"82곳"},{label:"그중 50평 넘는 곳",from:0,to:9,text:"9곳"}]}},
  {tone:"white",lead:"셋째",big:["여기서","일등","하겠나"],accent:"일등",note:"매출이 좋은 자리, 본인이 일등 할 수 있는 자리를 찾으세요.",art:{kind:"columns",caption:"산본역 상권에 이미 있는 곳",items:[{label:"치과",value:33,text:"33곳",strong:true},{label:"한의원",value:22,text:"22곳"},{label:"내과·소아과",value:14,text:"14곳"}]}},
  {tone:"ink",lead:"그런데 여기서 막혀요",big:["장애인","시설","되나요?"],note:"시설을 설치할 수 없거나 건물 용도를 바꾸기 어려워서 못 들어간 자리가 있어요.",art:{kind:"blocks",items:[{label:"장애인 시설",value:"?",open:true},{label:"건물 용도",value:"?",open:true}]}},
  {tone:"red",lead:"진료 과목을 말씀해 주시면",big:["되는","자리부터","볼게요"],note:"들어갈 수 있는 건물인지부터 같이 확인해요.",art:{kind:"photo",src:"/images/stories/sanbon-street.webp"}},
 ],
 evidence:{
  title:"산본역 상권에 의원만 117곳이에요",
  intro:"어떤 병원이 많은지 세어 봤어요. 이미 많은 과목이면 그 안에서 일등 할 방법이 있어야 해요.",
  bars:[{label:"치과",width:100,text:"33곳",strong:true},{label:"한의원",width:66.7,text:"22곳"},{label:"내과·소아과",width:42.4,text:"14곳"},{label:"피부·비뇨기과",width:39.4,text:"13곳"},{label:"외과",width:30.3,text:"10곳"}],
  barsNote:"산본역 3번 출구 상권, 2026년 9월 기준. 많은 과목 다섯 가지만 적었어요.",
  facts:[
   {value:"9곳",label:"50평이 넘는 산본동 임대 매물",note:"선부동산 매물 82곳 중에서, 2026년 12월 23일 기준"},
   {value:"1,840곳",label:"2025년에 새로 연 의원",note:"전국"},
   {value:"1,011곳",label:"같은 해 문 닫은 의원",note:"전국. 병원이라고 다 잘되는 건 아니에요"},
  ],
  caution:"공공 자료에 등록된 분류로 센 숫자라 실제 간판과 조금 다를 수 있어요. 원장님들이 보는 세 가지는 제가 중개하면서 들은 것이에요.",
 },
 sections:[
  {title:"자리보다 건물을 먼저 확인하세요",paragraphs:[
   "의원은 크기가 작아도 장애인 편의시설을 갖춰야 하는 곳에 들어가요. 입구에 계단만 있거나 승강기가 없으면 시설을 놓기 어려울 수 있어요.",
   "건물 용도도 봐야 해요. 병원으로 쓸 수 있는 용도인지, 아니면 바꿀 수 있는지 계약 전에 확인하세요."]},
  {title:"같은 과목이 몇 곳인지 세어 보세요",paragraphs:[
   "후보 자리 앞에 서서 걸어서 5분 안에 같은 과목이 몇 곳인지 세어 보세요. 그 병원들이 못 하는 것을 우리가 할 수 있으면 해 볼 만한 자리예요."]},
  {title:"조용한지도 보세요",paragraphs:[
   "위층이나 옆에 음악을 크게 트는 곳, 운동하는 곳이 있으면 진료에 방해가 될 수 있어요. 그 가게들이 문 여는 시간에 가 보세요."]},
 ],
 closing:"진료 과목과 필요한 넓이를 말씀해 주세요. 좋은 자리인지보다 들어갈 수 있는 자리인지부터 같이 볼게요.",
 sources:[
  {what:"산본역 상권의 병원 수",source:"소상공인시장진흥공단 상가(상권)정보 (2026년 9월)",url:"https://www.data.go.kr/data/15012005/openapi.do"},
  {what:"50평이 넘는 매물 수",source:"선부동산 광고 매물 (2026년 12월 23일)",url:"/listings?type=lease"},
  {what:"새로 연 의원과 문 닫은 의원",source:"SBS Biz, 건강보험심사평가원 자료 인용 (2026년 2월 23일)",url:"https://biz.sbs.co.kr/amp/article/20000292744"},
  {what:"의원의 장애인 편의시설",source:"장애인등편의법 시행령 별표 1, 국가법령정보센터",url:"https://www.law.go.kr/법령별표서식/(장애인ㆍ노인ㆍ임산부등의편의증진보장에관한법률시행령,별표1)"},
 ],
},{
 slug:"popular-shops",
 title:"요즘 산본에서 많이 찾는 가게",
 summary:"요즘 산본에서는 무인판매점, 병원, 야채가게 자리를 많이 찾으세요. 산본역 상권의 가게 수와 함께, 많이 찾는 업종이라고 바로 따라 하면 안 되는 이유를 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/sanbon-alley.webp",
 call:"내 업종 자리 물어보기",
 cards:[
  {tone:"yellow",lead:"산본에서 가게 자리",big:["요즘 뭐","찾아요?"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-alley.webp"},
  {tone:"ink",lead:"많이 찾으시는 건",big:["무인판매","병원","야채가게"],note:"저한테 자리를 물어보시는 분들 이야기예요.",art:{kind:"columns",caption:"산본역 상권에 이미 있는 가게, 2026년 9월",items:[{label:"의원",value:117,text:"117곳"},{label:"채소·과일",value:2,text:"2곳",strong:true}]}},
  {tone:"white",lead:"많이 열고 많이 닫는 건",big:["카페","음식점","술집"],note:"새로 들어오는 곳도 많고, 접고 나가는 곳도 많아요.",art:{kind:"columns",caption:"산본역 상권에 있는 가게, 2026년 9월",items:[{label:"카페",value:64,text:"64곳",strong:true},{label:"요리 주점",value:56,text:"56곳"}]}},
  {tone:"red",lead:"“그럼 무인으로 하면 되겠네요.”",big:["남들도","그렇게","생각해요"],note:"무인점포가 크게 느는 동안 아이스크림 할인점 매출은 오히려 줄었어요.",art:{kind:"blocks",caption:"전국, 삼성카드 자료",items:[{label:"무인 매장 수",value:"+314%"},{label:"아이스크림점 매출",value:"-10%",open:true}]}},
  {tone:"ink",lead:"유행보다 먼저 볼 것",big:["그 길에","몇 곳","있어요?"],note:"같은 가게가 이미 있는지 직접 걸으면서 세어 보세요.",art:{kind:"list",items:[{mark:"1",text:"같은 가게가 몇 곳인지"},{mark:"2",text:"얼마에 파는지"},{mark:"3",text:"손님이 있는지"}]}},
  {tone:"red",lead:"생각해 둔 업종이 있다면",big:["자리부터","맞춰 봐요"],note:"그 업종이 들어갈 수 있는 자리인지 같이 볼게요.",art:{kind:"photo",src:"/images/stories/sanbon-street.webp"}},
 ],
 evidence:{
  title:"산본역 상권에 채소·과일 가게는 2곳이에요",
  intro:"많이 찾으신다는 야채가게가 실제로는 얼마나 있을까요? 많이 열고 많이 닫는 업종과 같이 세어 봤어요.",
  bars:[{label:"카페",width:100,text:"64곳"},{label:"요리 주점",width:87.5,text:"56곳"},{label:"채소·과일",width:3.1,text:"2곳",strong:true}],
  barsNote:"산본역 3번 출구 상권, 2026년 9월 기준. 산본시장과 마트 안의 채소 코너는 들어 있지 않아요.",
  facts:[
   {value:"314%",label:"늘어난 무인 프랜차이즈 매장",note:"전국, 2020년부터 2025년 초까지. 삼성카드 자료"},
   {value:"10% 감소",label:"아이스크림 할인점 매출",note:"전국, 같은 삼성카드 자료. 가게는 느는데 매출은 줄었어요"},
   {value:"1만 1,015건",label:"2025년 무인점포 절도",note:"전국. 2021년 3,514건의 세 배가 넘어요"},
  ],
  caution:"산본의 무인점포가 몇 곳인지는 따로 낸 통계를 찾지 못했어요. 많이 찾는 업종은 저한테 문의하신 분들을 보고 말씀드리는 거예요.",
 },
 sections:[
  {title:"적다고 다 기회는 아니에요",paragraphs:[
   "채소·과일 가게가 적은 건 빈자리일 수도 있고, 해 보니 안 돼서일 수도 있어요. 가까운 마트와 시장에서 얼마에 파는지 먼저 보세요."]},
  {title:"무인점포는 사람만 없는 거예요",paragraphs:[
   "물건을 채우고, 청소하고, 도둑을 막는 일은 그대로 남아요. 가까이 살아서 자주 들를 수 있는 자리인지 보세요."]},
  {title:"병원은 되는 건물이 따로 있어요",paragraphs:[
   "병원은 자리가 좋아도 장애인 시설이나 건물 용도 때문에 못 들어가는 곳이 있어요. 건물부터 확인해야 해요."]},
 ],
 closing:"남들이 많이 하는 업종보다 그 자리에 맞는 업종이 오래가요. 생각해 둔 업종이 있으면 말씀해 주세요.",
 sources:[
  {what:"산본역 상권의 업종별 가게 수",source:"소상공인시장진흥공단 상가(상권)정보 (2026년 9월)",url:"https://www.data.go.kr/data/15012005/openapi.do"},
  {what:"무인점포 증가와 절도",source:"세계일보, 삼성카드·경찰청 자료 인용 (2026년 4월 15일)",url:"https://www.segye.com/newsView/20260415521405"},
  {what:"아이스크림 할인점 매출",source:"뉴스토마토, 삼성카드 자료 인용",url:"https://www.newstomato.com/readnews.aspx?no=1296691"},
 ],
},{
 slug:"regrets",
 title:"가게 열고 제일 많이 하는 후회 세 가지",
 summary:"지나가는 사람만 봤다, 열정만 믿었다, 남는 돈을 잘못 계산했다. 산본 상가 중개사가 본 세 가지 후회와 계약 전에 해 볼 일을 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/sanbon-street.webp",
 call:"계약 전에 같이 따져 보기",
 cards:[
  {tone:"ink",lead:"가게 열고 나서 하는",big:["후회","세 가지"],note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-street.webp"},
  {tone:"red",lead:"후회 하나",big:["사람만","많으면","될 줄"],note:"많이 지나가도 내 손님이 아니면 그냥 지나가요.",art:{kind:"blocks",items:[{label:"지나가는 사람",value:"많아요"},{label:"내 손님",value:"?",open:true}]}},
  {tone:"yellow",lead:"후회 둘",big:["열심히","하면","될 줄"],note:"열심히는 기본이에요. 잘해야 해요.",art:{kind:"talk",items:[{text:"가족은 다 맛있다고 해요."},{text:"돈 내고 먹을 사람은요?",me:true}]}},
  {tone:"white",lead:"후회 셋",big:["많이 팔면","남는 줄"],accent:"남는 줄",note:"매출에 비해 월세가 너무 크면 팔아도 남는 게 없어요.",art:{kind:"list",items:[{mark:"−",text:"월세, 관리비"},{mark:"−",text:"재료값"},{mark:"−",text:"사람 쓰는 돈"},{mark:"=",text:"남는 돈은?",strong:true}]}},
  {tone:"ink",lead:"세 가지 모두",big:["계약 전에","알 수","있어요"],note:"가 보고, 물어보고, 계산해 보면 돼요.",art:{kind:"list",items:[{mark:"✓",text:"가 보기"},{mark:"✓",text:"물어보기"},{mark:"✓",text:"계산해 보기"}]}},
  {tone:"red",lead:"후회하기 전에",big:["지금","따져 봐요"],note:"그 자리의 단점과 위험한 점까지 말씀드릴게요.",art:{kind:"photo",src:"/images/stories/empty-room.webp"}},
 ],
 evidence:{
  title:"음식점은 한 해에 100곳 중 15곳이 닫아요",
  intro:"2025년에 문을 닫은 사업자의 비율이에요. 음식업과 소매업이 전체보다 훨씬 높아요.",
  bars:[{label:"소매업",width:100,text:"15.40%"},{label:"음식업",width:98.3,text:"15.14%",strong:true},{label:"전체",width:56.1,text:"8.64%"}],
  barsNote:"전국, 2025년 기준. 중소벤처기업부가 2026년 6월 30일에 발표했어요.",
  facts:[
   {value:"97만 6천",label:"2025년에 문 닫은 사업자 수",note:"전국. 2024년에는 100만 8천이었어요"},
   {value:"70.9%",label:"남는 돈이 줄거나 장사가 안돼서 닫았어요",note:"폐업한 소상공인에게 이유를 물은 결과"},
  ],
  caution:"산본만 따로 낸 폐업 통계는 찾지 못했어요. 세 가지 후회는 제가 중개하면서 보고 들은 것이에요.",
 },
 sections:[
  {title:"사람 수 말고, 내 손님 수를 세세요",paragraphs:[
   "장사할 요일과 시간에 그 자리 앞에 한 시간만 서 보세요. 지나가는 사람 말고, 우리 가게에 들어올 것 같은 사람만 세는 거예요."]},
  {title:"내 실력을 남한테 물어보세요",paragraphs:[
   "가족과 친구는 다 맛있다고 해요. 돈을 내고 사 먹을 사람에게 물어봐야 해요. 같은 업종에서 먼저 일해 보는 것도 방법이에요."]},
  {title:"거꾸로 계산해 보세요",paragraphs:[
   "한 달에 내가 가져가고 싶은 돈을 먼저 적으세요. 거기에 월세, 관리비, 재료값, 사람 쓰는 돈을 더해요. 그만큼 팔려면 하루에 손님이 몇 명 와야 하는지 나와요.",
   "그 숫자가 그 자리에서 될 것 같지 않으면, 자리를 바꾸거나 월세를 낮춰야 해요."]},
 ],
 closing:"계약서에 도장 찍기 전에 한 번만 같이 따져 봐요. 안 맞는 자리면 안 맞는다고 말씀드릴게요.",
 sources:[
  {what:"폐업률, 폐업 이유",source:"뉴시스, 중소벤처기업부 발표 인용 (2026년 6월 30일)",url:"https://www.newsis.com/view/NISX20260630_0003688944"},
 ],
},{
 slug:"two-years",
 title:"자리 하나 찾는 데 2년",
 summary:"첫 상담부터 1~2년을 같이 찾아서 원하던 자리에 들어간 손님이 있어요. 왜 급하게 정하지 않아도 되는지, 기다리는 동안 무엇을 하면 좋은지 적었어요.",
 published:"2026-12-24",
 cover:"/images/stories/sanbon-alley.webp",
 call:"천천히 같이 찾아보기",
 cards:[
  {tone:"white",lead:"가게 자리 하나 찾는 데",big:["길게는","2년"],accent:"2년",note:"산본에서 상가 중개하는 사람입니다",photo:"/images/stories/sanbon-alley.webp"},
  {tone:"ink",lead:"기억에 남는 손님이 있어요",big:["믿고","기다려","주셨어요"],note:"다른 부동산에 가지 않고 1~2년을 같이 찾으셨어요.",art:{kind:"ranges",max:24,items:[{label:"이 손님",from:12,to:24,text:"1~2년"},{label:"서울 가게 준비 평균",from:0,to:11.9,text:"11.9개월"}]}},
  {tone:"yellow",lead:"중간에 어려운 일도 있었지만",big:["원하던","그 자리","찾았어요"],note:"하던 가게를 넘겨받는 계약까지 잘 마쳤어요.",art:{kind:"list",items:[{mark:"1",text:"첫 상담"},{mark:"2",text:"1~2년 같이 찾기"},{mark:"3",text:"원하던 자리 계약",strong:true}]}},
  {tone:"red",lead:"“오늘 안 하면 나가요.”",big:["그 말에","정하지","마세요"],note:"급하게 정한 자리는 되돌리기 어려워요.",art:{kind:"talk",items:[{text:"오늘 안 하면 나가요."},{text:"한 번 더 보고 정할게요.",me:true}]}},
  {tone:"ink",lead:"첫 상담에서 바로 계약",big:["안 하셔도","돼요"],note:"어떤 자리가 맞는지 알아 가는 것부터 시작해요.",art:{kind:"list",caption:"찾는 동안 적어 두세요",items:[{mark:"1",text:"꼭 있어야 하는 것"},{mark:"2",text:"없어도 되는 것"},{mark:"3",text:"쓸 수 있는 돈"}]}},
  {tone:"red",lead:"오래 걸려도 괜찮아요",big:["같이","찾아요"],note:"맞는 자리가 나오면 말씀드릴게요.",art:{kind:"photo",src:"/images/stories/sanbon-building.webp"}},
 ],
 evidence:{
  title:"다들 준비하는 데 1년쯤 걸려요",
  intro:"나만 오래 걸리는 게 아니에요. 서울에서 가게를 연 분들에게 물어본 숫자예요.",
  facts:[
   {value:"11.9개월",label:"가게를 준비하는 데 걸린 시간",note:"서울 소상공인 평균, 2022~2024년 조사"},
   {value:"76.0%",label:"준비를 하고 나서 가게를 연 사람",note:"같은 조사. 준비하고 연 가게가 그렇지 않은 가게보다 이익도 더 많았어요"},
  ],
  caution:"산본에서 자리를 찾는 데 걸린 시간을 따로 낸 통계는 찾지 못했어요. 1~2년은 제가 만난 손님 이야기예요. 훨씬 빨리 찾는 분도 있어요.",
 },
 sections:[
  {title:"빨리 찾는 것보다 맞는 게 중요해요",paragraphs:[
   "가게는 한번 들어가면 나오기가 쉽지 않아요. 꾸민 돈과 권리금이 묶이기 때문이에요. 몇 달 더 찾는 게 몇 년 후회하는 것보다 나아요."]},
  {title:"기다리는 동안 할 일이 있어요",paragraphs:[
   "꼭 있어야 하는 것 세 가지와 없어도 되는 것 세 가지를 적어 보세요. 이게 정해져 있으면 좋은 자리가 나왔을 때 바로 알아볼 수 있어요.",
   "쓸 수 있는 돈도 미리 정해 두세요. 맞는 자리가 나온 다음에 돈을 알아보면 늦을 수 있어요."]},
  {title:"한 사람과 오래 이야기하면 좋은 점",paragraphs:[
   "처음부터 같이 찾으면 무엇이 싫었고 왜 안 했는지를 서로 알아요. 그래서 다음 자리를 볼 때는 안 맞는 곳을 미리 빼고 보여 드릴 수 있어요."]},
 ],
 closing:"지금 당장 계약할 생각이 없어도 괜찮아요. 어떤 가게를 하고 싶은지 이야기부터 들려주세요.",
 sources:[
  {what:"준비 기간, 준비하고 연 비율",source:"서울시 내 손안에 서울, 서울시 소상공인 생활백서",url:"https://mediahub.seoul.go.kr/archives/2016341"},
 ],
}];

export const storyHref=(story:Story)=>`/stories/${story.slug}`;
export const storyDate=(day:string)=>`${Number(day.slice(0,4))}년 ${Number(day.slice(5,7))}월 ${Number(day.slice(8,10))}일`;
