import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, CardRow, EmptyState, Heading, Screen, Surface } from '@/components/ui';
import { palette } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { demoScanCardImage, scanCardImage, CardScanClues } from '@/services/cardScanner';
import { useAppStore } from '@/store/AppStore';
import { Card } from '@/types';
export default function Scan(){
 const{colors}=useTheme();const{registerCard}=useAppStore();const[permission,requestPermission]=useCameraPermissions();const[photo,setPhoto]=useState<string>();const[candidates,setCandidates]=useState<Card[]>();const[clues,setClues]=useState<CardScanClues>();const[scanning,setScanning]=useState(false);const[demoMode,setDemoMode]=useState(false);const[error,setError]=useState<string>();const ref=useRef<CameraView>(null);
 const take=async()=>{const p=await ref.current?.takePictureAsync({quality:.7});if(p?.uri)setPhoto(p.uri)};
 const upload=async()=>{const p=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.8});if(!p.canceled)setPhoto(p.assets[0].uri)};
 const reset=()=>{setPhoto(undefined);setCandidates(undefined);setClues(undefined);setDemoMode(false);setError(undefined)};
 const match=async()=>{if(!photo)return;setScanning(true);setError(undefined);try{const result=await scanCardImage(photo);setCandidates(result.candidates);setClues(result.clues);setDemoMode(false)}catch(caught){const message=caught instanceof Error?caught.message:'Card recognition failed.';if(message.includes('development build')){const result=demoScanCardImage(photo);setCandidates(result.candidates);setClues(result.clues);setDemoMode(true)}else setError(message)}finally{setScanning(false)}};
 const open=(card:Card)=>{registerCard(card);router.push(`/card/${card.id}`)};
 if(!permission?.granted&&!photo)return <Screen><Heading sub="Take a photo or choose one from your library.">Scan a card</Heading><View style={{marginTop:56,gap:12}}><Button label="Allow camera access" icon="camera-outline" onPress={requestPermission}/><Button variant="secondary" label="Choose card photo" icon="images-outline" onPress={upload}/></View><Button variant="secondary" label="Search manually" icon="search" onPress={()=>router.push('/search')}/></Screen>;
 if(candidates)return <Screen><Heading sub={demoMode?'Portfolio demo mode uses a representative catalog match. Native builds run on-device OCR.':clues?.name?`Read “${clues.name}”${clues.number?` · #${clues.number}`:''}. Confirm the correct printing.`:'Confirm the closest catalog result.'}>Possible matches</Heading>{demoMode&&<Surface style={s.demo}><Ionicons name="sparkles" color={palette.gold} size={18}/><View style={{flex:1,gap:2}}><Text style={{color:colors.text,fontWeight:'800'}}>Interactive demo recognition</Text><Text style={{color:colors.muted,fontSize:12,lineHeight:17}}>The full confirmation workflow is active. On-device ML Kit recognition is enabled in iOS and Android development builds.</Text></View></Surface>}{candidates.length?candidates.map(c=><CardRow key={c.id} card={c} onPress={()=>open(c)}/>):<EmptyState title="No confident match" body="The text was read, but it did not match the current catalog. Try manual search with the card name or number." icon="scan-outline"/>}<Button variant="secondary" label="Scan again" icon="camera-outline" onPress={reset}/><Button variant="secondary" label="Search manually" icon="search" onPress={()=>router.push('/search')}/></Screen>;
 return <View style={s.root}>{photo?<Image source={{uri:photo}} style={StyleSheet.absoluteFill}/>:<CameraView ref={ref} style={StyleSheet.absoluteFill} facing="back"/>}<View style={s.shade}><View style={s.top}><Text style={s.title}>{scanning?'Reading card…':'Center the card'}</Text><Text style={s.help}>{scanning?'Text recognition stays on this device':'Align all four edges inside the guide'}</Text></View><View style={s.guide}><View style={[s.corner,s.tl]}/><View style={[s.corner,s.tr]}/><View style={[s.corner,s.bl]}/><View style={[s.corner,s.br]}/>{scanning&&<View style={s.scanning}><ActivityIndicator color={palette.gold} size="large"/><Text style={{color:'white',fontWeight:'700'}}>Finding name and number</Text></View>}</View><View style={s.controls}>{photo?<View style={{gap:10,alignItems:'center'}}>{error&&<Surface style={s.error}><Text style={{color:colors.text,fontSize:12,textAlign:'center'}}>{error}</Text></Surface>}<View style={s.photoButtons}><Button variant="secondary" label="Retake" onPress={reset}/><Button label={scanning?'Reading…':'Find matches'} disabled={scanning} onPress={match}/></View>{error&&<Pressable onPress={()=>router.push('/search')}><Text style={{color:'white',fontWeight:'800'}}>Search manually</Text></Pressable>}</View>:<><Pressable onPress={upload} style={s.circle}><Ionicons name="images-outline" color="white" size={24}/></Pressable><Pressable onPress={take} style={s.shutter}><View style={s.shutterInner}/></Pressable><Pressable onPress={()=>router.push('/search')} style={s.circle}><Ionicons name="search" color="white" size={24}/></Pressable></>}</View></View></View>;
}
const s=StyleSheet.create({
 root:{flex:1,backgroundColor:'#090A0C'},
 shade:{flex:1,backgroundColor:'#00000044',justifyContent:'space-between',alignItems:'center',paddingTop:70,paddingBottom:110},
 top:{alignItems:'center',gap:5},
 title:{color:'white',fontSize:24,fontWeight:'800'},
 help:{color:'#D5D5D5'},
 guide:{width:'72%',aspectRatio:0.714,position:'relative'},
 corner:{position:'absolute',width:38,height:38,borderColor:palette.gold},
 tl:{top:0,left:0,borderTopWidth:3,borderLeftWidth:3,borderTopLeftRadius:12},
 tr:{top:0,right:0,borderTopWidth:3,borderRightWidth:3,borderTopRightRadius:12},
 bl:{bottom:0,left:0,borderBottomWidth:3,borderLeftWidth:3,borderBottomLeftRadius:12},
 br:{bottom:0,right:0,borderBottomWidth:3,borderRightWidth:3,borderBottomRightRadius:12},
 controls:{height:70,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:35,width:'100%'},
 circle:{width:52,height:52,borderRadius:26,backgroundColor:'#222222BB',alignItems:'center',justifyContent:'center'},
 shutter:{width:74,height:74,borderRadius:37,borderWidth:3,borderColor:'white',padding:5},
 shutterInner:{flex:1,borderRadius:32,backgroundColor:'white'},
 photoButtons:{flexDirection:'row',gap:12,backgroundColor:'#111111CC',padding:12,borderRadius:20},
 scanning:{...StyleSheet.absoluteFillObject,backgroundColor:'#0009',alignItems:'center',justifyContent:'center',gap:12,borderRadius:12},
 error:{maxWidth:330,padding:10,backgroundColor:'#191C23EE'},
 demo:{flexDirection:'row',alignItems:'center',gap:10,borderColor:`${palette.gold}66`,backgroundColor:`${palette.gold}10`},
});
