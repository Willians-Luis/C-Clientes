import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center"
,        flexDirection: "row",
        padding: 16,
        paddingTop: 0
    },
    payButtonContainer: {
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        padding: 4,
        backgroundColor: COLORS.primary[300]
    },
    payButton: {
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: 6,
        backgroundColor: COLORS.details.green
    },
    button: {
        borderRadius: 8,
        padding: 8,
        backgroundColor: COLORS.details.blue
    }
}) 