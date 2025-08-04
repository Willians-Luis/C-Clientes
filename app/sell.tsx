import url from "@/api/url"
import { CustomText } from "@/components/custom-text"
import { DatePickerModal } from "@/components/date-picker"
import { Loading } from "@/components/loading"
import { ProductSell } from "@/components/product-sell"
import { globalStyles } from "@/style/global"
import { sellStyles } from "@/style/sell"
import { COLORS } from "@/theme/colors"
import { CategoryType } from "@/types/category"
import { ProductType } from "@/types/product"
import { SaleType } from "@/types/sale"
import { AntDesign } from "@expo/vector-icons"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useMemo, useState } from "react"
import { Alert, FlatList, TouchableOpacity, View } from "react-native"

export default function Sell() {
    const { id: customerId, name: customerName } = useLocalSearchParams<{ id: string, name: string }>()
    const [categories, setCategories] = useState<CategoryType[] | null>()
    const [cart, setCart] = useState<SaleType[]>([])
    const [date, setDate] = useState(new Date())

    const cartValue = useMemo<number>(() => {
        let value = 0
        cart.map(p => {
            value += p.salePrice * p.quantity
        })
        return value
    }, [cart])

    const fetchCategories = async () => {
        const response = await fetch(url + "categoriesAndProducts")
        if (!response.ok) {
            setCategories(null)
            return
        }
        const data: CategoryType[] = await response.json()
        setCategories(data)
    }


    const confirmSale = () => {
        Alert.alert(
            "Deseja salvar estas vendas?",
            "",
            [
                { text: "Cancelar" },
                { text: "OK", onPress: () => createSale() }
            ]
        )
    }

    const createSale = async () => {
        try {
            let allSuccess = true

            for (let c of cart) {
                c.saleDate = date.toISOString()
                const response = await fetch(url + "sale", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(c)
                })
                if (!response.ok) {
                    allSuccess = false
                    break
                }
            }
            if (allSuccess) {
                Alert.alert("Sucesso!", "", [{ text: "OK", onPress: () => router.back() }])
            }
        } catch (error) {
            Alert.alert("Algo deu errado!")
        }
    }

    const handleIncreaseCart = (product: ProductType, categoryName: string) => {
        const existingSale = cart.find(e => e.productId === product.id)
        if (existingSale) {
            const updatedCart = cart.map(e =>
                e.productId === product.id ? { ...e, quantity: e.quantity + 1 } : e
            )
            setCart(updatedCart)
        } else {
            const newSale: SaleType = {
                customerId: customerId,
                productId: product.id,
                salePrice: product.salePrice,
                quantity: 1,
                productName: `${categoryName} - ${product.name}`,
                saleDate: date.toISOString(),
                paid: false,
                paymentDate: ""
            }
            setCart([...cart, newSale])
        }
    }

    const handleDecreaseCart = (product: ProductType) => {
        const existingSale = cart.find(e => e.productId === product.id)
        if (existingSale) {
            if (existingSale.quantity > 1) {
                const updatedCart = cart.map(e =>
                    e.productId === product.id ? { ...e, quantity: e.quantity - 1 } : e
                )
                setCart(updatedCart)
            } else {
                const updatedCart = cart.filter(e => e.productId !== product.id)
                setCart(updatedCart)
            }
        }
    }

    const markProduct = (productId: string): number | null => {
        const selectedProduct = cart.find(p => p.productId === productId)
        if (selectedProduct) {
            return selectedProduct.quantity
        }
        return null
    }

    useEffect(() => {
        fetchCategories()
    }, [])

    if (!categories) {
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
                showsVerticalScrollIndicator={false}
                style={globalStyles.list}
                data={categories}
                renderItem={({ item }) => (
                    <ProductSell
                        category={item}
                        handleButtonMore={handleIncreaseCart}
                        handleButtonLess={handleDecreaseCart}
                        markProduct={markProduct}
                    />)}
            />

            {cart.length > 0 && <View style={sellStyles.footer}>
                <View style={sellStyles.value}>
                    <CustomText
                        content={`Total: ${cartValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`}
                        color={COLORS.primary[100]}
                    />
                </View>
                <TouchableOpacity style={sellStyles.touchable} onPress={confirmSale}>
                    <CustomText
                        content={"Confirmar"}
                        color={COLORS.primary[100]}
                    />
                </TouchableOpacity>
            </View>}
        </View>
    )
}

