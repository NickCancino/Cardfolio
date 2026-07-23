import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { ColorValue } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { palette } from '@/constants/theme';
export default function TabsLayout(){
 const{colors}=useTheme(); const icon=(name:keyof typeof Ionicons.glyphMap)=>(p:{color:ColorValue;size:number})=><Ionicons name={name} size={p.size} color={p.color}/>;
 return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:palette.gold,tabBarInactiveTintColor:colors.muted,tabBarStyle:{position:'absolute',height:78,paddingTop:8,paddingBottom:12,backgroundColor:colors.surface,borderTopColor:colors.border},tabBarLabelStyle:{fontSize:10,fontWeight:'700'}}}>
  <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:icon('home-outline')}}/>
  <Tabs.Screen name="scan" options={{title:'Scan',tabBarIcon:icon('scan-outline')}}/>
  <Tabs.Screen name="collection" options={{title:'Collection',tabBarIcon:icon('albums-outline')}}/>
  <Tabs.Screen name="wishlist" options={{title:'Wishlist',tabBarIcon:icon('heart-outline')}}/>
  <Tabs.Screen name="profile" options={{title:'Profile',tabBarIcon:icon('person-outline')}}/>
 </Tabs>;
}
