import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        gap: 8
    },
    body: {
        padding: 8,
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: COLORS.primary[300]
    },
    touchable: {
        gap: 8,
        padding: 4,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        backgroundColor: COLORS.details.green
    },
    row: {
        gap: 16,
        alignItems: "center",
        flexDirection: "row"
    },
    title: {
        borderBottomWidth: 1,
        borderLeftWidth: 1,
        borderRadius: 8,
        padding: 4,
        borderColor: COLORS.primary[300]
    },
    footer: {
        alignItems: "flex-end",
    },
    footer2: {
        backgroundColor: COLORS.primary[300],
        padding: 4,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    }
}) 