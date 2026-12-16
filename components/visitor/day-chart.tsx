"use client";
import {useEffect,useRef,useState} from "react";

type DayPoint={day:string;n:number|null};
const height=150,left=40,right=14,top=12,bottom=24;
const short=(day:string)=>`${Number(day.slice(5,7))}.${Number(day.slice(8,10))}`;
/** Smallest of 2, 4, 10, 20, 40, 100 … that fits the data, so the half-way gridline is a clean number too. */
function ceiling(max:number){for(let step=1;;step*=10)for(const m of [2,4,10])if(m*step>=max)return m*step;}

/** One measure per day as a line. Days before counting began stay empty. Pointer, touch and arrow keys read single days. */
export function DayChart({title,unit,color,points}:{title:string;unit:string;color:string;points:DayPoint[]}){
 const box=useRef<HTMLDivElement>(null),[width,setWidth]=useState(0),[active,setActive]=useState<number|null>(null);
 useEffect(()=>{
  if(!box.current)return;
  const watch=new ResizeObserver(([entry])=>setWidth(entry.contentRect.width));
  watch.observe(box.current);
  return()=>watch.disconnect();
 },[]);
 const last=points.length-1,max=ceiling(Math.max(0,...points.map(p=>p.n||0)));
 const x=(i:number)=>left+i*(width-left-right)/last,y=(n:number)=>top+(1-n/max)*(height-top-bottom);
 const known=points.map((p,i)=>({...p,i})).filter((p):p is {day:string;n:number;i:number}=>p.n!=null);
 const inside=(i:number)=>Math.max(0,Math.min(last,i));
 const pick=(clientX:number)=>setActive(inside(Math.round((clientX-box.current!.getBoundingClientRect().left-left)/(width-left-right)*last)));
 const shown=active==null?null:points[active];
 const every=width<500?10:5;
 return <figure className="min-w-0">
  <figcaption className="mb-1 flex items-center gap-2 text-sm font-bold"><i className="h-0.5 w-4" style={{background:color}}/>{title}</figcaption>
  <div ref={box} tabIndex={0} role="group" aria-label={`${title} 날짜별 그래프. 화살표 키로 하루씩 볼 수 있어요.`} className="relative touch-pan-y" style={{height}}
   onPointerMove={event=>pick(event.clientX)} onPointerDown={event=>pick(event.clientX)} onPointerLeave={event=>{if(event.pointerType==="mouse")setActive(null);}} onBlur={()=>setActive(null)}
   onKeyDown={event=>{const move=event.key==="ArrowLeft"?-1:event.key==="ArrowRight"?1:0;if(!move)return;event.preventDefault();setActive(now=>now==null?last:inside(now+move));}}>
   {width>0&&<svg width={width} height={height} aria-hidden className="block">
    {[0,max/2,max].map(v=><g key={v}><line x1={left} x2={width-right} y1={y(v)} y2={y(v)} stroke="var(--color-gray-200)"/><text x={left-8} y={y(v)+4} textAnchor="end" fontSize={11} fill="var(--color-gray-800)">{v.toLocaleString("ko-KR")}</text></g>)}
    {points.map((p,i)=>(last-i)%every===0&&<text key={p.day} x={i===last?width:x(i)} y={height-6} textAnchor={i===last?"end":"middle"} fontSize={11} fill="var(--color-gray-800)">{i===last?"오늘":short(p.day)}</text>)}
    {active!=null&&<line x1={x(active)} x2={x(active)} y1={top} y2={height-bottom} stroke="var(--color-gray-400)"/>}
    <polyline points={known.map(p=>`${x(p.i)},${y(p.n)}`).join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round"/>
    {known.filter(p=>p.i===(active??last)).map(p=><circle key={p.day} cx={x(p.i)} cy={y(p.n)} r={5} fill={color} stroke="#fff" strokeWidth={2}/>)}
   </svg>}
   {shown&&active!=null&&<div role="status" className="pointer-events-none absolute top-0 whitespace-nowrap bg-ink px-2 py-1 text-xs text-white" style={active>last/2?{right:width-x(active)+8}:{left:x(active)+8}}>{active===last?"오늘":short(shown.day)} · {shown.n==null?"기록 전":`${shown.n.toLocaleString("ko-KR")}${unit}`}</div>}
  </div>
 </figure>;
}
