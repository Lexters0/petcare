import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {StoreProvider} from '../src/store';
export default function Root(){
 return <StoreProvider><StatusBar style="dark"/><Stack screenOptions={{headerShown:false,animation:'slide_from_right'}}/></StoreProvider>;
}
