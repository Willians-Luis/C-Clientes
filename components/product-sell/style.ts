import { COLORS } from "@/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        //borderRadius: 8,
        //marginLeft: 5,
        gap: 8
    },
    title: {
        borderBottomWidth: 1,
        borderLeftWidth: 1,
        borderRadius: 8,
        padding: 4,
        borderColor: COLORS.primary[300]
    },
    product: {
        padding: 8,
        borderRadius: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    containerName: {
        width: "40%"
    },
    buttons: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16
    },
    button: {
        borderRadius: 8,
        padding: 4,
        backgroundColor: COLORS.primary[400]
    },
}) 