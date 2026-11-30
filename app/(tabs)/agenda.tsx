import React from 'react';
import {Text} from 'react-native';
import {useRouter} from 'expo-router';
import {Screen,Section,Empty,RecordRow} from '../../src/ui';
import {useStore} from '../../src/store';
import {dueOf,isDaily,today} from '../../src/utils';
import {CareRecord} from '../../src/types';
import {C} from '../../src/theme';
export default function Agenda(){
 const {pets,records,toggleRecord}=useStore();const r=useRouter();const t=today();
 const dated=records.filter(x=>dueOf(x)).sort((a,b)=>dueOf(a)!.localeCompare(dueOf(b)!));
 const routine=records.filter(isDaily).sort((a,b)=>(a.time??'').localeCompare(b.time??''));
 const groups:[string,CareRecord[]][]=[
  ['Atrasados',dated.filter(x=>!x.done&&dueOf(x)!<t)],
  ['Hoje',[...dated.filter(x=>dueOf(x)===t),...routine]],
  ['Próximos',dated.filter(x=>dueOf(x)!>t)]];
 const shown=groups.filter(g=>g[1].length);
 return <Screen title="Agenda" sub="Vacinas, consultas, remédios e alimentação.">
  {shown.length===0?<Empty icon="calendar-outline" title="Agenda vazia" text="Registre vacinas, consultas, remédios ou refeições no perfil de um animal." action="Ver animais" onAction={()=>r.push('/animals')}/>
  :shown.map(([title,items])=><React.Fragment key={title}><Section title={title}/>
   {items.map(x=><RecordRow key={x.id} r={x} owner={pets.find(p=>p.id===x.petId)?.name} onToggle={()=>toggleRecord(x.id)}
    onPress={()=>r.push({pathname:'/record/form',params:{petId:x.petId,kind:x.kind,id:x.id}})}/>)}</React.Fragment>)}
 </Screen>;
}
