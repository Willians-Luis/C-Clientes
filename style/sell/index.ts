import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const sellStyles = StyleSheet.create({
    touchable: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 8,
        borderRadius: 8,
        backgroundColor: COLORS.details.green
    },
    footer: {
        width: "100%",
        flexDirection: "row",
        gap: 16,
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16
    },
    value: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 8,
        borderRadius: 8,
        backgroundColor: COLORS.primary[300]
    }
})