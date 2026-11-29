import { Slot, usePathname, useRouter, Href } from 'expo-router';
import { Linking, Pressable, StyleSheet, View, Text} from 'react-native';



const TABS: { label: string; href: Href; path: string }[] = [
  { label: 'Home', href: '/Home', path: '/' },
  { label: 'Profile', href: '/Profile', path: '/explore' },
];

export default function AppTabs() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View >
      <View >
        <View >
          <Text>
            Expo Starter
          </Text>

          {TABS.map((tab) => {
            const focused = pathname === tab.path;
            return (
              <Pressable key={tab.label} onPress={() => router.push(tab.href)}>
                <View>
                  <Text>
                    {tab.label}
                  </Text>
                </View>
              </Pressable>
            );
          })}

        </View>
      </View>

      <View >
        <Slot />
      </View>
    </View>
  );
}