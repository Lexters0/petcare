import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {C} from '../../src/theme';
const T=[['index','Início','home'],['animals','Animais','paw'],['agenda','Agenda','calendar'],['profile','Perfil','person']] as const;
export default function TabsLayout(){
 return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:C.mint,tabBarInactiveTintColor:'#9AA9B8',
  tabBarStyle:{height:68,paddingTop:6,borderTopWidth:0,backgroundColor:'#fff',elevation:12,shadowColor:C.navy,shadowOpacity:0.08,shadowRadius:12},
  tabBarLabelStyle:{fontWeight:'600',fontSize:11}}}>
  {T.map(([n,t,i])=><Tabs.Screen key={n} name={n} options={{title:t,tabBarIcon:({color,focused,size})=><Ionicons name={(focused?i:`${i}-outline`) as any} size={size} color={color}/>}}/>)}
 </Tabs>;
}
