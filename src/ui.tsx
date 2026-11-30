import React from 'react';
import {View,Text,TextInput,TextInputProps,Pressable,ScrollView,Image,StyleSheet,ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {useRouter} from 'expo-router';
import {C,R,shadow} from './theme';
import {CareRecord} from './types';
import {dueOf,emoji,isDaily,isDone,kindMeta,status,summary} from './utils';
type Icon=keyof typeof Ionicons.glyphMap;
export const Screen=({children,title,sub,back}:{children:React.ReactNode;title?:string;sub?:string;back?:boolean})=>{
 const r=useRouter();
 return <SafeAreaView edges={['top']} style={{flex:1,backgroundColor:C.bg}}>
  <ScrollView contentContainerStyle={{padding:20,paddingBottom:120,gap:18}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
   {back&&<Pressable onPress={()=>r.back()} hitSlop={12} style={s.back}><Ionicons name="chevron-back" size={22} color={C.navy}/></Pressable>}
   {title&&<View style={{gap:4}}><Text style={s.h1}>{title}</Text>{sub&&<Text style={s.sub}>{sub}</Text>}</View>}
   {children}
  </ScrollView></SafeAreaView>;
};
export const Card=({children,style}:{children:React.ReactNode;style?:ViewStyle})=><View style={[s.card,style]}>{children}</View>;
export const Btn=({label,onPress,icon,kind='primary'}:{label:string;onPress:()=>void;icon?:Icon;kind?:'primary'|'soft'|'danger'})=>{
 const bg={primary:C.mint,soft:C.mintSoft,danger:'#FDECEA'}[kind],fg={primary:'#fff',soft:C.mintDark,danger:C.danger}[kind];
 return <Pressable onPress={onPress} style={({pressed})=>[s.btn,{backgroundColor:bg,transform:[{scale:pressed?0.97:1}]}]}>
  {icon&&<Ionicons name={icon} size={18} color={fg}/>}<Text style={{color:fg,fontWeight:'700',fontSize:15}}>{label}</Text></Pressable>;
};
export const Field=({label,error,...p}:TextInputProps&{label:string;error?:string})=>
 <View style={{gap:6}}><Text style={s.label}>{label}</Text>
  <TextInput placeholderTextColor="#A5B3C2" {...p} style={[s.input,p.multiline&&{minHeight:90,textAlignVertical:'top'},error?{borderColor:C.danger}:null]}/>
  {error&&<Text style={{color:C.danger,fontSize:12}}>{error}</Text>}</View>;
export const Chips=({options,value,onChange}:{options:string[];value?:string;onChange:(v:string)=>void})=>
 <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{options.map(o=>
  <Pressable key={o} onPress={()=>onChange(o)} style={[s.chip,value===o&&{backgroundColor:C.mint,borderColor:C.mint}]}>
   <Text style={{color:value===o?'#fff':C.navy,fontWeight:'600'}}>{o}</Text></Pressable>)}</View>;
export const Section=({title,action,onAction}:{title:string;action?:string;onAction?:()=>void})=>
 <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
  <Text style={s.h2}>{title}</Text>{action&&<Pressable onPress={onAction} hitSlop={8}><Text style={{color:C.mintDark,fontWeight:'700'}}>{action}</Text></Pressable>}</View>;
export const Empty=({icon,title,text,action,onAction}:{icon:Icon;title:string;text?:string;action?:string;onAction?:()=>void})=>
 <Card style={{alignItems:'center',gap:10,paddingVertical:32}}>
  <View style={s.ico}><Ionicons name={icon} size={26} color={C.mintDark}/></View>
  <Text style={s.h2}>{title}</Text>{text&&<Text style={[s.sub,{textAlign:'center'}]}>{text}</Text>}
  {action&&onAction&&<View style={{alignSelf:'stretch',marginTop:6}}><Btn label={action} onPress={onAction}/></View>}</Card>;
export const Avatar=({uri,species,size=56}:{uri?:string;species?:string;size?:number})=>uri
 ?<Image source={{uri}} style={{width:size,height:size,borderRadius:size/3}}/>
 :<View style={{width:size,height:size,borderRadius:size/3,backgroundColor:C.mintSoft,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:size/2}}>{emoji(species)}</Text></View>;
export const RecordRow=({r,onPress,onToggle,owner}:{r:CareRecord;onPress:()=>void;onToggle?:()=>void;owner?:string})=>{
 const st=status(r);
 return <Pressable onPress={onPress} style={({pressed})=>[s.row,{opacity:pressed?0.8:1}]}>
  <View style={s.ico}><Ionicons name={kindMeta[r.kind].icon} size={20} color={C.mintDark}/></View>
  <View style={{flex:1,gap:2}}><Text style={s.rt}>{r.title}</Text>
   <Text style={s.sub} numberOfLines={2}>{[owner,summary(r)].filter(Boolean).join(' · ')}</Text></View>
  {st&&<Text style={[s.badge,{color:st.color,backgroundColor:st.color+'22'}]}>{st.label}</Text>}
  {onToggle&&(!!dueOf(r)||isDaily(r))&&<Pressable onPress={onToggle} hitSlop={10}><Ionicons name={isDone(r)?'checkmark-circle':'ellipse-outline'} size={26} color={C.mint}/></Pressable>}
 </Pressable>;
};
const s=StyleSheet.create({
 h1:{fontSize:28,fontWeight:'800',color:C.navy,letterSpacing:-0.5},h2:{fontSize:18,fontWeight:'700',color:C.navy},
 sub:{fontSize:14,color:C.sub,lineHeight:20},label:{fontSize:13,fontWeight:'600',color:C.navy},
 back:{width:40,height:40,borderRadius:14,backgroundColor:'#fff',alignItems:'center',justifyContent:'center',...shadow},
 card:{backgroundColor:'#fff',borderRadius:R,padding:16,...shadow},
 btn:{flexDirection:'row',gap:8,alignItems:'center',justifyContent:'center',paddingVertical:15,paddingHorizontal:18,borderRadius:16},
 input:{backgroundColor:'#fff',borderWidth:1.5,borderColor:C.line,borderRadius:14,paddingHorizontal:14,paddingVertical:12,fontSize:15,color:C.navy},
 chip:{paddingHorizontal:14,paddingVertical:9,borderRadius:999,borderWidth:1.5,borderColor:C.line,backgroundColor:'#fff'},
 ico:{width:42,height:42,borderRadius:14,backgroundColor:C.mintSoft,alignItems:'center',justifyContent:'center'},
 row:{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:'#fff',borderRadius:18,padding:14,...shadow},
 rt:{fontSize:15,fontWeight:'700',color:C.navy},badge:{fontSize:12,fontWeight:'700',paddingHorizontal:10,paddingVertical:5,borderRadius:999,overflow:'hidden'}});
