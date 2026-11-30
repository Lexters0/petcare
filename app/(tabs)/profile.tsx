import {useState} from 'react';
import {Alert,Text} from 'react-native';
import {Screen,Card,Field,Btn} from '../../src/ui';
import {useStore} from '../../src/store';
import {C} from '../../src/theme';
import {testReminder} from '../../src/notifications';
export default function Profile(){
 const {userName,setUserName,pets,records,reset}=useStore();const [n,setN]=useState(userName);
 const wipe=()=>Alert.alert('Apagar todos os dados?','Animais e registros serão removidos deste aparelho.',[{text:'Cancelar',style:'cancel'},{text:'Apagar',style:'destructive',onPress:()=>{reset();setN('');}}]);
 const test=async()=>{const ok=await testReminder();Alert.alert(ok?'Lembrete agendado':'Notificações desativadas',ok?'Em 5 segundos chega uma notificação de teste. Pode sair do app para ver como ela aparece.':'Ative as notificações do app nas configurações do celular e tente de novo.');};
 return <Screen title="Perfil" sub="Seus dados ficam salvos só neste aparelho.">
  <Card style={{gap:14}}><Field label="Seu nome" value={n} onChangeText={setN} placeholder="Como devemos te chamar?"/>
   <Btn label="Salvar" onPress={()=>{setUserName(n.trim());Alert.alert('Salvo','Nome atualizado.');}}/></Card>
  <Card style={{gap:10}}><Text style={{color:C.navy,fontWeight:'700'}}>Lembretes</Text>
   <Text style={{color:C.sub}}>Vacinas, consultas, remédios e refeições avisam no horário cadastrado.</Text>
   <Btn kind="soft" icon="notifications-outline" label="Enviar lembrete de teste" onPress={test}/></Card>
  <Card><Text style={{color:C.navy,fontWeight:'700'}}>{pets.length} animais · {records.length} registros</Text></Card>
  <Btn kind="danger" icon="trash-outline" label="Apagar todos os dados" onPress={wipe}/>
  <Text style={{textAlign:'center',color:C.sub}}>PetCare 1.0</Text>
 </Screen>;
}
