import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const customerStyles = StyleSheet.create({
    inputContainer: {
        flexDirection: "row",
        borderRadius: 8,
        width: "100%",
        paddingHorizontal: 16,
        paddingVertical: 8
    },
    inputSubContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 2,
        width: "100%",
        padding: 4,
        borderRadius: 8,
        gap: 8,
        borderColor: COLORS.primary[300]
    },
    input: {
        flex: 1,
        borderWidth: 0,
        color: COLORS.primary[300]
    },
    touchable: {
        borderRadius: 8,
        padding: 8,
        backgroundColor: COLORS.details.blue,
        marginBottom: 8
    },
    textContainer: {
        borderWidth: 2,
        borderRadius: 8,
        flex: 1
    }
})