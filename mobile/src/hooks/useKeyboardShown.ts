import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

// True while the software keyboard is up (input bars dop their home indicator padding)
export function UsekeyboardShown(){
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const ios = Platform.OS === 'ios';
        const a  = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', () => setShown(true))
        const b = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setShown(false))
        return () => {
            a.remove();
            b.remove();
        }
    },[])

    return shown
}