import url from "@/api/url"
import { CustomText } from "@/components/custom-text"
import { Loading } from "@/components/loading"
import { SaleHistory } from "@/components/sale-history"
import { globalStyles } from "@/style/global"
import { COLORS } from "@/theme/colors"
import { SaleType, SaleTypeByDate } from "@/types/sale"
import { AntDesign } from "@expo/vector-icons"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { Alert, FlatList, TouchableOpacity, View } from "react-native"

export default function SalesHistory() {
    const { id: customerId, name: customerName } = useLocalSearchParams<{ id: string, name: string }>()
    const [sales, setSales] = useState<SaleTypeByDate[] | null>()

    const fetchSAlesByCustomer = async () => {
        const response = await fetch(`${url}sale/paid/customer/${customerId}`)
        if (!response.ok) {
            setSales(null)
            return
        }
        const data: SaleTypeByDate[] = await response.json()
        setSales(data)
    }

    const restore = async (sales: SaleType[]) => {
        let allSuccess = true
        await Promise.all(sales.map(async (s) => {
            const response = await fetch(url + "sale/payment/" + s.id, {
                method: "put",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ paid: false, paymentDate: "" })
            })
            if (!response.ok) {
                allSuccess = false
            }
        }))
        if (!allSuccess) {
            Alert.alert("Algo deu errado!")
            return
        }
        fetchSAlesByCustomer()
        Alert.alert("Sucesso")
    }

    const remove = async (sale: SaleType) => {
        const response = await fetch(url + "sale/" + sale.id, {
            method: 'DELETE',
        })
        if (!response.ok) {
            Alert.alert("Algo deu errado!")
            return
        }
        fetchSAlesByCustomer()
        Alert.alert("Sucesso")
    }


    const confirmRestore = (sales: SaleType[]) => {
        Alert.alert(
            "Deseja restaurar esta venda?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => restore(sales) }
            ]
        )
    }

    const confirmRemove = (sale: SaleType) => {
        Alert.alert(
            "Deseja remover esta venda?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => remove(sale) }
            ]
        )
    }

    useEffect(() => {
        fetchSAlesByCustomer()
    }, [])

    if (!sales) {
        return (
            <Loading />
        )
    }

    return (
        <View style={globalStyles.container}>
            <View style={globalStyles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <AntDesign
                        name="arrowleft"
                        size={28}
                        color={COLORS.primary[400]}
                    />
                </TouchableOpacity>
                <View style={{ alignItems: "center" }}>
                    <CustomText
                        content="Histórico de vendas"
                        color={COLORS.primary[100]}
                        size={24}
                    />
                    <CustomText
                        content={customerName}
                        color={COLORS.primary[100]}
                        size={18}
                    />
                </View>
                <View></View>
            </View>

            <FlatList
                contentContainerStyle={{ gap: 8 }}
                showsHorizontalScrollIndicator={false}
                style={globalStyles.list}
                data={[...sales].reverse()}
                renderItem={({ item }) => <SaleHistory
                    sale={item}
                    handleRestore={confirmRestore}
                    handleRemove={confirmRemove}
                />}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    )
}