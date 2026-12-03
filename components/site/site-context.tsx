"use client";
import {createContext,useCallback,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import type {InquiryContext} from "@/components/inquiry/inquiry-form";

type SiteState={
 /** Opens the contact dialog; without a context it uses the current page's listing or case. */
 openContact:(context?:InquiryContext)=>void;
 contact:InquiryContext|null;
 closeContact:()=>void;
 pageInquiry:InquiryContext|null;
 setPageInquiry:(context:InquiryContext|null)=>void;
};

const SiteContext=createContext<SiteState|null>(null);

export function SiteProvider({children}:{children:ReactNode}){
 const [contact,setContact]=useState<InquiryContext|null>(null);
 const [pageInquiry,setPageInquiry]=useState<InquiryContext|null>(null);
 const openContact=useCallback((context?:InquiryContext)=>setContact(context||pageInquiry||{kind:"general",goal:"상가 임대차 후보 비교"}),[pageInquiry]);
 const value=useMemo(()=>({openContact,contact,closeContact:()=>setContact(null),pageInquiry,setPageInquiry}),[openContact,contact,pageInquiry]);
 return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(){
 const value=useContext(SiteContext);
 if(!value)throw Error("useSite must be used inside SiteProvider");
 return value;
}

/** Detail pages register their listing or case so header, mobile bar and dialog ask about it. */
export function usePageInquiry(context:InquiryContext){
 const {setPageInquiry}=useSite();
 const {kind,title,reference,goal}=context;
 useEffect(()=>{setPageInquiry({kind,title,reference,goal});return()=>setPageInquiry(null);},[setPageInquiry,kind,title,reference,goal]);
}
