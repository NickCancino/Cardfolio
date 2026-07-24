import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, CardRow, ConditionSelector, Field, Heading, PercentageSlider, Screen, Surface } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cardById, cards } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { Condition } from '@/types';
import { conditionMultipliers, conditionPrice, dealPercent, dealRating, money } from '@/utils/calculations';
export default function Deal(){
 const params=useLocalSearchParams<{cardId?:string}>();const{colors}=useTheme();const{settings}=useAppStore();const[id,setId]=useState(params.cardId||cards[10].id);const[condition,setCondition]=useState<Condition>(settings.defaultCondition);const[adjustment,setAdjustment]=useState(Math.round((conditionMultipliers[settings.defaultCondition]-1)*100));const[asking,setAsking]=useState('');
 const card=cardById(id);const market=conditionPrice(card.price.market,condition,adjustment);const amount=Number(asking)||0;const percent=dealPercent(amount,market);const rating=amount?dealRating(amount,market,settings.dealThresholds):'Enter a price';
 const ratingColor=rating==='Great Deal'||rating==='Good Deal'?palette.green:rating==='Overpriced'?palette.red:palette.gold;
 return <Screen style={{paddingTop:20}}><Heading sub="Compare a seller's price with the condition-adjusted market estimate.">Deal checker</Heading><Pressable onPress={()=>setId(cards[(cards.findIndex(c=>c.id===id)+1)%cards.length].id)}><CardRow card={card} right={<Text style={{color:palette.blue,fontWeight:'700'}}>Change</Text>}/></Pressable>
 <View style={{gap:10}}><Text style={{color:colors.text,fontWeight:'700'}}>Condition</Text><ConditionSelector value={condition} onChange={next=>{setCondition(next);setAdjustment(Math.round((conditionMultipliers[next]-1)*100))}}/><PercentageSlider value={adjustment} onChange={setAdjustment}/></View><Field label="Seller asking price" value={asking} onChange={v=>setAsking(v.replace(/[^0-9.]/g,''))} placeholder="0.00" keyboardType="decimal-pad"/>
 <Surface style={{gap:16}}><View style={{alignItems:'center',gap:6}}><Text style={{color:colors.muted}}>DEAL RATING</Text><View style={[s.badge,{backgroundColor:`${ratingColor}20`}]}><Text style={{color:ratingColor,fontSize:20,fontWeight:'800'}}>{rating}</Text></View></View><View style={s.metrics}><Metric label="Adjusted market" value={money(market)} color={colors.text}/><Metric label="Difference" value={amount?money(amount-market):'—'} color={amount<=market?palette.green:palette.red}/><Metric label="vs. market" value={amount?`${percent>0?'+':''}${percent.toFixed(1)}%`:'—'} color={percent<=0?palette.green:palette.red}/></View></Surface>
 <Surface><Text style={{color:colors.muted,fontSize:12}}>MAXIMUM TARGET PURCHASE PRICE</Text><Text style={{color:colors.text,fontSize:24,fontWeight:'800'}}>{money(market*.95)}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:5}}>5% below the condition-adjusted estimate</Text></Surface><Button variant="secondary" label="View card details" onPress={()=>router.push(`/card/${card.id}`)}/></Screen>;
}
function Metric({label,value,color}:{label:string;value:string;color:string}){return <View style={{flex:1,alignItems:'center',gap:4}}><Text style={{color:'#888',fontSize:11}}>{label}</Text><Text style={{color,fontWeight:'800'}}>{value}</Text></View>}
const s=StyleSheet.create({badge:{borderRadius:999,paddingHorizontal:18,paddingVertical:9},metrics:{flexDirection:'row'}});
