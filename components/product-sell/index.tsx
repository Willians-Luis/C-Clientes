import { ProductType } from "@/types/product"
import { TouchableOpacity, View } from "react-native"
import { styles } from "./style"
import { AntDesign } from "@expo/vector-icons"
import { CustomText } from "../custom-text"
import { COLORS } from "@/theme/colors"
import { CategoryType } from "@/types/category"

interface Props {
    category: CategoryType;
    handleButtonMore: (value: ProductType, categoryName: string) => void;
    handleButtonLess: (value: ProductType) => void;
    markProduct: (value: string) => number | null;
}

export function ProductSell({ category, handleButtonMore, handleButtonLess, markProduct }: Props) {
    return (
        <View style={styles.container}>
            <View style={styles.title}>
                <CustomText
                    content={category.name}
                    size={16}
                    color={COLORS.primary[300]}
                />
            </View>

            {category.products.map((product, index) => <View
                style={[styles.product, {
                    backgroundColor: markProduct(product.id) ? COLORS.details.green : COLORS.primary[300]
                }]}
                key={product.id || index}
            >
                <View style={styles.containerName}>
                    <CustomText
                        content={product.name}
                        color={COLORS.primary[100]}
                        size={16}
                    />
                </View>

                <CustomText
                    content={product.salePrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    size={16}
                    color={COLORS.primary[100]}
                />

                <View style={styles.buttons}>
                    <TouchableOpacity style={styles.button} onPress={() => handleButtonLess(product)}>
                        <AntDesign name="minus" size={24} color={COLORS.primary[100]} />
                    </TouchableOpacity>

                    {<CustomText
                        content={markProduct(product.id) ? String(markProduct(product.id)) : "0"}
                        size={16}
                        color={COLORS.primary[100]}
                    />}

                    <TouchableOpacity style={styles.button} onPress={() => handleButtonMore(product, category.name)}>
                        <AntDesign name="plus" size={24} color={COLORS.primary[100]} />
                    </TouchableOpacity>
                </View>
            </View>)}
        </View>
    )
}