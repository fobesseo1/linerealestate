import type {Metadata} from "next";
import {VisitorApp} from "@/components/visitor/visitor-app";

export const metadata:Metadata={title:"방문자 통계",robots:{index:false,follow:false}};
export default function VisitorPage(){return <VisitorApp/>;}
