import {View,Text,ScrollView,Pressable} from 'react-native';
import {useRouter} from 'expo-router';
import {Screen,Card,Btn,Section,Empty,RecordRow,Avatar} from '../../src/ui';
import {useStore} from '../../src/store';
import {dueOf,isDaily,isDone,today} from '../../src/utils';
import {C} from '../../src/theme';
export default function Home(){
 const {pets,records,userName,toggleRecord}=useStore();const r=useRouter();
 const h=new Date().getHours(),hi=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
 const pending=records.filter(x=>!x.done&&dueOf(x)).sort((a,b)=>dueOf(a)!.localeCompare(dueOf(b)!));
 const stats:[number,string][]=[[pets.length,'animais'],[pending.length,'pendentes'],[records.filter(isDaily).length,'rotinas ativas']];
 const t=today();
 const todayList=[...records.filter(x=>dueOf(x)&&dueOf(x)!<=t&&(dueOf(x)===t||!x.done)),...records.filter(isDaily)];
 const doneN=todayList.filter(isDone).length;
 const care=()=>pets.length===0?r.push('/pet/form'):pets.length===1?r.push(`/pet/${pets[0].id}` as any):r.push('/animals');
 return <Screen title={`${hi}${userName?`, ${userName}`:''}`} sub="Veja como estão os cuidados dos seus pets.">
  <View style={{flexDirection:'row',gap:12}}>{stats.map(([n,l],i)=>
   <Card key={l} style={{flex:1,gap:2,backgroundColor:i===0?C.mint:'#fff'}}>
    <Text style={{fontSize:28,fontWeight:'800',color:i===0?'#fff':C.navy}}>{n}</Text>
    <Text style={{fontSize:12,color:i===0?'#E6F6F1':C.sub}}>{l}</Text></Card>)}</View>
  <View style={{flexDirection:'row',gap:12}}>
   <View style={{flex:1}}><Btn kind="soft" icon="add-circle-outline" label="Novo animal" onPress={()=>r.push('/pet/form')}/></View>
   <View style={{flex:1}}><Btn kind="soft" icon="create-outline" label="Registrar cuidado" onPress={care}/></View></View>
  {pets.length===0?<Empty icon="paw-outline" title="Cadastre seu primeiro pet" text="Com o cadastro feito, você acompanha vacinas, remédios e rotina de alimentação." action="Cadastrar animal" onAction={()=>r.push('/pet/form')}/>:<>
   {todayList.length>0&&<Card style={{gap:10}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontSize:18,fontWeight:'700',color:C.navy}}>Hoje</Text><Text style={{color:C.sub,fontWeight:'600'}}>{doneN} de {todayList.length} cuidados feitos</Text></View>
    <View style={{height:8,borderRadius:4,backgroundColor:C.mintSoft}}><View style={{height:8,borderRadius:4,backgroundColor:C.mint,width:`${(doneN/todayList.length)*100}%`}}/></View></Card>}
   <Section title="Seus animais" action="Ver todos" onAction={()=>r.push('/animals')}/>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:14}}>{pets.map(p=>
    <Pressable key={p.id} onPress={()=>r.push(`/pet/${p.id}` as any)} style={{alignItems:'center',gap:6}}>
     <Avatar uri={p.photo} species={p.species} size={72}/><Text style={{fontWeight:'600',color:C.navy}}>{p.name}</Text></Pressable>)}</ScrollView>
   <Section title="Próximos cuidados" action="Agenda" onAction={()=>r.push('/agenda')}/>
   {pending.length===0?<Card><Text style={{color:C.sub}}>Nenhuma vacina ou consulta pendente. Tudo em dia!</Text></Card>
    :pending.slice(0,4).map(x=><RecordRow key={x.id} r={x} owner={pets.find(p=>p.id===x.petId)?.name} onToggle={()=>toggleRecord(x.id)}
      onPress={()=>r.push({pathname:'/record/form',params:{petId:x.petId,kind:x.kind,id:x.id}})}/>)}</>}
 </Screen>;
}
