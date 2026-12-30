import {Text, StyleProp,  TextStyle} from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { GLYPHS, IconName } from './icon-glyphs';


export type {IconName} from './icon-glyphs'


export const ICON_FONTS = {
    GoovaSymbols: require('../../../assets/fonts/GoovaSymbols.ttf'),
    GoovaSymbolsFill: require('../../../assets/fonts/GoovaSymbolsFill.ttf'),
    GoovaSymbolsLight: require('../../../assets/fonts/GoovaSymbolsLight.ttf'),
    GoovaSymbolsBold: require('../../../assets/fonts/GoovaSymbolsBold.ttf')
}

type Props = {
    name: IconName;
    size?: number;
    // Raw Color. takes precedence over className color
    color?: string;
    // font-variation-settings: 'FILL' 1 in the design
    fill?: boolean;
    // Stroke weight: 300 (light, big decorative icons), 400 (default) or 700 (bold check marks)
    weight? : 300 | 400 | 700;
    // NativeWind classes - use for color tokens e.g text-accent-text
    className?: string;
    style?: StyleProp<TextStyle>;
}

// Material Symbols Rounded glyph, rendered from the bundled static font instance
export function Icon({name, size=24, color, fill, weight = 400, className, style}:Props){
    const {c} = useTheme();
    const fontFamily = fill ? 'GoovaSymbolsFill' : weight === 300 ? 'GoovaSymbolsLight':
        weight === 700 ? 'GoovaSymbolsBold' : 'GoovaSymbols';
    const hasClassColor = !!className && /\btext-/.test(className)
    return (
        <Text 
            accessible={false}
            allowFontScaling={false}
            className={className}
            style={[{
                fontFamily,
                fontSize:size,
                lineHeight:size,
                width:size,
                height:size,
                textAlign:'center',
                includeFontPadding:false,
                textAlignVertical: 'center'
            },
            !hasClassColor && !color ? {color : c.text1} : null,
            color ? {color} : null,
            style
        ]}
        >
            {String.fromCodePoint(GLYPHS[name])}
        </Text>
    )
}