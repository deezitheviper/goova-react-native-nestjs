import { Stack } from "expo-router";
import * as SystemUI from 'expo-system-ui';
import { useEffect, useSyncExternalStore } from "react";
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import { useApp } from "@/store/app.store";
import { ThemeProvider, useTheme } from "@/theme/ThemeProvider";
import '../global.css'

// wait for the persisted app store (theme, onboarding, profile) to load
function useHydrated() {
  return useSyncExternalStore(useApp.persist.onFinishHydration, useApp.persist.hasHydrated)
}

export default function RootLayout() {
  const hydrated = useHydrated()
  if(!hydrated) return null;
  return (
    <GestureHandlerRootView style={{flex:1}}>
      <SafeAreaProvider>
        <ThemeProvider>
          <RootNavigator/>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
  
  function RootNavigator(){
    const {c} = useTheme();
    useEffect(() => {
      SystemUI.setBackgroundColorAsync(c.bg).catch(() => {})
    }, [c.bg])
      return (
    <Stack screenOptions={{
      headerShown:false,
      animation: 'slide_from_right',
      gestureEnabled: true,
      fullScreenGestureEnabled: true,
      contentStyle: {backgroundColor: c.bg}
      }} >
        <Stack.Screen name="index" options={{animation:'none'}} />

    </Stack>
  )
  }

}
 