import {useState} from 'react';
import {Alert} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Screen,Field,Btn} from '../../src/ui';
import {useStore} from '../../src/store';
import {maskDate,toBR,toISO,uid,kindMeta} from '../../src/utils';
import {CareRecord,Kind} from '../../src/types';
type F={k:keyof CareRecord;l:string;d?:boolean;req?:boolean};
const FIELDS:Record<Kind,F[]>={
 vaccine:[{k:'title',l:'Nome da vacina',req:true},{k:'date',l:'Data de aplicação',d:true,req:true},{k:'nextDate',l:'Próxima dose (opcional)',d:true},{k:'detail',l:'Observações'}],
 medication:[{k:'title',l:'Medicamento',req:true},{k:'detail',l:'Dosagem',req:true},{k:'time',l:'Horários (ex.: 08:00, 20:00)',req:true},{k:'date',l:'Data de início',d:true,req:true},{k:'nextDate',l:'Data de término (opcional)',d:true}],
 feeding:[{k:'title',l:'Tipo de alimento',req:true},{k:'detail',l:'Quantidade',req:true},{k:'extra',l:'Frequência (ex.: 2x ao dia)'},{k:'time',l:'Horários (ex.: 07:00, 19:00)',req:true}],
 appointment:[{k:'title',l:'Motivo da consulta',req:true},{k:'date',l:'Data',d:true,req:true},{k:'time',l:'Horário (ex.: 14:30)'},{k:'detail',l:'Veterinário ou local'}]};
export default function RecordForm(){
 const {petId,kind,id}=useLocalSearchParams<{petId:string;kind:Kind;id?:string}>();
 const {records,saveRecord,removeRecord}=useStore();const r=useRouter();
 const ed=records.find(x=>x.id===id);const fields=FIELDS[kind];
 const [v,setV]=useState<Record<string,string>>(()=>Object.fromEntries(fields.map(f=>{const x=ed?.[f.k] as string|undefined;return [f.k,f.d?toBR(x):x??''];})));
 const [e,setE]=useState<Record<string,string>>({});
 const save=()=>{
  const er:Record<string,string>={};const out:Record<string,string|undefined>={};
  fields.forEach(f=>{const x=(v[f.k]??'').trim();
   if(f.req&&!x)er[f.k]='Campo obrigatório.';
   else if(f.d&&x){const iso=toISO(x);if(!iso)er[f.k]='Use uma data válida, como 25/03/2026.';else out[f.k]=iso;}
   else out[f.k]=x||undefined;});
  if(out.date&&out.nextDate&&out.nextDate<out.date)er.nextDate='Precisa ser depois da primeira data.';
  setE(er);
  if(Object.keys(er).length)return Alert.alert('Revise o formulário','Corrija os campos destacados.');
  saveRecord({...ed,...out,id:ed?.id??uid(),petId,kind} as CareRecord);
  Alert.alert('Salvo',ed?'Registro atualizado.':'Registro adicionado.',[{text:'OK',onPress:()=>r.back()}]);};
 const del=()=>Alert.alert('Excluir registro?','Essa ação não pode ser desfeita.',[{text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:()=>{removeRecord(ed!.id);r.back();}}]);
 return <Screen back title={ed?'Editar registro':kindMeta[kind].add}>
  {fields.map(f=><Field key={f.k} label={f.l} value={v[f.k]} error={e[f.k]} keyboardType={f.d?'number-pad':'default'} placeholder={f.d?'DD/MM/AAAA':undefined}
   onChangeText={t=>setV(x=>({...x,[f.k]:f.d?maskDate(t):t}))}/>)}
  <Btn label="Salvar" onPress={save}/>
  {ed&&<Btn kind="danger" icon="trash-outline" label="Excluir registro" onPress={del}/>}
 </Screen>;
}
