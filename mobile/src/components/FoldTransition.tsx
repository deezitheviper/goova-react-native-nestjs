import {useHinge} from 'expo-hinge';
import {useEffect, useRef, type ReactNode} from 'react';
import Animated, {Easing, useAnimatedStyle, useSharedValue, withSequence, withTiming} from 'react-native-reanimated';
import {StyleSheet} from 'react-native';
import {useLayout} from '@/hooks/useLayout';
import { EASE } from '@/theme/tokens';
import { useTheme } from '@/theme/ThemeProvider';

// Iphone Duo / foldable fold effect from the design: when the device folds or unfolds
// hinge status from `expo-hinge` or the window switching from between wide and narrow.
// the UI dips out and settles back into the new layout.
// Implemented as a fullscreen veil above the navigator (wrapping the native stack in a transformed 
// view breaks native screen containers on IOS). Layout itself is driven by window size (see `useLayout`)
// the hinge is only used for the effect, as Expo recommends.


export function FoldTransition({children}:{children:ReactNode}){
    const {wide} = useLayout();
    const {c} = useTheme();
    const hinge = useHinge();
    const key = `${wide ? 'wide' : 'narrow'}:${hinge?.status === 'closed' ? 'closed' : 'open'}`
    const prev = useRef(key);
    const veil = useSharedValue(0);

    useEffect(() => {
        if(prev.current === key) return;
        prev.current = key;
        veil.value = withSequence(
            withTiming(1, {duration: 120}),
            withTiming(0, {duration: 520, easing: Easing.bezier(...EASE.ez)})
        );
        
    }, [key, veil]);

    const style = useAnimatedStyle(() => ({opacity: veil.value}))

    return (
        <>
        {children}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, {backgroundColor: c.bg, zIndex: 200}, style]} />
        </>
    )

}