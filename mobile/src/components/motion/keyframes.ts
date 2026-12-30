import {css, cubicBezier} from 'react-native-reanimated';

import { EASE } from '@/theme/tokens';

// The design's CSS @Keyframes, ported to Reanimated 4 CSS animations.
// Use as styles={{animationName: gPulse, animationDuration: '2.2s', animationIterationCount: 'infinite'}}
// on any `Animation` component

const cb = (p:readonly [number, number, number,number]) => cubicBezier(
    p[0], p[1], p[2], p[3]
)

// Easing curves from the design as Reanimated CSS timing functions
export const EZ = {
    ez: cb(EASE.ez),
    sheet: cb(EASE.sheet),
    camera: cb(EASE.camera),
    spring: cb(EASE.spring),
    pop: cb(EASE.pop),
    pill: cb(EASE.pill),
    bounce: cb(EASE.bounce),
    // g-slide indeterminate progress
    slide: cubicBezier(0.6, 0, 0.4,1),
    // splash letter exit
    exit: cubicBezier(0.7,0,0.3,1),
    // splash wipe
    wipe: cubicBezier(0.7,0,0.2,1),
    // splash car drive
    drive: cubicBezier(0.42, 0, 0.62, 1),
    // Payment processing card pop
    card: cubicBezier(0.34, 1.4, 0.64, 1)
}


// G-pulse expanding, fading ring
export const gPulse = css.keyframes({
    from: {transform: [{scale:1}], opacity: 0.55},
    to: {transform: [{scale:3.4}], opacity:0}
})

// Gspin
export const gSpin = css.keyframes({
    from : {transform: [{rotate: '0deg'}]},
    to: {transform: [{rotate: '360deg'}]}
})

// Gbob pin bobbing
export const gBob = css.keyframes({
    '0%': {transform: [{translateY: 0}]},
    '50%': {transform: [{translateY: -7}]},
    '100%': {transform: [{translateY: 0}]}
})


// g-blink: typing dots / live dot
export const gBlink = css.keyframes({
    '0%': {opacity: 0.25},
    '50%': {opacity: 1},
    '100%': {opacity: 0.25}
})


// g-idle: idling engine wobble
export const gIdle = css.keyframes({
    '0%': {transform: [{translateY:0}]},
    '50%': {transform: [{translateY: -1.5}]},
    '100%': {transform: [{translateY: 0}]}
})


// g-pop: scale in from nothing
export const gPop = css.keyframes({
    from : {transform: [{scale:0}]},
    to: {transform: [{scale: 1}]}
})


// g-float: glass cards drifting
export const gFloat = css.keyframes({
    '0%': {transform: [{translateY: 0}]},
    '50%': {transform: [{translateY: -8}]},
    '100%': {transform: [{translateY: 0}]}
})

// g-caret: blinking text caret (use with steps(1))
export const gCaret = css.keyframes({
    '0%': {opacity:1},
    '50%': {opacity:0},
    '100%': {opacity: 1}
})

// gUp: the house 'rise in" (18px)
export const gUp = css.keyframes({
    from: {opacity: 0, transform: [{translateY:18}]},
    to: {opacity:1, transform: [{translateY: 0}]}
})


// gUp variant used in inside sheets (22px)
export const gUp22 = css.keyframes({
    from : {opacity:0, transform:[{translateY:22}]},
    to: {opacity:1, transform: [{translateY:0}]}
})


//gUp variant used for stack screen content (28px)
export const gUp28 = css.keyframes({
    from: {opacity: 0, transform: [{translateY: 28}]},
    to: {opacity: 1, transform: [{translateY: 0}]}
})

// Simple fade in
export const gFade = css.keyframes({
    from : {opacity: 0},
    to : {opacity: 1}
})
