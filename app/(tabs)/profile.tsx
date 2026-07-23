import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, Field, Heading, Screen, SectionTitle, Surface, conditions } from '@/components/ui';
import { palette } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { Condition, ThemeMode } from '@/types';
export default function Profile(){
 const{colors}=useTheme();const{settings,updateSettings,reset,trades}=useAppStore();
 const modes:ThemeMode[]=['light','dark','system'];
 return <Screen><Heading sub="Your preferences stay on this device.">Profile & settings</Heading><Surface style={s.profile}><View style={s.avatar}><Text style={{color:'white',fontWeight:'800',fontSize:20}}>{settings.collectorName.split(' ').map(x=>x[0]).join('').slice(0,2)}</Text></View><View style={{flex:1}}><Text style={{color:colors.text,fontSize:18,fontWeight:'800'}}>{settings.collectorName}</Text><Text style={{color:colors.muted}}>Collector · {trades.length} saved trades</Text></View></Surface>
 <Field label="Collector name" value={settings.collectorName} onChange={collectorName=>updateSettings({collectorName})}/>
 <View style={{gap:10}}><SectionTitle>Appearance</SectionTitle><View style={s.options}>{modes.map(x=><Pressable key={x} onPress={()=>updateSettings({theme:x})} style={[s.option,{backgroundColor:settings.theme===x?palette.ink:colors.surface,borderColor:colors.border}]}><Text style={{color:settings.theme===x?'white':colors.text,textTransform:'capitalize',fontWeight:'700'}}>{x}</Text></Pressable>)}</View></View>
 <View style={{gap:10}}><SectionTitle>Default condition</SectionTitle><View style={s.wrap}>{conditions.map(x=><Pressable key={x} onPress={()=>updateSettings({defaultCondition:x as Condition})} style={[s.small,{backgroundColor:settings.defaultCondition===x?palette.ink:colors.surface,borderColor:colors.border}]}><Text style={{color:settings.defaultCondition===x?'white':colors.text,fontSize:12}}>{x}</Text></Pressable>)}</View></View>
 <View style={{gap:10}}><SectionTitle>Deal thresholds</SectionTitle><Surface><Text style={{color:colors.text,fontWeight:'700'}}>Great ≤ {settings.dealThresholds.great}% · Good ≤ {settings.dealThresholds.good}% · Fair ≤ {settings.dealThresholds.fair}%</Text><Text style={{color:colors.muted,fontSize:12,marginTop:5}}>Designed to be configurable in a future advanced settings view.</Text></Surface></View>
 <View style={{gap:10}}><SectionTitle>About</SectionTitle><Surface><Text style={{color:colors.text,fontWeight:'800'}}>Cardfolio 1.0</Text><Text style={{color:colors.muted,lineHeight:20,marginTop:7}}>A local-first portfolio prototype for card collectors. Market values and recognition results are simulated.</Text></Surface></View>
 <Button variant="danger" label="Reset sample data" onPress={()=>Alert.alert('Reset sample data?','This replaces your local collection, wishlist, trades, and settings.',[{text:'Cancel'},{text:'Reset',style:'destructive',onPress:reset}])}/></Screen>;
}
const s=StyleSheet.create({profile:{flexDirection:'row',alignItems:'center',gap:14},avatar:{width:50,height:50,borderRadius:18,backgroundColor:palette.blue,alignItems:'center',justifyContent:'center'},options:{flexDirection:'row',gap:8},option:{flex:1,padding:12,borderWidth:1,borderRadius:14,alignItems:'center'},wrap:{flexDirection:'row',gap:7,flexWrap:'wrap'},small:{paddingHorizontal:12,paddingVertical:9,borderRadius:99,borderWidth:1}});
