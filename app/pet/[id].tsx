import {Alert,Text,View} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Screen,Card,Btn,Section,Empty,RecordRow,Avatar} from '../../src/ui';
import {useStore} from '../../src/store';
import {age,kindMeta} from '../../src/utils';
import {Kind} from '../../src/types';
import {C} from '../../src/theme';
export default function PetProfile(){
 const {id}=useLocalSearchParams<{id:string}>();const {pets,records,removePet,toggleRecord}=useStore();const r=useRouter();
 const p=pets.find(x=>x.id===id);
 if(!p)return <Screen back><Empty icon="alert-circle-outline" title="Animal não encontrado"/></Screen>;
 const del=()=>Alert.alert(`Excluir ${p.name}?`,'Todos os registros deste animal também serão removidos.',[{text:'Cancelar',style:'cancel'},{text:'Excluir',style:'destructive',onPress:()=>{removePet(p.id);r.back();}}]);
 const open=(kind:Kind,rid?:string)=>r.push({pathname:'/record/form',params:{petId:p.id,kind,id:rid}});
 return <Screen back>
  <Card style={{alignItems:'center',gap:8}}><Avatar uri={p.photo} species={p.species} size={96}/>
   <Text style={{fontSize:24,fontWeight:'800',color:C.navy}}>{p.name}</Text>
   <Text style={{color:C.sub,textAlign:'center'}}>{[p.species,p.breed,age(p.birth),p.weight&&`${p.weight} kg`,p.sex].filter(Boolean).join(' · ')}</Text>
   {!!p.notes&&<Text style={{color:C.navy,textAlign:'center'}}>{p.notes}</Text>}</Card>
  <View style={{flexDirection:'row',gap:12}}>
   <View style={{flex:1}}><Btn kind="soft" icon="create-outline" label="Editar" onPress={()=>r.push({pathname:'/pet/form',params:{id:p.id}})}/></View>
   <View style={{flex:1}}><Btn kind="danger" icon="trash-outline" label="Excluir" onPress={del}/></View></View>
  {(Object.keys(kindMeta) as Kind[]).map(k=>{
   const items=records.filter(x=>x.petId===p.id&&x.kind===k);
   return <View key={k} style={{gap:10}}><Section title={kindMeta[k].label} action={kindMeta[k].add} onAction={()=>open(k)}/>
    {items.length?items.map(x=><RecordRow key={x.id} r={x} onPress={()=>open(k,x.id)} onToggle={()=>toggleRecord(x.id)}/>)
     :<Text style={{color:C.sub}}>Nada registrado ainda.</Text>}</View>;})}
 </Screen>;
}
