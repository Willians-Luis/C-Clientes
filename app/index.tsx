import { CustomerType } from "@/types/customer"
import { View, FlatList, TextInput, TouchableOpacity, Alert } from "react-native"
import { Customer } from "@/components/customer"
import url from "@/api/url"
import { Loading } from "@/components/loading"
import { COLORS } from "@/theme/colors"
import { CustomText } from "@/components/custom-text"
import { useEffect, useState } from "react"
import { globalStyles } from "@/style/global"
import { Feather } from "@expo/vector-icons"
import { customerStyles } from "@/style/customer"
import { CustomerModal } from "@/components/customer-add"


export default function Customers() {
    const [customers, setCustomers] = useState<CustomerType[] | null>()
    const [customersFiltered, setCustomersFiltered] = useState<CustomerType[] | null>()
    const [isVisible, setIsVisisble] = useState(false)

    const fetchCustomers = async () => {
        const response = await fetch(url + "customer")
        if (!response.ok) {
            setCustomers(null)
            return
        }
        const data: CustomerType[] = await response.json()
        setCustomers(data)
        setCustomersFiltered(data)
    }

    const createCustomer = async (customer: CustomerType) => {
        try {
            const response = await fetch(url + "customer", {
                method: "post",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customer)
            })

            if (!response.ok) {
                Alert.alert("Algo deu errado!")
                return
            }

            fetchCustomers()
            Alert.alert("Sucesso!")
        } catch (error) {
            Alert.alert("Algo deu errado!")
        }
    }

    const confirmCreate = (customer: CustomerType) => {
        Alert.alert(
            "Deseja criar este cliente?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => createCustomer(customer) }
            ]
        )
    }

    const handleFilterCustomer = (name: string) => {
        if (customers) {
            const filtered = customers.filter(c =>
                c.name.toLowerCase().includes(name.toLowerCase())
            )
            setCustomersFiltered(filtered)
        }
    }

    useEffect(() => {
        fetchCustomers()
    }, [])

    if (!customers) {
        return (
            <Loading />
        )
    }

    return (
        <View style={globalStyles.container}>
            <View style={[globalStyles.header, { justifyContent: "center" }]}>
                <CustomText
                    content="Clientes"
                    color={COLORS.primary[100]}
                    size={24}
                />
            </View>

            <View style={customerStyles.inputContainer}>
                <View style={customerStyles.inputSubContainer}>
                    <Feather name="search" size={18} color={COLORS.details.blue} />
                    <TextInput
                        placeholder="Pesquise um cliente"
                        placeholderTextColor={COLORS.details.blue}
                        style={customerStyles.input}
                        underlineColorAndroid="transparent"
                        onChangeText={handleFilterCustomer}
                    />
                </View>
            </View>

            <FlatList
                contentContainerStyle={{ gap: 16 }}
                style={globalStyles.list}
                data={customersFiltered}
                renderItem={({ item }) => <Customer customer={item} reloadCustomers={fetchCustomers} />}
            />

            <TouchableOpacity style={customerStyles.touchable} onPress={() => setIsVisisble(true)}>
                <Feather name="plus" size={24} color={COLORS.primary[100]} />
            </TouchableOpacity>

            <CustomerModal
                isVisible={isVisible}
                onClose={() => setIsVisisble(false)}
                onSave={confirmCreate}
                customerToEdit={null}
            />
        </View>
    )
}