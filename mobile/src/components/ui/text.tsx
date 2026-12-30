// Font weights from the design: `d*` = Archivo (display, '--fd')
// `b*` = Figtree (body, `--fb`)
// font 800 26px/1.05 var(--fd); letter-spacing: -.03em -> `<T w="d8" s={26} lh={1.05} ls={-0.03}> `

import { useTheme } from "@/theme/ThemeProvider";
import { Text, TextProps, TextStyle } from "react-native";


export type FontW = 'd5' | 'd6' | 'd7' | 'd8' | 'b4' | 'b5' | 'b6' | 'b7' ;

export const FONT_FAMILY: Record<FontW, string> = {
    d5: 'Archivo_500Medium',
    d6: 'Archivo_600SemiBold',
    d7: 'Archivo_700Bold',
    d8: 'Archivo_800ExtraBold',

    b4: 'Figtree_400Regular',
    b5: 'Figtree_500Medium',
    b6: 'Figtree_600SemiBold',
    b7: 'Figtree_700Bold'
}

export function font(w: FontW, s:number, lh?:number, ls?:number): TextStyle{
    return {
        fontFamily: FONT_FAMILY[w],
        fontSize:s,
        ...(lh ? {lineHeight: Math.round(s * lh * 10)/10} : null),
        ...(ls ? {letterSpacing: Math.round(s * ls * 100)/100} : null)
    }
}

export type TProps = TextProps & {
    // weight/family. Default b5 (Figtree 500).
    w?: FontW;
    // fontSize. Defaults 15.
    s?: number;
    // line height multiplier
    lh?: number;
    // letter spacing in em,
    ls?: number;
    // raw color
    color?: string;
    // Tabular numerals
    tnum?: boolean;
    // Uppercase
    upper?: boolean;
    center?: boolean;
    className?: string;
} 

// Goova text. Defaults to `--text-1`; pass `className="text-text-3"` etc. for token colors
export function T({w='b5', s=15, lh, ls, color, tnum, upper, center, className, style, ...rest}: TProps){
    const {c} = useTheme();
    const hasClassColor = !!className && /\btext-(?!\[?\d|left|right|center|xs|sm|base|lg|xl|d)/.test(className)
    return (
        <Text
            maxFontSizeMultiplier={1.3}
            {...rest}
            className={className}
            style={[
                font(w,s,lh,ls),
                {includeFontPadding: false},
                !hasClassColor && !color ? {color : c.text1} : null,
                color ? {color} : null,
                tnum ? {fontVariant: ['tabular-nums']} : null,
                upper ? {textTransform: 'uppercase'} : null,
                center ? {textAlign: 'center'} : null,
                style
            ]}
        />
    )
}

// uppercase section eyebrow: `font:700 12px; letter-spacing: .08em; color:var(--text-3)`
export function Eyebrow({children, className, style, ...rest}:TextProps & {
    className?: string
}) {
    return (
        <T w="b7" s={12} ls={0.08} upper className={['text-text-3', className].filter(Boolean).join(' ')}
        style={style} {...rest}>
            {children}
        </T>
    )
}