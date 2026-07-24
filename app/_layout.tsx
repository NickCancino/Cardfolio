import { Ionicons } from '@expo/vector-icons';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { ToastProvider } from '@/components/feedback';
import { palette } from '@/constants/theme';
import { AppStoreProvider } from '@/store/AppStore';
import { useAppStore } from '@/store/AppStore';
import { useTheme } from '@/hooks/useTheme';

function CloseButton(){
  const{colors}=useTheme();
  return <Pressable accessibilityLabel="Close" onPress={()=>router.canGoBack()?router.back():router.replace('/(tabs)')} style={({pressed})=>[styles.close,{backgroundColor:colors.raised,opacity:pressed?.7:1}]}><Ionicons name="close" size={21} color={colors.text}/></Pressable>;
}
function Navigation(){
  const {colors,isDark}=useTheme();
  return <><StatusBar style={isDark?'light':'dark'}/><Stack screenOptions={{headerStyle:{backgroundColor:colors.background},headerTintColor:colors.text,headerShadowVisible:false,contentStyle:{backgroundColor:colors.background},headerRight:()=> <CloseButton/>}}>
    <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
    <Stack.Screen name="search" options={{title:'Search cards',presentation:'modal',headerLeft:()=>null}}/>
    <Stack.Screen name="card/[id]" options={{title:'Card details'}}/>
    <Stack.Screen name="deal" options={{title:'Check a deal'}}/>
    <Stack.Screen name="trade" options={{title:'Trade calculator'}}/>
  </Stack></>;
}
function LaunchGate(){
  const{hydrated}=useAppStore();const{colors}=useTheme();const[minimumMet,setMinimumMet]=useState(false);const[visible,setVisible]=useState(true);const opacity=useRef(new Animated.Value(1)).current;
  useEffect(()=>{const timer=setTimeout(()=>setMinimumMet(true),300);return()=>clearTimeout(timer)},[]);
  useEffect(()=>{if(!hydrated||!minimumMet)return;Animated.timing(opacity,{toValue:0,duration:140,useNativeDriver:true}).start(()=>setVisible(false))},[hydrated,minimumMet,opacity]);
  return <View style={{flex:1}}><Navigation/>{visible&&<Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill,styles.launch,{backgroundColor:colors.background,opacity}]}><View style={styles.mark}><Ionicons name="albums" size={28} color={palette.ink}/></View><Text style={{color:colors.text,fontWeight:'900',fontSize:22,letterSpacing:-.5}}>Cardfolio</Text></Animated.View>}</View>;
}
export default function RootLayout(){return <AppStoreProvider><ToastProvider><LaunchGate/></ToastProvider></AppStoreProvider>}
const styles=StyleSheet.create({close:{width:36,height:36,borderRadius:18,alignItems:'center',justifyContent:'center'},launch:{alignItems:'center',justifyContent:'center',gap:12,zIndex:2000},mark:{width:54,height:54,borderRadius:18,backgroundColor:palette.gold,alignItems:'center',justifyContent:'center'}});
