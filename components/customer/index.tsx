import { TouchableOpacity, View } from "react-native";
import { styles } from "./style";
import { CustomerType } from "@/types/customer";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SaleTypeByDate } from "@/types/sale";
import { CustomText } from "../custom-text";
import { router, useFocusEffect } from "expo-router";
import { COLORS } from "@/theme/colors";
import url from "@/api/url";
import { Loading } from "../loading";


interface Props {
    customer: CustomerType;
}

export function Customer({ customer }: Props) {
    const [sales, setSales] = useState<SaleTypeByDate[] | null>()

    const fetchSAlesByCustomer = async () => {
        const response = await fetch(`${url}sale/pending/customer/${customer.id}`)
        if (!response.ok) {
            setSales(null)
            return
        }
        const data: SaleTypeByDate[] = await response.json()
        setSales(data)
    }


    const valueTotalSales = useMemo(() => {
        let value = 0
        if (sales) {
            sales.map(d => {
                value += d.sales.reduce((acc, sale) => acc + sale.quantity * sale.salePrice, 0)
            })
        }
        return value
    }, [sales])

    useEffect(() => {
        fetchSAlesByCustomer()
    }, [])

    useFocusEffect(useCallback(() => {
        fetchSAlesByCustomer()
    }, []))

    if (!sales) {
        return (
            <Loading />
        )
    }

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => router.navigate(`/sales?id=${customer.id}&name=${customer.name}`)}
        >
            <CustomText content={customer.name} color={COLORS.primary[100]} />
            <View style={styles.valueContainer}>
                <CustomText
                    content={valueTotalSales.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    color={valueTotalSales > 0 ? COLORS.details.red : COLORS.primary[100]}
                />
            </View>
        </TouchableOpacity>

    )
}