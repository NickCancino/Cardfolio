import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useRef } from 'react';
import { Animated, Image, PanResponder, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, View, ViewStyle } from 'react-native';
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
export function SectionTitle({children,action,onPress}:{children:React.ReactNode;action?:string;onPress?:()=>void}){const{colors}=useTheme();return <View style={s.sectionRow}><Text style={[s.sectionTitle,{color:colors.text}]}>{children}</Text>{action&&<Pressable onPress={onPress} style={({pressed})=>({opacity:pressed?.55:1})}><Text style={s.link}>{action}</Text></Pressable>}</View>}
export function Surface({children,style}:{children:React.ReactNode;style?:StyleProp<ViewStyle>}){const{colors}=useTheme();return <View style={[s.surface,{backgroundColor:colors.surface,borderColor:colors.border},style]}>{children}</View>}
export function Button({label,onPress,variant='primary',icon,disabled}:{label:string;onPress?:()=>void;variant?:'primary'|'secondary'|'danger';icon?:keyof typeof Ionicons.glyphMap;disabled?:boolean}){
 const{colors,isDark}=useTheme(); const scale=useRef(new Animated.Value(1)).current;
 const bg=variant==='primary'?(isDark?'#D2A85E':palette.ink):variant==='danger'?'#7C3940':colors.raised;
 const foreground=variant==='primary'&&isDark?palette.ink:variant==='secondary'?colors.text:'#fff';
 return <Animated.View style={{transform:[{scale}]}}><Pressable disabled={disabled} onPress={onPress} android_ripple={{color:isDark?'#FFFFFF42':'#00000024'}}
  onPressIn={()=>Animated.spring(scale,{toValue:.97,useNativeDriver:true,speed:35,bounciness:3}).start()}
  onPressOut={()=>Animated.spring(scale,{toValue:1,useNativeDriver:true,speed:24,bounciness:7}).start()}
  style={({pressed})=>[s.button,{backgroundColor:bg,borderColor:variant==='secondary'?colors.border:bg,borderWidth:1,opacity:disabled ? 0.45 : pressed ? .9 : 1}]}>
  {icon&&<Ionicons name={icon} size={18} color={foreground}/>}<Text style={{color:foreground,fontWeight:'800'}}>{label}</Text>
 </Pressable></Animated.View>;
}
export function SearchBar({value,onChange,placeholder='Search cards'}:{value:string;onChange:(x:string)=>void;placeholder?:string}){const{colors}=useTheme();return <View style={[s.search,{backgroundColor:colors.surface,borderColor:colors.border}]}><Ionicons name="search" size={19} color={colors.muted}/><TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={colors.muted} style={{flex:1,color:colors.text,fontSize:16}}/><Pressable onPress={()=>onChange('')}>{value&&<Ionicons name="close-circle" size={18} color={colors.muted}/>}</Pressable></View>}
export function CardImage({card,size='medium'}:{card:Card;size?:'small'|'medium'|'large'}){const dims=size==='small'?{width:58,height:81}:size==='large'?{width:230,height:321}:{width:82,height:115};return <View style={[s.cardImage,dims,{backgroundColor:card.accent}]}><Image source={{uri:card.image}} style={{width:'100%',height:'100%'}} resizeMode="cover"/></View>}
export function CardRow({card,onPress,right}:{card:Card;onPress?:()=>void;right?:React.ReactNode}){const{colors}=useTheme();return <Pressable onPress={onPress} style={({pressed})=>({opacity:pressed?.72:1})}><Surface style={s.cardRow}><CardImage card={card} size="small"/><View style={{flex:1,gap:4}}><Text style={[s.cardName,{color:colors.text}]}>{card.name}</Text><Text style={{color:colors.muted,fontSize:12}}>{card.set.name} · {card.number}</Text><Text style={{color:colors.muted,fontSize:12}}>{card.rarity}</Text></View>{right??<Text style={[s.price,{color:colors.text}]}>{money(card.price.market,card.price.currency)}</Text>}</Surface></Pressable>}
export function StatCard({label,value,trend}:{label:string;value:string;trend?:string}){const{colors}=useTheme();return <Surface style={{flex:1,minWidth:'45%',gap:8}}><Text style={{color:colors.muted,fontSize:12,fontWeight:'600'}}>{label.toUpperCase()}</Text><Text style={[s.stat,{color:colors.text}]}>{value}</Text>{trend&&<Text style={{color:trend.startsWith('+')?palette.green:palette.red,fontSize:12}}>{trend}</Text>}</Surface>}
export const conditions:Condition[]=['Near Mint','Lightly Played','Moderately Played','Heavily Played','Damaged'];
export function ConditionSelector({value,onChange}:{value:Condition;onChange:(x:Condition)=>void}){const{colors,isDark}=useTheme();return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8}}>{conditions.map(c=><Pressable key={c} onPress={()=>onChange(c)} style={({pressed})=>[s.chip,{backgroundColor:c===value?(isDark?palette.gold:palette.ink):colors.surface,borderColor:c===value?palette.gold:colors.border,opacity:pressed?.72:1}]}><Text style={{color:c===value?(isDark?palette.ink:'white'):colors.text,fontSize:12,fontWeight:'700'}}>{c}</Text></Pressable>)}</ScrollView>}
export function PercentageSlider({value,onChange,min=-70,max=10}:{value:number;onChange:(value:number)=>void;min?:number;max?:number}){
 const{colors}=useTheme();const width=useRef(0);const start=useRef(value);
 const update=(dx:number)=>{if(!width.current)return;const next=Math.max(min,Math.min(max,start.current+dx/width.current*(max-min)));onChange(Math.round(next));};
 const responder=useMemo(()=>PanResponder.create({
  onStartShouldSetPanResponder:()=>true,onMoveShouldSetPanResponder:()=>true,
  onPanResponderGrant:()=>{start.current=value},onPanResponderMove:(_,g)=>update(g.dx),
 }),[value,min,max]);
 const percent=(value-min)/(max-min)*100;
 return <View style={{gap:8}}><View onLayout={e=>width.current=e.nativeEvent.layout.width} {...responder.panHandlers} style={s.sliderHit}>
  <View style={[s.sliderTrack,{backgroundColor:colors.border}]}><View style={[s.sliderFill,{width:`${percent}%`}]} /></View>
  <View style={[s.sliderThumb,{left:`${percent}%`,backgroundColor:colors.text,borderColor:colors.background}]} />
 </View><View style={s.sliderLabels}><Text style={{color:colors.muted,fontSize:11}}>{min}%</Text><Text style={{color:palette.gold,fontWeight:'800'}}>{value>0?'+':''}{value}% of market</Text><Text style={{color:colors.muted,fontSize:11}}>+{max}%</Text></View></View>;
}
export function SwipeToDelete({children,onDelete,label='Delete'}:{children:React.ReactNode;onDelete:()=>void;label?:string}){
 const x=useRef(new Animated.Value(0)).current;const open=useRef(false);
 const settle=(to:number)=>{open.current=to<0;Animated.spring(x,{toValue:to,useNativeDriver:true,damping:20,stiffness:210}).start()};
 const responder=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dx)>8&&Math.abs(g.dx)>Math.abs(g.dy),
  onPanResponderMove:(_,g)=>x.setValue(Math.max(-92,Math.min(0,(open.current?-82:0)+g.dx))),
  onPanResponderRelease:(_,g)=>settle(g.dx<-35||(open.current&&g.dx<35)?-82:0),
  onPanResponderTerminate:()=>settle(open.current?-82:0),
 }),[]);
 return <View style={s.swipeWrap}><Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onDelete} style={s.deleteAction}><Ionicons name="trash-outline" color="#fff" size={22}/><Text style={s.deleteText}>{label}</Text></Pressable>
  <Animated.View {...responder.panHandlers} style={{transform:[{translateX:x}]}}>{children}</Animated.View>
 </View>;
}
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
 sliderHit:{height:32,justifyContent:'center'},sliderTrack:{height:6,borderRadius:3,overflow:'hidden'},sliderFill:{height:6,backgroundColor:palette.gold},
 sliderThumb:{position:'absolute',width:22,height:22,borderRadius:11,borderWidth:3,marginLeft:-11},sliderLabels:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
 swipeWrap:{position:'relative',overflow:'hidden',borderRadius:radius.md},deleteAction:{position:'absolute',right:0,top:0,bottom:0,width:82,backgroundColor:palette.red,alignItems:'center',justifyContent:'center',gap:3},
 deleteText:{color:'#fff',fontSize:11,fontWeight:'800'},
});
