import { TouchableOpacity, View } from "react-native"
import { styles } from "./style"
import { CustomText } from "@/components/custom-text"
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons"
import { COLORS } from "@/theme/colors"
import { router } from "expo-router"


interface Props {
    value: number;
    handleValue: () => void;
    handlePlusPress: () => void;
    customerId: string;
    customerName: string;
}

export function Controls({ value, handleValue, handlePlusPress, customerId, customerName }: Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push(`/sales-history?id=${customerId}&name=${customerName}`)}
            >
                <MaterialCommunityIcons name="history" size={24} color={COLORS.primary[100]} />
            </TouchableOpacity>

            <View style={styles.payButtonContainer}>
                <CustomText
                    content={`Total: ${value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`} 
                    size={16}
                    color={COLORS.primary[100]}
                />
                <TouchableOpacity style={styles.payButton} onPress={handleValue}>
                    <CustomText
                        content={`Pagar Total`} 
                        size={16}
                        color={COLORS.primary[100]}
                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handlePlusPress}>
                <Feather name="plus" size={24} color={COLORS.primary[100]} />
            </TouchableOpacity>
        </View>
    )
}