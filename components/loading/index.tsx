import { COLORS } from "@/theme/colors";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export function Loading() {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color={COLORS.primary[300]} />
        </View>
    )
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",

    }
})