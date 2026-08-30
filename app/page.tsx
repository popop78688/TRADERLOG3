"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";
import LoginForm from "@/components/LoginForm";
import Dashboard from "@/components/Dashboard";
const ALLOWED=["minion1015@naver.com","hand1214@naver.com"];
export default function Home(){
 const [user,setUser]=useState<any>(null); const [loading,setLoading]=useState(true);
 useEffect(()=>{supabase.auth.getSession().then(({data})=>{const u=data.session?.user||null;if(u&&!ALLOWED.includes((u.email||"").toLowerCase())){supabase.auth.signOut();setUser(null)}else setUser(u);setLoading(false)});
 const {data:l}=supabase.auth.onAuthStateChange((_,s)=>{const u=s?.user||null;if(u&&!ALLOWED.includes((u.email||"").toLowerCase())){supabase.auth.signOut();setUser(null)}else setUser(u);setLoading(false)});return()=>l.subscription.unsubscribe()},[]);
 if(loading)return <main className="loading">TRADER LOG<br/><small>LOADING...</small></main>;
 return user?<Dashboard user={user}/>:<LoginForm allowed={ALLOWED}/>;
}