import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

export function useKeyboardShown() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const showEvent = Platform.OS === "ios"
      ? "keyboardWillShow"
      : "keyboardDidShow";

    const hideEvent = Platform.OS === "ios"
      ? "keyboardWillHide"
      : "keyboardDidHide";

    const showSubscription = Keyboard.addListener(showEvent, () => {
      setShown(true);
    });

    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setShown(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return shown;
}