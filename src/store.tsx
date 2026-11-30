import React,{createContext,useContext,useEffect,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CareRecord,Pet} from './types';
import {today} from './utils';
import {syncReminders} from './notifications';
const KEY='petcare:v1';
type State={pets:Pet[];records:CareRecord[];userName:string};
const empty:State={pets:[],records:[],userName:''};
const up=<T extends {id:string}>(l:T[],i:T)=>l.some(x=>x.id===i.id)?l.map(x=>x.id===i.id?i:x):[...l,i];
const makeApi=(s:State,set:(f:(x:State)=>State)=>void)=>({...s,
 savePet:(p:Pet)=>set(x=>({...x,pets:up(x.pets,p)})),
 removePet:(id:string)=>set(x=>({...x,pets:x.pets.filter(p=>p.id!==id),records:x.records.filter(r=>r.petId!==id)})),
 saveRecord:(r:CareRecord)=>set(x=>({...x,records:up(x.records,r)})),
 removeRecord:(id:string)=>set(x=>({...x,records:x.records.filter(r=>r.id!==id)})),
 toggleRecord:(id:string)=>set(x=>({...x,records:x.records.map(r=>{
  if(r.id!==id)return r;
  if(r.kind==='feeding'||r.kind==='medication'){const t=today(),d=r.doneDates??[];return {...r,doneDates:(d.includes(t)?d.filter(v=>v!==t):[...d,t]).slice(-60)};}
  return {...r,done:!r.done};})})),
 setUserName:(userName:string)=>set(x=>({...x,userName})),
 reset:()=>set(()=>empty)});
type Api=ReturnType<typeof makeApi>;
const Ctx=createContext<Api>(null as any);
export const useStore=()=>useContext(Ctx);
export function StoreProvider({children}:{children:React.ReactNode}){
 const [s,setS]=useState<State>(empty);const [ready,setReady]=useState(false);
 useEffect(()=>{AsyncStorage.getItem(KEY).then(v=>{if(v)setS({...empty,...JSON.parse(v)});}).catch(()=>{}).finally(()=>setReady(true));},[]);
 useEffect(()=>{if(ready)AsyncStorage.setItem(KEY,JSON.stringify(s)).catch(()=>{});},[s,ready]);
 useEffect(()=>{if(ready)syncReminders(s.pets,s.records);},[s.pets,s.records,ready]);
 return <Ctx.Provider value={makeApi(s,setS)}>{ready?children:null}</Ctx.Provider>;
}
