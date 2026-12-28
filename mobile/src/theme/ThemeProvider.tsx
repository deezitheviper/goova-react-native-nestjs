import { useApp } from "@/store/app.store";
import { getPalette, paletteToCssVars, AccentName, Palette, ThemeName } from "./tokens";
import { createContext, ReactNode, useContext, useMemo } from "react";
import { useColorScheme, View } from "react-native";
import {vars} from 'nativewind';

type ThemeCtx = {
    c: Palette;
    name: ThemeName;
    dark: boolean;
    accent: AccentName;
}

const Ctx = createContext<ThemeCtx| null>(null);


// Resolves light/dark + accent, exposes the palette to JS via useTheme()
//  and NativeWind classes via css variables on a root view


export function ThemeProvider({children}:{children:ReactNode}){
    const system = useColorScheme();
    const pref = useApp(s => s.theme);
    const accent = useApp(s => s.accent);

    const name: ThemeName = pref ?? (system === 'dark' ? 'dark' : 'light' )

    const value = useMemo<ThemeCtx>(() => {
        const c = getPalette(name, accent);
        return {c, name, dark: name ==='dark', accent};
    }, [name, accent])

    const cssVars = useMemo(() => vars(paletteToCssVars(value.c)), [value.c])

    return (
        <Ctx.Provider value={value}>
            <View style={[{flex:1,backgroundColor: value.c.bg}, cssVars]} >
                    {children}
            </View>
        </Ctx.Provider>
    )
}

// Current value and theme flags. c holds raw color strings for SVGs,shadows, icons.
export function useTheme(){
    const v = useContext(Ctx);
    if(!v) throw new Error('useTheme must be used inside <ThemeProvider>')
    return v
}