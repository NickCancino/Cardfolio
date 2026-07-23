import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, CardRow, ConditionSelector, Field, Heading, Screen, Surface } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cardById, cards } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { Condition } from '@/types';
import { dealPercent, dealRating, money } from '@/utils/calculations';
export default function Deal(){
 const params=useLocalSearchParams<{cardId?:string}>();const{colors}=useTheme();const{settings}=useAppStore();const[id,setId]=useState(params.cardId||cards[10].id);const[condition,setCondition]=useState<Condition>(settings.defaultCondition);const[asking,setAsking]=useState('');
 const card=cardById(id);const amount=Number(asking)||0;const percent=dealPercent(amount,card.price.market);const rating=amount?dealRating(amount,card.price.market,settings.dealThresholds):'Enter a price';
 const ratingColor=rating==='Great Deal'||rating==='Good Deal'?palette.green:rating==='Overpriced'?palette.red:palette.gold;
 return <Screen style={{paddingTop:20}}><Heading sub="Compare a seller's price with the current mock market value.">Deal checker</Heading><Pressable onPress={()=>setId(cards[(cards.findIndex(c=>c.id===id)+1)%cards.length].id)}><CardRow card={card} right={<Text style={{color:palette.blue,fontWeight:'700'}}>Change</Text>}/></Pressable>
 <View style={{gap:10}}><Text style={{color:colors.text,fontWeight:'700'}}>Condition</Text><ConditionSelector value={condition} onChange={setCondition}/></View><Field label="Seller asking price" value={asking} onChange={v=>setAsking(v.replace(/[^0-9.]/g,''))} placeholder="0.00" keyboardType="decimal-pad"/>
 <Surface style={{gap:16}}><View style={{alignItems:'center',gap:6}}><Text style={{color:colors.muted}}>DEAL RATING</Text><View style={[s.badge,{backgroundColor:`${ratingColor}20`}]}><Text style={{color:ratingColor,fontSize:20,fontWeight:'800'}}>{rating}</Text></View></View><View style={s.metrics}><Metric label="Market" value={money(card.price.market)} color={colors.text}/><Metric label="Difference" value={amount?money(amount-card.price.market):'—'} color={amount<=card.price.market?palette.green:palette.red}/><Metric label="vs. market" value={amount?`${percent>0?'+':''}${percent.toFixed(1)}%`:'—'} color={percent<=0?palette.green:palette.red}/></View></Surface>
 <Surface><Text style={{color:colors.muted,fontSize:12}}>MAXIMUM TARGET PURCHASE PRICE</Text><Text style={{color:colors.text,fontSize:24,fontWeight:'800'}}>{money(card.price.market*.95)}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:5}}>5% below current market</Text></Surface><Button variant="secondary" label="View card details" onPress={()=>router.push(`/card/${card.id}`)}/></Screen>;
}
function Metric({label,value,color}:{label:string;value:string;color:string}){return <View style={{flex:1,alignItems:'center',gap:4}}><Text style={{color:'#888',fontSize:11}}>{label}</Text><Text style={{color,fontWeight:'800'}}>{value}</Text></View>}
const s=StyleSheet.create({badge:{borderRadius:999,paddingHorizontal:18,paddingVertical:9},metrics:{flexDirection:'row'}});
