import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
import { palette, radius, spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { Card, Condition } from '@/types';
import { money } from '@/utils/calculations';

export function Screen({children,scroll=true,style}:{children:React.ReactNode;scroll?:boolean;style?:StyleProp<ViewStyle>}){
  const {colors}=useTheme(); const body=<View style={[s.screen,{backgroundColor:colors.background},style]}>{children}</View>;
  return scroll?<ScrollView style={{backgroundColor:colors.background}} contentContainerStyle={{flexGrow:1}} showsVerticalScrollIndicator={false}>{body}</ScrollView>:body;
}
export function Eyebrow({children}:{children:React.ReactNode}){return <Text style={s.eyebrow}>{children}</Text>}
export function Heading({children,sub}:{children:React.ReactNode;sub?:string}){const{colors}=useTheme();return <View style={{gap:4}}><Text style={[s.heading,{color:colors.text}]}>{children}</Text>{sub&&<Text style={[s.sub,{color:colors.muted}]}>{sub}</Text>}</View>}
export function SectionTitle({children,action,onPress}:{children:React.ReactNode;action?:string;onPress?:()=>void}){const{colors}=useTheme();return <View style={s.sectionRow}><Text style={[s.sectionTitle,{color:colors.text}]}>{children}</Text>{action&&<Pressable onPress={onPress}><Text style={s.link}>{action}</Text></Pressable>}</View>}
export function Surface({children,style}:{children:React.ReactNode;style?:StyleProp<ViewStyle>}){const{colors}=useTheme();return <View style={[s.surface,{backgroundColor:colors.surface,borderColor:colors.border},style]}>{children}</View>}
export function Button({label,onPress,variant='primary',icon,disabled}:{label:string;onPress?:()=>void;variant?:'primary'|'secondary'|'danger';icon?:keyof typeof Ionicons.glyphMap;disabled?:boolean}){
 const{colors}=useTheme(); const bg=variant==='primary'?palette.ink:variant==='danger'?'#5F3034':colors.raised;
 return <Pressable disabled={disabled} onPress={onPress} style={({pressed})=>[s.button,{backgroundColor:bg,opacity:disabled ? 0.45 : pressed ? 0.75 : 1}]}>{icon&&<Ionicons name={icon} size={18} color={variant==='secondary'?colors.text:'#fff'}/>}<Text style={{color:variant==='secondary'?colors.text:'#fff',fontWeight:'700'}}>{label}</Text></Pressable>;
}
export function SearchBar({value,onChange,placeholder='Search cards'}:{value:string;onChange:(x:string)=>void;placeholder?:string}){const{colors}=useTheme();return <View style={[s.search,{backgroundColor:colors.surface,borderColor:colors.border}]}><Ionicons name="search" size={19} color={colors.muted}/><TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={colors.muted} style={{flex:1,color:colors.text,fontSize:16}}/><Pressable onPress={()=>onChange('')}>{value&&<Ionicons name="close-circle" size={18} color={colors.muted}/>}</Pressable></View>}
export function CardImage({card,size='medium'}:{card:Card;size?:'small'|'medium'|'large'}){const dims=size==='small'?{width:58,height:81}:size==='large'?{width:230,height:321}:{width:82,height:115};return <View style={[s.cardImage,dims,{backgroundColor:card.accent}]}><Image source={{uri:card.image}} style={{width:'100%',height:'100%'}} resizeMode="cover"/></View>}
export function CardRow({card,onPress,right}:{card:Card;onPress?:()=>void;right?:React.ReactNode}){const{colors}=useTheme();return <Pressable onPress={onPress}><Surface style={s.cardRow}><CardImage card={card} size="small"/><View style={{flex:1,gap:4}}><Text style={[s.cardName,{color:colors.text}]}>{card.name}</Text><Text style={{color:colors.muted,fontSize:12}}>{card.set.name} · {card.number}</Text><Text style={{color:colors.muted,fontSize:12}}>{card.rarity}</Text></View>{right??<Text style={[s.price,{color:colors.text}]}>{money(card.price.market,card.price.currency)}</Text>}</Surface></Pressable>}
export function StatCard({label,value,trend}:{label:string;value:string;trend?:string}){const{colors}=useTheme();return <Surface style={{flex:1,minWidth:'45%',gap:8}}><Text style={{color:colors.muted,fontSize:12,fontWeight:'600'}}>{label.toUpperCase()}</Text><Text style={[s.stat,{color:colors.text}]}>{value}</Text>{trend&&<Text style={{color:trend.startsWith('+')?palette.green:palette.red,fontSize:12}}>{trend}</Text>}</Surface>}
export const conditions:Condition[]=['Near Mint','Lightly Played','Moderately Played','Heavily Played','Damaged'];
export function ConditionSelector({value,onChange}:{value:Condition;onChange:(x:Condition)=>void}){const{colors}=useTheme();return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{conditions.map(c=><Pressable key={c} onPress={()=>onChange(c)} style={[s.chip,{backgroundColor:c===value?palette.ink:colors.surface,borderColor:colors.border}]}><Text style={{color:c===value?'white':colors.text,fontSize:12,fontWeight:'600'}}>{c}</Text></Pressable>)}</ScrollView>}
export function Field({label,value,onChange,placeholder,keyboardType='default'}:{label:string;value:string;onChange:(v:string)=>void;placeholder?:string;keyboardType?:'default'|'decimal-pad'|'number-pad'}){const{colors}=useTheme();return <View style={{gap:7}}><Text style={{color:colors.muted,fontWeight:'600',fontSize:12}}>{label.toUpperCase()}</Text><TextInput value={value} onChangeText={onChange} placeholder={placeholder} keyboardType={keyboardType} placeholderTextColor={colors.muted} style={[s.field,{color:colors.text,backgroundColor:colors.surface,borderColor:colors.border}]}/></View>}
export function EmptyState({title,body,icon='albums-outline'}:{title:string;body:string;icon?:keyof typeof Ionicons.glyphMap}){const{colors}=useTheme();return <View style={{alignItems:'center',gap:10,padding:32}}><Ionicons name={icon} size={38} color={colors.muted}/><Text style={{color:colors.text,fontSize:18,fontWeight:'700'}}>{title}</Text><Text style={{color:colors.muted,textAlign:'center',lineHeight:20}}>{body}</Text></View>}
const s: any=StyleSheet.create({
 screen:{flex:1,paddingHorizontal:18,paddingTop:60,paddingBottom:110,gap:24},eyebrow:{color:palette.gold,fontSize:11,fontWeight:'800',letterSpacing:1.8},
 heading:{fontSize:30,fontWeight:'800',letterSpacing:-.8},sub:{fontSize:14,lineHeight:20},sectionRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
 sectionTitle:{fontSize:18,fontWeight:'700'},link:{color:palette.blue,fontWeight:'700'},surface:{borderWidth:1,borderRadius:radius.md,padding:14},
 button:{minHeight:48,borderRadius:radius.md,alignItems:'center',justifyContent:'center',flexDirection:'row',gap:8,paddingHorizontal:18},
 search:{height:48,borderRadius:radius.md,borderWidth:1,flexDirection:'row',alignItems:'center',paddingHorizontal:14,gap:10},
 cardImage:{borderRadius:8,overflow:'hidden'},cardRow:{flexDirection:'row',alignItems:'center',gap:12,padding:10},cardName:{fontSize:15,fontWeight:'700'},price:{fontSize:15,fontWeight:'800'},
 stat:{fontSize:22,fontWeight:'800',letterSpacing:-.5},chip:{paddingHorizontal:13,paddingVertical:9,borderRadius:radius.pill,borderWidth:1},
 field:{height:50,borderWidth:1,borderRadius:radius.md,paddingHorizontal:14,fontSize:16},
});
