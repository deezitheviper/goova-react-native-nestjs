import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import { AVATARS, RIDER_PHOTO } from '@/data/misc';
import { ini } from '@/lib/format';
import { AccentName, ThemeName } from '@/theme/tokens';


export type User = {
    first: string;
    last: string;
    email: string;
    phone: string;
}

type AppState = {
    theme: ThemeName | null;
    accent: AccentName;

    signedIn: boolean;
    user: User;

    avatar: number;

    photoUri: string | null;
    interests: string[];
    setTheme: (t: ThemeName | null) => void;
    setAccent: (a: AccentName) => void;
    setUser: (u: Partial<User>) => void;
    setAvatar: (i:number) => void;
    setPhoto: (uri: string | null) => void;
    toggleInterest: (l: string) => void;
    completeOnboarding: () => void;
    signOut: () => void;

}

export const useApp = create<AppState>()(
    persist((set) => ({
        theme: null,
        accent: 'lime',
        signedIn: false,
        user: {first: 'Deezi', last: 'Theviper', email: 'deezitheviper@gmail.com', phone: '(312) 543 -2322'},
        avatar: -1,
        photoUri: null,
        interests: ['Rides', 'Eats'],
        setTheme: (theme) => set({theme}),
        setAccent: (accent) => set({accent}),
        setUser: (u) => set((s) => ({user: {...s.user,...u}})),
        setAvatar: (avatar) => set({avatar}),
        setPhoto: (photoUri) => set({photoUri, avatar:-1}),
        toggleInterest: (l) => set(s => ({interests: s.interests.includes(l) 
            ? s.interests.filter(x => x !== l) : [...s.interests, l] })),
        completeOnboarding: () => set({signedIn:true}),
        signOut: () => set({signedIn: false})
    }),
{
    name: 'Goova.app',
    storage: createJSONStorage(() => AsyncStorage),
    version: 1,
}
)
)


// Avatar presentation shared by every avatar in the app (`av` in the prototype)
export function useAvatar(){
    const avatar = useApp(s => s.avatar);
    const photoUri = useApp(s => s.photoUri);
    const user = useApp(s => s.user);
    const isPhoto = avatar < 0;
    return {
        bg: isPhoto ? '#D9D9D9' : AVATARS[avatar],
        uri: isPhoto ? photoUri ?? RIDER_PHOTO : null,
        initials: isPhoto? '' : ini(`${user.first} ${user.last}`) 
    }
}

export const fullName = (u:User) => `${u.first} ${u.last}`.trim();