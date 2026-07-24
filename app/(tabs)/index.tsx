import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CardImage, Eyebrow, Heading, Screen, SectionTitle, StatCard, Surface } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cardById } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
import { useAppStore } from '@/store/AppStore';
import { conditionPrice, gainLoss, money } from '@/utils/calculations';

export default function Home(){
 const{colors}=useTheme();const{collection,wishlist,settings}=useAppStore();
 const owned=collection.filter(x=>x.status==='Owned');const estimate=(x:typeof owned[number])=>conditionPrice(cardById(x.cardId).price.market,x.condition);const value=owned.reduce((n,x)=>n+estimate(x)*x.quantity,0);
 const spent=owned.reduce((n,x)=>n+x.purchasePrice*x.quantity,0);const top=[...owned].sort((a,b)=>estimate(b)-estimate(a))[0];
 const actions=[['scan-outline','Scan Card','/(tabs)/scan'],['pricetag-outline','Check a Deal','/deal'],['swap-horizontal-outline','Compare Trade','/trade']] as const;
 return <Screen><View style={{gap:5}}><Eyebrow>COLLECTOR DASHBOARD</Eyebrow><Heading sub={`Good afternoon, ${settings.collectorName.split(' ')[0]}`}>Your collection</Heading></View>
 <LinearGradient colors={['#242832','#171A20']} style={s.hero}><Text style={s.heroLabel}>ESTIMATED VALUE</Text><Text style={s.heroValue}>{money(value)}</Text><View style={s.heroMeta}><Text style={s.heroSub}>Cost basis {money(spent)}</Text><Text style={[s.heroSub,{color:value-spent>=0?'#76B59C':'#D18080'}]}>{value-spent>=0?'+':''}{money(value-spent)} all time</Text></View></LinearGradient>
 <View style={s.stats}><StatCard label="Cards owned" value={`${owned.reduce((n,x)=>n+x.quantity,0)}`}/><StatCard label="Return" value={`${spent?((value-spent)/spent*100).toFixed(1):0}%`} trend={`${value-spent>=0?'+':''}${money(value-spent)}`}/></View>
 <View style={{gap:12}}><SectionTitle>Quick actions</SectionTitle><View style={s.actions}>{actions.map(([icon,label,href])=><Pressable key={label} onPress={()=>router.push(href)} style={[s.action,{backgroundColor:colors.surface,borderColor:colors.border}]}><View style={s.actionIcon}><Ionicons name={icon} size={20} color={palette.gold}/></View><Text style={{color:colors.text,fontWeight:'700',fontSize:12,textAlign:'center'}}>{label}</Text></Pressable>)}</View></View>
 {top&&<View style={{gap:12}}><SectionTitle action="View all" onPress={()=>router.push('/(tabs)/collection')}>Collection highlight</SectionTitle><Surface style={s.highlight}><CardImage card={cardById(top.cardId)}/><View style={{flex:1,gap:6}}><Eyebrow>MOST VALUABLE</Eyebrow><Text style={{color:colors.text,fontSize:18,fontWeight:'800'}}>{cardById(top.cardId).name}</Text><Text style={{color:colors.muted}}>{cardById(top.cardId).set.name} · {top.condition}</Text><Text style={{color:colors.text,fontSize:20,fontWeight:'800'}}>{money(estimate(top))}</Text><Text style={{color:gainLoss(estimate(top),top.purchasePrice)>=0?palette.green:palette.red}}>{gainLoss(estimate(top),top.purchasePrice)>=0?'+':''}{money(gainLoss(estimate(top),top.purchasePrice))} gain</Text></View></Surface></View>}
 <View style={{gap:12}}><SectionTitle action="View wishlist" onPress={()=>router.push('/(tabs)/wishlist')}>Near target</SectionTitle><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:12}}>{wishlist.map(w=>{const c=cardById(w.cardId);return <Pressable key={w.id} onPress={()=>router.push(`/card/${c.id}`)} style={[s.mini,{backgroundColor:colors.surface,borderColor:colors.border}]}><CardImage card={c} size="small"/><View style={{gap:3}}><Text numberOfLines={1} style={{color:colors.text,fontWeight:'700',width:110}}>{c.name}</Text><Text style={{color:colors.muted,fontSize:12}}>Target {money(w.targetPrice)}</Text><Text style={{color:c.price.market<=w.targetPrice?palette.green:palette.gold,fontWeight:'700',fontSize:12}}>{money(Math.abs(c.price.market-w.targetPrice))} {c.price.market<=w.targetPrice?'under':'away'}</Text></View></Pressable>})}</ScrollView></View>
 </Screen>;
}
const s=StyleSheet.create({hero:{borderRadius:24,padding:22,gap:8},heroLabel:{color:'#ABAFAF',fontSize:11,fontWeight:'800',letterSpacing:1.5},heroValue:{color:'white',fontSize:38,fontWeight:'800',letterSpacing:-1},heroMeta:{flexDirection:'row',justifyContent:'space-between'},heroSub:{color:'#AEB2BA',fontSize:12},stats:{flexDirection:'row',gap:12,flexWrap:'wrap'},actions:{flexDirection:'row',gap:10},action:{flex:1,borderWidth:1,borderRadius:16,padding:12,alignItems:'center',gap:8},actionIcon:{width:38,height:38,borderRadius:14,backgroundColor:'#B8955620',alignItems:'center',justifyContent:'center'},highlight:{flexDirection:'row',gap:16,alignItems:'center'},mini:{flexDirection:'row',gap:10,borderWidth:1,borderRadius:16,padding:9,alignItems:'center'}});
