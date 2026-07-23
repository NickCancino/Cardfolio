import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { Button, CardImage, ConditionSelector, EmptyState, Eyebrow, Screen, Surface } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cardById } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { Card, Condition } from '@/types';
import { money } from '@/utils/calculations';
import { getCard, TcgApiError } from '@/services/tcgApi';
export default function Details(){
 const{id}=useLocalSearchParams<{id:string}>();const{colors}=useTheme();const{settings,addCollection,addWishlist,registerCard}=useAppStore();const[condition,setCondition]=useState<Condition>(settings.defaultCondition);
 const[card,setCard]=useState<Card|undefined>(()=>cardById(id));const[loading,setLoading]=useState(!card);const[error,setError]=useState<string>();
 useEffect(()=>{if(card||!id.startsWith('api-'))return;getCard(id).then(found=>{registerCard(found);setCard(found)}).catch(caught=>setError(caught instanceof TcgApiError?caught.message:'Card details are unavailable.')).finally(()=>setLoading(false));},[card,id,registerCard]);
 if(loading)return <Screen style={{paddingTop:100}}><ActivityIndicator color={palette.gold} size="large"/><Text style={{color:colors.muted,textAlign:'center'}}>Loading live card details…</Text></Screen>;
 if(!card)return <Screen><EmptyState title="Card unavailable" body={error||'This card could not be found.'}/><Button variant="secondary" label="Back to search" onPress={()=>router.replace('/search')}/></Screen>;
 const collect=()=>{addCollection({cardId:card.id,condition,purchasePrice:card.price.market,purchaseDate:new Date().toISOString().slice(0,10),quantity:1,status:'Owned'});Alert.alert('Added','Card added to your collection.');};
 return <Screen style={{paddingTop:20}}><View style={{alignItems:'center',gap:18}}><CardImage card={card} size="large"/><View style={{alignItems:'center',gap:5}}><Eyebrow>{card.set.name.toUpperCase()}</Eyebrow><Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>{card.name}</Text><Text style={{color:colors.muted}}>{card.number} · {card.rarity}</Text></View></View>
 <Surface style={s.market}><View><Text style={{color:colors.muted,fontSize:12}}>ESTIMATED MARKET</Text><Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>{money(card.price.market,card.price.currency)}</Text><Text style={{color:colors.muted,fontSize:11,marginTop:4}}>{card.price.source || 'Market estimate'}</Text></View><View style={s.change}><Ionicons name={card.price.change7d>=0?'trending-up':'trending-down'} size={18} color={card.price.change7d>=0?palette.green:palette.red}/><Text style={{color:card.price.change7d>=0?palette.green:palette.red,fontWeight:'700'}}>{card.price.change7d>0?'+':''}{card.price.change7d}% 7d</Text></View></Surface>
 <View style={{gap:10}}><Text style={{color:colors.text,fontSize:17,fontWeight:'700'}}>Condition</Text><ConditionSelector value={condition} onChange={setCondition}/><Text style={{color:colors.muted,fontSize:12}}>Condition is selected manually. Cardfolio does not grade cards.</Text></View>
 <View style={{gap:10}}><Button label="Add to collection" icon="add" onPress={collect}/><View style={{flexDirection:'row',gap:10}}><View style={{flex:1}}><Button variant="secondary" label="Wishlist" icon="heart-outline" onPress={()=>{addWishlist(card.id,card.price.market*.9);Alert.alert('Saved','Added to wishlist.')}}/></View><View style={{flex:1}}><Button variant="secondary" label="Check deal" icon="pricetag-outline" onPress={()=>router.push({pathname:'/deal',params:{cardId:card.id}})}/></View></View></View>
 </Screen>;
}
const s=StyleSheet.create({market:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},change:{flexDirection:'row',gap:5,alignItems:'center',backgroundColor:'#3F806615',padding:10,borderRadius:12}});
