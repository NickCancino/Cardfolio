import { Ionicons } from '@expo/vector-icons';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { palette } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

type ToastKind = 'success' | 'info';
type ToastState = { message: string; kind: ToastKind } | null;
type ToastContextValue = { showToast: (message: string, kind?: ToastKind) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  const [toast, setToast] = useState<ToastState>(null);
  const translateY = useRef(new Animated.Value(-24)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showToast = useCallback((message: string, kind: ToastKind = 'success') => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ message, kind });
    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, damping: 18, stiffness: 220, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 160, useNativeDriver: true }),
    ]).start();
    timer.current = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateY, { toValue: -16, duration: 180, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start(({ finished }) => finished && setToast(null));
    }, 1800);
  }, [opacity, translateY]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return <ToastContext.Provider value={{ showToast }}>
    {children}
    {toast && <View pointerEvents="none" style={styles.host}>
      <Animated.View style={[styles.toast, {
        backgroundColor: colors.raised,
        borderColor: colors.border,
        opacity,
        transform: [{ translateY }],
      }]}>
        <View style={[styles.icon, { backgroundColor: toast.kind === 'success' ? `${palette.green}25` : `${palette.blue}25` }]}>
          <Ionicons name={toast.kind === 'success' ? 'checkmark' : 'information'} size={17} color={toast.kind === 'success' ? palette.green : palette.blue} />
        </View>
        <Text style={{ color: colors.text, fontWeight: '700', flexShrink: 1 }}>{toast.message}</Text>
      </Animated.View>
    </View>}
  </ToastContext.Provider>;
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error('useToast requires ToastProvider');
  return value;
}

const styles = StyleSheet.create({
  host: { position: 'absolute', top: 54, left: 18, right: 18, alignItems: 'center', zIndex: 1000 },
  toast: { minHeight: 52, maxWidth: 440, borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 10, shadowColor: '#000', shadowOpacity: .2, shadowRadius: 12, elevation: 8 },
  icon: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
