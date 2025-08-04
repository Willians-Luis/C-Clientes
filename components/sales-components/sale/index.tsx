import { TouchableOpacity, View } from "react-native";
import { styles } from "./style";
import { CustomText } from "@/components/custom-text";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SaleType, SaleTypeByDate } from "@/types/sale";
import { COLORS } from "@/theme/colors";

interface Props {
    sale: SaleTypeByDate;
    handlePayment: (value: SaleType[]) => void;
    handleRemove: (value: SaleType) => void;
}

export function Sale({ sale, handlePayment, handleRemove }: Props) {
    const valueTotalByDate = () => {
        let value = 0
        sale.sales.map((s) => {
            value += s.salePrice * s.quantity
        })
        return value
    }

    return (
        <View style={styles.container}>
            <View style={styles.title}>
                <CustomText
                    content={sale.date}
                    size={14}
                    color={COLORS.primary[300]}
                />
            </View>
            {sale.sales.map((e, index) => <View style={styles.body} key={e.id || index}>
                <View style={[styles.row, { width: "55%" }]}>
                    <CustomText
                        content={`${e.quantity}`}
                        size={16}
                        color={COLORS.primary[100]}
                    />

                    <CustomText
                        content={e.productName}
                        size={16}
                        color={COLORS.primary[100]}
                    />
                </View>

                <View style={styles.row}>
                    <TouchableOpacity style={styles.touchable} onPress={() => handlePayment([e])}>
                        <CustomText
                            content={(e.quantity * e.salePrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            size={16}
                            color={COLORS.primary[100]}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => handleRemove(e)}>
                        <MaterialCommunityIcons name="delete-outline" size={30} color={COLORS.details.red} />
                    </TouchableOpacity>
                </View>
            </View>)}
            <View style={styles.footer}>
                <View style={styles.footer2}>
                    <TouchableOpacity style={styles.touchable} onPress={() => handlePayment(sale.sales)}>
                        <CustomText
                            content="Pagar Vários"
                            size={14}
                            color={COLORS.primary[100]}
                        />
                    </TouchableOpacity>
                    <CustomText
                        content={valueTotalByDate().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        size={14}
                        color={COLORS.primary[100]}
                    />
                </View>
            </View>
        </View>
    )
}