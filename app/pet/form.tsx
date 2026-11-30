import {useState} from 'react';
import {Alert,View,Pressable,Text} from 'react-native';
import {useLocalSearchParams,useRouter} from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {Screen,Field,Chips,Btn,Avatar} from '../../src/ui';
import {useStore} from '../../src/store';
import {maskDate,toBR,toISO,today,uid} from '../../src/utils';
import {C} from '../../src/theme';
export default function PetForm(){
 const {id}=useLocalSearchParams<{id?:string}>();const {pets,savePet}=useStore();const r=useRouter();
 const ed=pets.find(p=>p.id===id);
 const [f,setF]=useState({name:ed?.name??'',species:ed?.species??'Cachorro',breed:ed?.breed??'',birth:toBR(ed?.birth),weight:ed?.weight??'',sex:ed?.sex??'',notes:ed?.notes??'',photo:ed?.photo});
 const [e,setE]=useState<Record<string,string>>({});
 const set=(k:string)=>(v:string)=>setF(x=>({...x,[k]:v}));
 const pick=async()=>{
  const res=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],allowsEditing:true,aspect:[1,1],quality:0.6});
  if(!res.canceled)setF(x=>({...x,photo:res.assets[0].uri}));};
 const save=()=>{
  const er:Record<string,string>={};const b=f.birth?toISO(f.birth):'';const w=f.weight.replace(',','.');
  if(!f.name.trim())er.name='Informe o nome do animal.';
  if(f.birth&&!b)er.birth='Use uma data válida, como 25/03/2022.';else if(b&&b>today())er.birth='A data não pode ser futura.';
  if(w&&!(parseFloat(w)>0))er.weight='Informe o peso em kg, como 4,5.';
  setE(er);
  if(Object.keys(er).length)return Alert.alert('Revise o formulário','Corrija os campos destacados.');
  savePet({id:ed?.id??uid(),name:f.name.trim(),species:f.species,breed:f.breed.trim(),birth:b||undefined,weight:w,sex:f.sex,notes:f.notes.trim(),photo:f.photo});
  Alert.alert('Pronto',ed?'Cadastro atualizado.':'Animal cadastrado.',[{text:'OK',onPress:()=>r.back()}]);};
 return <Screen back title={ed?'Editar animal':'Novo animal'}>
  <Pressable onPress={pick} style={{alignItems:'center',gap:8}}><Avatar uri={f.photo} species={f.species} size={104}/><Text style={{color:C.mintDark,fontWeight:'700'}}>{f.photo?'Trocar foto':'Escolher foto'}</Text></Pressable>
  <Field label="Nome" value={f.name} onChangeText={set('name')} error={e.name} placeholder="Ex.: Thor"/>
  <View style={{gap:6}}><Text style={{fontWeight:'600',color:C.navy,fontSize:13}}>Espécie</Text><Chips options={['Cachorro','Gato','Ave','Outro']} value={f.species} onChange={set('species')}/></View>
  <Field label="Raça" value={f.breed} onChangeText={set('breed')} placeholder="Ex.: Golden retriever"/>
  <Field label="Data de nascimento" value={f.birth} onChangeText={v=>set('birth')(maskDate(v))} keyboardType="number-pad" placeholder="DD/MM/AAAA" error={e.birth}/>
  <Field label="Peso (kg)" value={f.weight} onChangeText={set('weight')} keyboardType="decimal-pad" placeholder="Ex.: 4,5" error={e.weight}/>
  <View style={{gap:6}}><Text style={{fontWeight:'600',color:C.navy,fontSize:13}}>Sexo</Text><Chips options={['Macho','Fêmea']} value={f.sex} onChange={set('sex')}/></View>
  <Field label="Observações" value={f.notes} onChangeText={set('notes')} multiline placeholder="Alergias, comportamento, cuidados especiais..."/>
  <Btn label="Salvar animal" onPress={save}/>
 </Screen>;
}
