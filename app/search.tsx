import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { CardRow, EmptyState, Screen, SearchBar } from '@/components/ui';
import { palette } from '@/constants/theme';
import { useCardSearch } from '@/hooks/useCardSearch';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
export default function Search(){
 const[q,setQ]=useState('');const{results,loading,error,source}=useCardSearch(q);const{colors}=useTheme();const{registerCard}=useAppStore();
 const open=(card:typeof results[number])=>{registerCard(card);router.push(`/card/${card.id}`)};
 return <Screen style={{paddingTop:18}}><SearchBar value={q} onChange={setQ} placeholder="Name, set, or collector number"/>
 {loading&&<View style={s.status}><ActivityIndicator color={palette.gold}/><Text style={{color:colors.muted}}>Searching live catalog…</Text></View>}
 {!loading&&q.trim().length>=2&&<View style={s.status}><View style={[s.dot,{backgroundColor:source==='live'?palette.green:palette.gold}]}/><Text style={{color:colors.muted}}>{source==='live'?'Live RapidAPI results':'Offline sample results'}</Text></View>}
 {error&&<View style={s.error}><Text style={{color:palette.red,fontWeight:'700'}}>Live search unavailable</Text><Text style={{color:colors.muted,fontSize:12,lineHeight:18}}>{error} Showing matching sample cards.</Text></View>}
 {results.length?results.map(c=><CardRow key={c.id} card={c} onPress={()=>open(c)}/>):!loading&&<EmptyState title="No matches" body="Try a card name, set, or collector number."/ >}</Screen>;
}
const s=StyleSheet.create({status:{flexDirection:'row',alignItems:'center',gap:8},dot:{width:8,height:8,borderRadius:4},error:{padding:12,borderRadius:12,backgroundColor:'#A9565712',gap:3}});
