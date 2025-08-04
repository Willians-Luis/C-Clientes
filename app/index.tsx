import { CustomerType } from "@/types/customer"
import { View, FlatList } from "react-native"
import { Customer } from "@/components/customer"
import url from "@/api/url"
import { Loading } from "@/components/loading"
import { COLORS } from "@/theme/colors"
import { CustomText } from "@/components/custom-text"
import { useEffect, useState } from "react"
import { globalStyles } from "@/style/global"


export default function Customers() {
    const [customers, setCustomers] = useState<CustomerType[] | null>()

    const fetchCustomers = async () => {
        const response = await fetch(url + "customer")
        if (!response.ok) {
            setCustomers(null)
            return
        }
        const data: CustomerType[] = await response.json()
        setCustomers(data)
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
            <View style={[globalStyles.header, {justifyContent: "center"}]}>
                <CustomText
                    content="Clientes"
                    color={COLORS.primary[100]}
                    size={24}
                />
            </View>
            <FlatList
                contentContainerStyle={{ gap: 16 }}
                style={globalStyles.list}
                data={customers}
                renderItem={({ item }) => <Customer customer={item} />}
            />
        </View>
    )
}