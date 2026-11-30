import {C} from './theme';
import {CareRecord,Kind} from './types';
const p2=(n:number)=>String(n).padStart(2,'0');
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;};
export const maskDate=(s:string)=>{const d=s.replace(/\D/g,'').slice(0,8);return d.length>4?`${d.slice(0,2)}/${d.slice(2,4)}/${d.slice(4)}`:d.length>2?`${d.slice(0,2)}/${d.slice(2)}`:d;};
export const toISO=(br:string)=>{const m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(br);if(!m)return null;const dt=new Date(+m[3],+m[2]-1,+m[1]);return dt.getMonth()===+m[2]-1&&dt.getDate()===+m[1]?`${m[3]}-${m[2]}-${m[1]}`:null;};
export const toBR=(iso?:string)=>iso?iso.split('-').reverse().join('/'):'';
export const daysUntil=(iso:string)=>Math.round((new Date(iso+'T00:00:00').getTime()-new Date(today()+'T00:00:00').getTime())/864e5);
export const age=(iso?:string)=>{if(!iso)return '';const b=new Date(iso+'T00:00:00'),n=new Date();let m=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth();if(n.getDate()<b.getDate())m--;if(m<1)return 'Recém-nascido';if(m<12)return `${m} ${m===1?'mês':'meses'}`;const y=Math.floor(m/12);return `${y} ${y===1?'ano':'anos'}`;};
export const emoji=(s?:string)=>({Cachorro:'🐶',Gato:'🐱',Ave:'🦜'} as Record<string,string>)[s??'']??'🐾';
export const kindMeta:Record<Kind,{label:string;icon:any;add:string}>={
 vaccine:{label:'Vacinas',icon:'medkit-outline',add:'Nova vacina'},
 medication:{label:'Medicamentos',icon:'medical-outline',add:'Novo medicamento'},
 feeding:{label:'Alimentação',icon:'restaurant-outline',add:'Nova refeição'},
 appointment:{label:'Consultas',icon:'calendar-outline',add:'Nova consulta'}};
export const dueOf=(r:CareRecord)=>r.kind==='vaccine'?r.nextDate:r.kind==='appointment'?r.date:undefined;
export const isDaily=(r:CareRecord)=>r.kind==='feeding'||(r.kind==='medication'&&!!r.date&&r.date<=today()&&(!r.nextDate||r.nextDate>=today()));
export const isDone=(r:CareRecord)=>isDaily(r)?!!r.doneDates?.includes(today()):!!r.done;
export const summary=(r:CareRecord)=>{
 if(r.kind==='vaccine')return [`Aplicada em ${toBR(r.date)}`,r.nextDate&&`próxima dose ${toBR(r.nextDate)}`].filter(Boolean).join(' · ');
 if(r.kind==='appointment')return [toBR(r.date),r.time,r.detail].filter(Boolean).join(' · ');
 return [r.detail,r.extra,r.time].filter(Boolean).join(' · ');};
export const status=(r:CareRecord)=>{
 if(isDaily(r))return isDone(r)?{label:'Feito hoje',color:C.mintDark}:{label:'Hoje',color:C.warn};
 const due=dueOf(r);
 if(r.kind==='vaccine'&&!due)return {label:'Em dia',color:C.mintDark};
 if(!due)return null;
 if(r.done)return {label:'Feito',color:C.mintDark};
 const d=daysUntil(due);
 return d<0?{label:'Atrasada',color:C.danger}:d===0?{label:'Hoje',color:C.warn}:{label:`Em ${d} ${d===1?'dia':'dias'}`,color:d<=7?C.warn:C.sub};};
