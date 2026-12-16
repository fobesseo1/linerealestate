"use client";
import {useCallback,useEffect,useState,type FormEvent,type ReactNode} from "react";
import {Eye,EyeOff,LockKeyhole,LogOut,RefreshCw} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import {contentClient} from "@/lib/content/client";
import {markOwner} from "@/lib/visits/owner";
import {periods,type Stats} from "@/lib/visits/stats";
import {StatsView} from "./stats-view";

type View="loading"|"login"|"denied"|"ready"|"failed";

/** /visitor: the same sign-in as /admin (shared in this browser), then the numbers. The server checks the account again before sending any. */
export function VisitorApp(){
 const [view,setView]=useState<View>("loading"),[email,setEmail]=useState("");
 const [days,setDays]=useState(7),[result,setResult]=useState<{stats:Stats;days:number}|null>(null),[busy,setBusy]=useState(false);
 const load=useCallback(async(isCurrent:()=>boolean=()=>true)=>{
  setBusy(true);
  try{
   const session=(await contentClient()?.auth.getSession())?.data.session;
   if(!session){if(isCurrent())setView("login");return;}
   const response=await fetch(`/api/visitor?days=${days}`,{headers:{Authorization:`Bearer ${session.access_token}`},cache:"no-store"});
   const stats=response.ok?await response.json():null;
   if(!isCurrent())return;
   setEmail(session.user.email||"");
   if(stats){markOwner();setResult({stats,days});setView("ready");}
   else setView(response.status===401?"denied":"failed");
  }catch{if(isCurrent())setView("failed");}finally{if(isCurrent())setBusy(false);}
 },[days]);
 // Only the newest period's answer is shown, even if an earlier one arrives late.
 useEffect(()=>{let current=true;load(()=>current);return()=>{current=false;};},[load]);
 async function signOut(){await contentClient()?.auth.signOut();setResult(null);setView("login");}

 return <div className="min-h-dvh bg-background text-foreground">
  <header className="border-b border-border bg-white">
   <div className="mx-auto flex max-w-320 flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4">
    <a href="/"><img src="/logo.svg" alt="선부동산" className="h-12 w-38 object-contain"/></a>
    <span className="flex-1 font-bold">방문자 통계</span>
    {(view==="ready"||view==="failed")&&<><small className="text-xs text-gray-800 max-md:hidden">{email}</small><Button variant="outline" size="sm" onClick={signOut}><LogOut size={15}/>로그아웃</Button></>}
   </div>
  </header>
  {view==="loading"?<p className="p-16 text-center text-gray-800">로그인을 확인하고 있어요…</p>
   :view==="login"?<Login onDone={()=>load()}/>
   :view==="denied"?<Panel title="볼 수 있는 계정이 아니에요"><p>산본 관리자 계정으로 다시 로그인해 주세요.</p><Button className="h-12" onClick={signOut}>다른 계정으로 로그인</Button></Panel>
   :view==="failed"?<Panel title="통계를 불러오지 못했어요"><p>잠시 뒤에 다시 눌러 주세요.</p><Button className="h-12" disabled={busy} onClick={()=>load()}>다시 불러오기</Button></Panel>
   :result&&<main className="mx-auto max-w-320 px-5 pb-16 pt-8">
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
     <div><h1 className="text-2xl font-heavy">방문자 통계</h1><p className="mt-1 text-sm text-gray-800">{result.stats.range} 기준{result.stats.since?` · ${result.stats.since}부터 세기 시작했어요`:" · 아직 기록이 없어요"}</p></div>
     <div className="flex gap-2" role="group" aria-label="기간">
      {periods.map(p=><Button key={p.days} variant={days===p.days?"default":"outline"} aria-pressed={days===p.days} className="h-11 px-4" onClick={()=>setDays(p.days)}>{p.label}</Button>)}
      <Button variant="outline" aria-label="새로 불러오기" title="새로 불러오기" className="size-11 p-0" disabled={busy} onClick={()=>load()}><RefreshCw size={16} className={busy?"animate-spin":undefined}/></Button>
     </div>
    </div>
    <StatsView stats={result.stats} days={result.days}/>
   </main>}
 </div>;
}

function Panel({title,children}:{title:string;children:ReactNode}){
 return <Card className="mx-auto my-16 flex w-[min(460px,90%)] flex-col gap-4 p-8 text-sm leading-relaxed text-gray-800 max-md:my-8 max-md:p-6"><LockKeyhole size={28} className="text-ink"/><h1 className="text-2xl font-extrabold text-ink">{title}</h1>{children}</Card>;
}

function Login({onDone}:{onDone:()=>Promise<void>}){
 const [visible,setVisible]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  setBusy(true);setMessage("");
  try{
   const {error}=await contentClient()!.auth.signInWithPassword({email:String(form.get("username")).trim(),password:String(form.get("password"))});
   if(error)setMessage(error.status===400?"이메일 또는 비밀번호가 맞지 않아요.":"지금 로그인할 수 없어요. 잠시 뒤에 다시 해 주세요.");
   else await onDone();
  }catch{setMessage("지금 로그인할 수 없어요. 잠시 뒤에 다시 해 주세요.");}finally{setBusy(false);}
 }
 const input="h-12 w-full px-3 text-base text-ink";
 return <Panel title="로그인">
  <p>산본 관리자에서 쓰는 이메일과 비밀번호를 넣어 주세요.</p>
  <form onSubmit={submit} className="flex flex-col gap-4">
   <label className="flex flex-col gap-2">이메일<input className={input} name="username" type="email" autoComplete="username" required/></label>
   <div className="flex flex-col gap-2">
    <label htmlFor="visitor-password">비밀번호</label>
    <div className="relative">
     <input id="visitor-password" className={`${input} pr-12`} name="password" type={visible?"text":"password"} autoComplete="current-password" required/>
     <button type="button" aria-label={visible?"비밀번호 숨기기":"비밀번호 보기"} onClick={()=>setVisible(!visible)} className="absolute right-0 top-0 grid size-12 place-items-center">{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button>
    </div>
   </div>
   {message&&<p role="alert" className="text-brand">{message}</p>}
   <Button type="submit" className="h-12 text-md" disabled={busy}>{busy?"로그인 중…":"로그인"}</Button>
  </form>
  <a href="/admin" className="py-2 text-center text-xs underline underline-offset-4">비밀번호를 잊으셨나요? 관리자 페이지에서 다시 정하기</a>
 </Panel>;
}
