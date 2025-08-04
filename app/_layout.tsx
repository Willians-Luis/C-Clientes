import { Stack } from 'expo-router';
import { SafeAreaView, StyleSheet } from 'react-native';
import 'react-native-reanimated';
import { COLORS } from '@/theme/colors';


export default function RootLayout() {
  return (
      <SafeAreaView style={styles.container}>
        <Stack screenOptions={{ header: () => null }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="sales-history" />
          <Stack.Screen name="sales" />
          <Stack.Screen name="sell" />
        </Stack>
      </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingBottom: 50,
    backgroundColor: COLORS.primary[300]
  }
})