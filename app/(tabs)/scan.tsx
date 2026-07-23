import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, CardRow, Heading, Screen } from '@/components/ui';
import { palette } from '@/constants/theme';
import { cards } from '@/data/cards';
import { useTheme } from '@/hooks/useTheme';
export default function Scan(){
 useTheme();const[permission,requestPermission]=useCameraPermissions();const[photo,setPhoto]=useState<string>();const[matching,setMatching]=useState(false);const ref=useRef<CameraView>(null);
 const take=async()=>{const p=await ref.current?.takePictureAsync({quality:.7});if(p?.uri)setPhoto(p.uri)};
 const upload=async()=>{const p=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.8});if(!p.canceled)setPhoto(p.assets[0].uri)};
 if(!permission?.granted)return <Screen><Heading sub="Camera access lets you photograph a card for matching.">Scan a card</Heading><View style={{marginTop:80}}><Button label="Allow camera access" icon="camera-outline" onPress={requestPermission}/></View><Button variant="secondary" label="Search manually" onPress={()=>router.push('/search')}/></Screen>;
 if(matching)return <Screen><Heading sub="Recognition is simulated in this prototype. Confirm the closest result.">Possible matches</Heading>{cards.slice(10,13).map(c=><CardRow key={c.id} card={c} onPress={()=>router.push(`/card/${c.id}`)}/>) }<Button variant="secondary" label="None of these — search manually" onPress={()=>router.push('/search')}/></Screen>;
 return <View style={s.root}>{photo?<Image source={{uri:photo}} style={StyleSheet.absoluteFill}/>:<CameraView ref={ref} style={StyleSheet.absoluteFill} facing="back"/>}<View style={s.shade}><View style={s.top}><Text style={s.title}>Center the card</Text><Text style={s.help}>Align all four edges inside the guide</Text></View><View style={s.guide}><View style={[s.corner,s.tl]}/><View style={[s.corner,s.tr]}/><View style={[s.corner,s.bl]}/><View style={[s.corner,s.br]}/></View><View style={s.controls}>{photo?<><View style={s.photoButtons}><Button variant="secondary" label="Retake" onPress={()=>setPhoto(undefined)}/><Button label="Find matches" onPress={()=>setMatching(true)}/></View></>:<><Pressable onPress={upload} style={s.circle}><Ionicons name="images-outline" color="white" size={24}/></Pressable><Pressable onPress={take} style={s.shutter}><View style={s.shutterInner}/></Pressable><Pressable onPress={()=>router.push('/search')} style={s.circle}><Ionicons name="search" color="white" size={24}/></Pressable></>}</View></View></View>;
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
});
