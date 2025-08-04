import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        justifyContent: "space-between",
        flexDirection: "row",
        padding: 16,
        paddingTop: 0
    },
    payButton: {
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: 8,
        backgroundColor: COLORS.details.green
    },
    button: {
        borderRadius: 8,
        padding: 8,
        backgroundColor: COLORS.primary[400]
    }
}) 