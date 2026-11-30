import {View,Text,Pressable} from 'react-native';
import {useRouter} from 'expo-router';
import {Screen,Card,Btn,Empty,Avatar} from '../../src/ui';
import {useStore} from '../../src/store';
import {age} from '../../src/utils';
import {C} from '../../src/theme';
export default function Animals(){
 const {pets}=useStore();const r=useRouter();
 return <Screen title="Meus animais" sub={pets.length?`${pets.length} cadastrado${pets.length>1?'s':''}`:undefined}>
  {pets.length===0?<Empty icon="paw-outline" title="Nenhum animal ainda" text="Adicione nome, foto e dados básicos para começar." action="Adicionar animal" onAction={()=>r.push('/pet/form')}/>:<>
   <Btn icon="add" label="Adicionar animal" onPress={()=>r.push('/pet/form')}/>
   {pets.map(p=><Pressable key={p.id} onPress={()=>r.push(`/pet/${p.id}` as any)}>
    <Card style={{flexDirection:'row',alignItems:'center',gap:14}}>
     <Avatar uri={p.photo} species={p.species} size={64}/>
     <View style={{flex:1,gap:2}}><Text style={{fontSize:17,fontWeight:'700',color:C.navy}}>{p.name}</Text>
      <Text style={{color:C.sub}}>{[p.species,p.breed,age(p.birth)].filter(Boolean).join(' · ')}</Text></View>
    </Card></Pressable>)}</>}
 </Screen>;
}
