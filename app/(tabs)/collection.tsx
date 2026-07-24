import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useToast } from '@/components/feedback';
import { CardImage, EmptyState, Heading, Screen, SearchBar, SectionTitle, StatCard, Surface, SwipeToDelete } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cardById } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { conditionPrice, gainLoss, money } from '@/utils/calculations';
export default function Collection(){
 const{colors,isDark}=useTheme();const{showToast}=useToast();const{collection,removeCollection}=useAppStore();const[q,setQ]=useState('');const[sort,setSort]=useState<'value'|'name'|'gain'>('value');
 const estimated=(x:typeof collection[number])=>conditionPrice(cardById(x.cardId).price.market,x.condition);
 const items=useMemo(()=>collection.filter(x=>cardById(x.cardId).name.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==='name'?cardById(a.cardId).name.localeCompare(cardById(b.cardId).name):sort==='gain'?gainLoss(estimated(b),b.purchasePrice,b.quantity)-gainLoss(estimated(a),a.purchasePrice,a.quantity):estimated(b)-estimated(a)),[collection,q,sort]);
 const value=collection.filter(x=>x.status==='Owned').reduce((n,x)=>n+estimated(x)*x.quantity,0),spent=collection.reduce((n,x)=>n+x.purchasePrice*x.quantity,0);
 return <Screen><Heading sub={`${collection.length} saved cards across your portfolio`}>Collection</Heading><View style={s.stats}><StatCard label="Market value" value={money(value)}/><StatCard label="Gain / loss" value={money(value-spent)} trend={`${value>=spent?'+':''}${spent?((value-spent)/spent*100).toFixed(1):0}%`}/></View><SearchBar value={q} onChange={setQ}/><View style={s.sort}><Text style={{color:colors.muted}}>Sort by</Text>{(['value','gain','name'] as const).map(x=>{const selected=sort===x;return <Pressable key={x} onPress={()=>setSort(x)} style={({pressed})=>[s.pill,{backgroundColor:selected?(isDark?palette.gold:palette.ink):colors.surface,opacity:pressed?.7:1}]}><Text style={{color:selected?(isDark?palette.ink:'white'):colors.text,textTransform:'capitalize',fontWeight:'700'}}>{x}</Text></Pressable>})}</View>
 <SectionTitle action="Add card" onPress={()=>router.push('/search')}>Your cards</SectionTitle>{items.length?items.map(x=>{const c=cardById(x.cardId);const market=estimated(x);const gain=gainLoss(market,x.purchasePrice,x.quantity);return <SwipeToDelete key={x.id} onDelete={()=>{removeCollection(x.id);showToast(`${c.name} removed`,'info')}}><Pressable onPress={()=>router.push(`/card/${c.id}`)}><Surface style={s.row}><CardImage card={c} size="small"/><View style={{flex:1,gap:4}}><Text style={{color:colors.text,fontWeight:'800'}}>{c.name} {x.quantity>1?`×${x.quantity}`:''}</Text><Text style={{color:colors.muted,fontSize:12}}>{x.condition} · {x.status}</Text><Text style={{color:colors.muted,fontSize:12}}>Paid {money(x.purchasePrice)}</Text></View><View style={{alignItems:'flex-end',gap:5}}><Text style={{color:colors.text,fontWeight:'800'}}>{money(market*x.quantity)}</Text><Text style={{color:gain>=0?palette.green:palette.red,fontSize:12,fontWeight:'700'}}>{gain>=0?'+':''}{money(gain)}</Text><Ionicons name="chevron-back" color={colors.muted}/></View></Surface></Pressable></SwipeToDelete>}):<EmptyState title="No cards found" body="Add a card or adjust your search."/>}<Text style={{color:colors.muted,textAlign:'center',fontSize:11}}>Swipe left on a card to reveal delete.</Text></Screen>;
}
const s=StyleSheet.create({stats:{flexDirection:'row',gap:10},sort:{flexDirection:'row',alignItems:'center',gap:8},pill:{paddingHorizontal:12,paddingVertical:7,borderRadius:99},row:{flexDirection:'row',gap:12,alignItems:'center'}});
