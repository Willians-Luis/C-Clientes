import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 16,
        backgroundColor: COLORS.primary[300],
        borderRadius: 8
    },
    valueContainer: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 8,
        paddingHorizontal: 4,
    },
    current: {
        backgroundColor: COLORS.details.green,
        borderWidth: 2,
        borderColor: COLORS.details.green,
        marginBottom: 8,
    }
}) 