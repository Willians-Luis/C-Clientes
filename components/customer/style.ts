import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        borderRadius: 8,
        flex: 1
    },
    containerCustomer: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 16,
        backgroundColor: COLORS.primary[300],
        borderRadius: 8,
        width: "80%"
    },
    valueContainer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 8,
    },
}) 