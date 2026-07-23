import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppStoreProvider } from '@/store/AppStore';
import { useTheme } from '@/hooks/useTheme';

function Navigation(){
  const {colors,isDark}=useTheme();
  return <><StatusBar style={isDark?'light':'dark'}/><Stack screenOptions={{headerStyle:{backgroundColor:colors.background},headerTintColor:colors.text,headerShadowVisible:false,contentStyle:{backgroundColor:colors.background}}}>
    <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
    <Stack.Screen name="search" options={{title:'Search cards',presentation:'modal'}}/>
    <Stack.Screen name="card/[id]" options={{title:'Card details'}}/>
    <Stack.Screen name="deal" options={{title:'Check a deal'}}/>
    <Stack.Screen name="trade" options={{title:'Trade calculator'}}/>
  </Stack></>;
}
export default function RootLayout(){return <AppStoreProvider><Navigation/></AppStoreProvider>}
