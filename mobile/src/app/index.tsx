import { useApp } from "@/store/app.store";
import { useTheme } from "@/theme/ThemeProvider";
import { Text, View,  Pressable } from "react-native";
import { Eyebrow,T } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";

export default function Index() {
  const {dark} = useTheme();
  const setTheme = useApp(s => s.setTheme)
  return (
    <View className="flex-1 items-center justify-center bg-bg gap-4 px-6">
      <Eyebrow>The Design System</Eyebrow>
      <T w="d8" s={44} ls={-0.03}>Goova</T>
      <T className="text-text-3">Built differently</T>
      <View className="flex-row gap-2">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-accent">
          <Icon name="directions_car" fill className="text-accent-ink" />
        </View>
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-surface-3">
          <Icon name="restaurant" />
        </View>
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-inv">
          <Icon name="package_2" className="text-inv-ink" />
        </View>
      </View>
      <Pressable onPress={() => setTheme(dark ? 'light' : 'dark')}
      className="rounded-full bg-inv px-5 py-3"
      >
        <T w="b7" className="text-inv-ink">
          {dark ? 'Light Mode' : 'Dark Mode'}
        </T>
      </Pressable>
    </View>
  );
}


