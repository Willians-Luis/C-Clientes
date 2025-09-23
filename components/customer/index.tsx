import { Alert, TouchableOpacity, View } from "react-native";
import { styles } from "./style";
import { CustomerType } from "@/types/customer";
import { useCallback, useEffect, useMemo, useState } from "react";
import { SaleTypeByDate } from "@/types/sale";
import { CustomText } from "../custom-text";
import { router, useFocusEffect } from "expo-router";
import { COLORS } from "@/theme/colors";
import url from "@/api/url";
import { Loading } from "../loading";
import { AntDesign, MaterialCommunityIcons } from "@expo/vector-icons";
import { CustomerModal } from "../customer-add";


interface Props {
    customer: CustomerType;
    reloadCustomers: () => void;
}

export function Customer({ customer, reloadCustomers }: Props) {
    const [sales, setSales] = useState<SaleTypeByDate[] | null>()
    const [isVisible, setIsVisisble] = useState(false)

    const fetchSAlesByCustomer = async () => {
        const response = await fetch(`${url}sale/pending/customer/${customer.id}`)
        if (!response.ok) {
            setSales(null)
            return
        }
        const data: SaleTypeByDate[] = await response.json()
        setSales(data)
    }

    const edit = async (customer: CustomerType) => {
        console.log(customer)
        try {
            const response = await fetch(url + "customer/" + customer.id, {
                method: "put",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customer)
            })

            if (!response.ok) {
                Alert.alert("Algo deu errado!")
                return
            }

            reloadCustomers()
            Alert.alert("Sucesso")
        } catch (error) {
            Alert.alert("Algo deu errado!")
        }
    }

    const remove = async (customer: CustomerType) => {
        const response = await fetch(url + "customer/" + customer.id, {
            method: 'DELETE',
        })
        if (!response.ok) {
            Alert.alert("Algo deu errado ou o cliente tem compras registradas!")
            return
        }
        reloadCustomers()
        Alert.alert("Sucesso")
    }

    const confirmEdit = (customer: CustomerType) => {
        Alert.alert(
            "Deseja editar este cliente?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => edit(customer) }
            ]
        )
    }

    const confirmRemove = (customer: CustomerType) => {
        Alert.alert(
            "Deseja remover este cliente?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => remove(customer) }
            ]
        )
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
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.containerCustomer}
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
            <TouchableOpacity onPress={() => setIsVisisble(true)}>
                <AntDesign name="edit" size={24} color={COLORS.primary[300]} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => confirmRemove(customer)}>
                <MaterialCommunityIcons name="delete-outline" size={26} color={COLORS.details.red} />
            </TouchableOpacity>

            <CustomerModal
                isVisible={isVisible}
                onClose={() => setIsVisisble(false)}
                customerToEdit={customer}
                onSave={confirmEdit}
            />
        </View>
    )
}