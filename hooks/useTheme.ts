import { useColorScheme } from 'react-native';
import { dark, light } from '@/constants/theme';
import { useAppStore } from '@/store/AppStore';
export function useTheme(){
  const system=useColorScheme(); const {settings}=useAppStore();
  const isDark=settings.theme==='dark'||(settings.theme==='system'&&system==='dark');
  return {colors:isDark?dark:light,isDark};
}
