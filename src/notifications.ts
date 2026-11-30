import * as Notifications from 'expo-notifications';
import {Platform} from 'react-native';
import {CareRecord,Pet} from './types';
import {today} from './utils';

const CH='lembretes';
const T=Notifications.SchedulableTriggerInputTypes;

Notifications.setNotificationHandler({
 handleNotification:async()=>({shouldShowAlert:true,shouldShowBanner:true,shouldShowList:true,shouldPlaySound:true,shouldSetBadge:false} as any)});

const p2=(n:number)=>String(n).padStart(2,'0');
const isoOf=(d:Date)=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const at=(iso:string,h:number,m:number)=>{const [y,mo,d]=iso.split('-').map(Number);return new Date(y,mo-1,d,h,m,0);};
const times=(s?:string)=>[...(s??'').matchAll(/(\d{1,2})\s*:\s*(\d{2})/g)].map(m=>[+m[1],+m[2]] as [number,number]).filter(([h,m])=>h<24&&m<60);

export async function ensurePermission(ask=true){
 if(Platform.OS==='web')return false;
 if(Platform.OS==='android')await Notifications.setNotificationChannelAsync(CH,{name:'Lembretes de cuidados',importance:Notifications.AndroidImportance.HIGH,vibrationPattern:[0,250,250,250],lightColor:'#2BB89A'});
 let {status}=await Notifications.getPermissionsAsync();
 if(status!=='granted'&&ask)status=(await Notifications.requestPermissionsAsync()).status;
 return status==='granted';
}

type Daily={title:string;body:string;h:number;m:number};
type Dated={title:string;body:string;when:Date};

async function run(pets:Pet[],records:CareRecord[]){
 if(Platform.OS==='web')return;
 const ok=await ensurePermission(records.length>0);
 await Notifications.cancelAllScheduledNotificationsAsync();
 if(!ok)return;
 const now=new Date(),t=today();
 const daily:Daily[]=[],dated:Dated[]=[];
 const push=(title:string,body:string,when:Date)=>{if(when.getTime()>now.getTime())dated.push({title,body,when});};
 for(const r of records){
  const pet=pets.find(p=>p.id===r.petId)?.name??'Pet';
  if(r.kind==='vaccine'&&r.nextDate&&!r.done){
   const d=at(r.nextDate,9,0),before=new Date(d);before.setDate(before.getDate()-1);
   push(`${pet}: vacina`,`${r.title} é amanhã.`,before);
   push(`${pet}: vacina`,`${r.title} é hoje.`,d);
  }
  if(r.kind==='appointment'&&r.date&&!r.done){
   const hm=times(r.time)[0],before=at(r.date,18,0);before.setDate(before.getDate()-1);
   push(`${pet}: consulta`,`${r.title} é amanhã${hm?` às ${p2(hm[0])}:${p2(hm[1])}`:''}.`,before);
   if(hm){const d=at(r.date,hm[0],hm[1]);d.setHours(d.getHours()-1);push(`${pet}: consulta`,`${r.title} começa em 1 hora.`,d);}
   else push(`${pet}: consulta`,`${r.title} é hoje.`,at(r.date,8,0));
  }
  if(r.kind==='feeding')for(const [h,m] of times(r.time))daily.push({title:`${pet}: hora de comer`,body:[r.title,r.detail].filter(Boolean).join(' · '),h,m});
  if(r.kind==='medication'){
   const body=[r.title,r.detail].filter(Boolean).join(' · ');
   if(!r.nextDate&&r.date&&r.date<=t){for(const [h,m] of times(r.time))daily.push({title:`${pet}: hora do remédio`,body,h,m});}
   else for(let i=0;i<14;i++){
    const day=new Date();day.setDate(day.getDate()+i);const iso=isoOf(day);
    if(r.date&&iso<r.date)continue;if(r.nextDate&&iso>r.nextDate)continue;
    for(const [h,m] of times(r.time))push(`${pet}: hora do remédio`,body,at(iso,h,m));}
  }
 }
 dated.sort((a,b)=>a.when.getTime()-b.when.getTime());
 // o iOS aceita no máximo 64 lembretes agendados
 const room=Math.max(0,60-daily.length);
 for(const x of daily.slice(0,60))await Notifications.scheduleNotificationAsync({content:{title:x.title,body:x.body,sound:true},trigger:{type:T.DAILY,hour:x.h,minute:x.m,channelId:CH} as any});
 for(const x of dated.slice(0,room))await Notifications.scheduleNotificationAsync({content:{title:x.title,body:x.body,sound:true},trigger:{type:T.DATE,date:x.when,channelId:CH} as any});
}

let chain:Promise<void>=Promise.resolve();
export const syncReminders=(pets:Pet[],records:CareRecord[])=>{chain=chain.then(()=>run(pets,records)).catch(()=>{});return chain;};

export async function testReminder(){
 if(!(await ensurePermission(true)))return false;
 await Notifications.scheduleNotificationAsync({content:{title:'PetCare 🐾',body:'Lembretes funcionando! É assim que os cuidados vão aparecer.',sound:true},trigger:{type:T.TIME_INTERVAL,seconds:5,channelId:CH} as any});
 return true;
}
