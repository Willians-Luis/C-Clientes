import { Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import 'react-native-reanimated';
import { COLORS } from '@/theme/colors';


export default function RootLayout() {
  return (
    <View style={styles.container}>
      <Stack screenOptions={{ header: () => null }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="sales-history" />
        <Stack.Screen name="sales" />
        <Stack.Screen name="sell" />
      </Stack>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 50,
    backgroundColor: COLORS.primary[100]
  }
})