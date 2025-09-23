import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        backgroundColor: COLORS.primary[100]
    },
    header: {
        width: "100%",
        padding: 16,
        paddingTop: 46,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: COLORS.primary[300]
    },
    subHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16
    },
    list: {
        width: "100%",
        paddingHorizontal: 16,
        marginBottom: 8
    },
})