// Names for AI/search robots and for the places visitors come from. Copied from lineestate's lib/visit-source.ts so both sites use the same names.
// No imports here so `node --test` can load this file directly.

// Robot user agents, first match wins. *-user means someone asked an AI and it fetched the page at that moment.
const bots:[RegExp,string][]=[
 [/ChatGPT-User/i,"chatgpt-user"],[/OAI-SearchBot/i,"oai-searchbot"],[/GPTBot/i,"gptbot"],
 [/Perplexity-User/i,"perplexity-user"],[/PerplexityBot/i,"perplexitybot"],
 [/Claude-User/i,"claude-user"],[/Claude-SearchBot/i,"claude-searchbot"],[/ClaudeBot/i,"claudebot"],
 [/Google-CloudVertexBot|Google-Extended/i,"google-ai"],[/Googlebot/i,"googlebot"],[/bingbot/i,"bingbot"],
 [/Yeti\//i,"naver-yeti"],[/Daum(oa)?\//i,"daumbot"],[/meta-externalagent/i,"meta-ai"],[/Applebot/i,"applebot"],[/Amazonbot/i,"amazonbot"],
];

export function botSource(ua:string|null):string|null{
 if(!ua)return null;
 for(const [re,name] of bots)if(re.test(ua))return name;
 return null;
}

/** Other automatic programs: never counted as visitors. */
export const isRobot=(ua:string|null)=>!ua||!!botSource(ua)||/bot\b|crawl|spider|slurp|headless|lighthouse|python|curl|wget/i.test(ua);

// Referrer host or utm_source → name, first match wins. Blogs come before plain naver/google.
const places:[RegExp,string][]=[
 [/(^|\.)blog\.naver\.com$|^naver[-_]?blog$/,"naver-blog"],
 [/(^|\.)facebook\.com$/,"facebook"],[/(^|\.)instagram\.com$/,"instagram"],[/(^|\.)threads\.(net|com)$/,"threads"],
 [/(^|\.)youtube\.com$|^youtu\.be$/,"youtube"],[/(^|\.)tiktok\.com$/,"tiktok"],[/^x$|^t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/,"twitter"],
 [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/,"chatgpt"],[/(^|\.)perplexity\.ai$/,"perplexity"],
 [/^gemini\.google\.com$|^bard\.google\.com$/,"gemini"],[/(^|\.)claude\.ai$/,"claude"],[/^copilot\.microsoft\.com$/,"copilot"],
 [/(^|\.)google\.[a-z.]+$/,"google"],[/(^|\.)naver\.com$/,"naver"],[/(^|\.)bing\.com$/,"bing"],[/(^|\.)daum\.net$/,"daum"],
];

/** Where a visit came from. "direct" when nothing says so (typed address, bookmark, KakaoTalk …). null when it came from this site itself. */
export function visitSource(referrer:string,utm:string|null,ownHost:string):string|null{
 let host=utm?.toLowerCase().replace(/^https?:\/\//,"").split("/")[0]||"";
 if(!host&&referrer){try{host=new URL(referrer).hostname.toLowerCase();}catch{}}
 if(!host)return "direct";
 if(host===ownHost)return null;
 for(const [re,name] of places)if(re.test(host))return name;
 const name=host.replace(/^www\./,"").replace(/[^a-z0-9.-]/g,"").slice(0,40);
 return name.length>1?name:"direct";
}

/** Post name carried by a shared link (utm_content, else utm_campaign). Odd values are dropped; the visit still counts. */
export function postTag(query:URLSearchParams):string|null{
 for(const key of ["utm_content","utm_campaign"]){
  const tag=query.get(key)?.normalize("NFC").trim().toLowerCase().replace(/\s+/g,"-");
  if(tag&&/^[a-z0-9가-힣._-]{1,80}$/.test(tag))return tag;
 }
 return null;
}

/** Tablets are counted as phones. */
export const deviceOf=(ua:string):"phone"|"pc"=>/Mobi|Android|iPhone|iPad/i.test(ua)?"phone":"pc";
