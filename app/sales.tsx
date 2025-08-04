import url from '@/api/url'
import { CustomText } from '@/components/custom-text'
import { DatePickerModal } from '@/components/date-picker'
import { Loading } from '@/components/loading'
import { Controls } from '@/components/sales-components/controls'
import { Sale } from '@/components/sales-components/sale'
import { globalStyles } from '@/style/global'
import { COLORS } from '@/theme/colors'
import { SaleType, SaleTypeByDate } from '@/types/sale'
import { AntDesign } from '@expo/vector-icons'
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Alert, FlatList, TouchableOpacity, View } from 'react-native'


export default function Sales() {
    const { id: customerId, name: customerName } = useLocalSearchParams<{ id: string, name: string }>()
    const [date, setDate] = useState(new Date())
    const [sales, setSales] = useState<SaleTypeByDate[] | null>()

    const fetchSAlesByCustomer = async () => {
        const response = await fetch(`${url}sale/pending/customer/${customerId}`)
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

    const isolateSales = (data: SaleTypeByDate[]): SaleType[] => {
        const newData: SaleType[] = []
        data.map(date => {
            date.sales.map(sale => newData.push(sale))
        })
        return newData
    }

    const payment = async (sales: SaleType[]) => {
        let allSuccess = true
        await Promise.all(sales.map(async (s) => {
            const response = await fetch(url + "sale/payment/" + s.id, {
                method: "put",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ paid: true, paymentDate: date.toISOString() })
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

    const confirmPayment = (sales: SaleType[]) => {
        Alert.alert(
            "Deseja confirmar o pagamento desta venda?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => payment(sales) }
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

    useFocusEffect(
        useCallback(() => {
            fetchSAlesByCustomer()
        }, [])
    )

    if (!sales) {
        return (
            <Loading />
        )
    }

    return (
        <View style={globalStyles.container}>
            <View style={globalStyles.header}>
                <View style={globalStyles.subHeader}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <AntDesign
                            name="arrowleft"
                            size={28}
                            color={COLORS.primary[400]}
                        />
                    </TouchableOpacity>
                    <CustomText
                        content={customerName}
                        color={COLORS.primary[100]}
                        size={24}
                    />
                </View>
                <DatePickerModal date={date} setDate={setDate} />
            </View>

            <FlatList
                contentContainerStyle={{ gap: 16 }}
                showsHorizontalScrollIndicator={false}
                style={globalStyles.list}
                data={[...sales].reverse()}
                renderItem={({ item }) => <Sale
                    sale={item}
                    handlePayment={confirmPayment}
                    handleRemove={confirmRemove}
                />}
                keyExtractor={(item, index) => index.toString()}
            />

            <Controls
                value={valueTotalSales}
                handleValue={() => confirmPayment(isolateSales(sales))}
                handlePlusPress={() => router.push(`/sell?id=${customerId}&name=${customerName}`)}
                customerId={customerId}
                customerName={customerName}
            />
        </View>
    )
}