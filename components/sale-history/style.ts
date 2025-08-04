import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        gap: 8
    },
    title: {
        borderBottomWidth: 1,
        borderLeftWidth: 1,
        borderRadius: 8,
        padding: 4,
        borderColor: COLORS.primary[300]
    },
    body: {
        borderWidth: 1,
        padding: 8,
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: COLORS.primary[300],
    },
    touchable: {
        padding: 4,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        backgroundColor: COLORS.details.green
    },
    row: {
        gap: 8,
        alignItems: "center",
        flexDirection: "row"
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