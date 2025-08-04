import React, { useState } from "react";
import { Platform, TouchableOpacity, View } from "react-native";
import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { CustomText } from "../custom-text";
import { styles } from "./style";
import { COLORS } from "@/theme/colors";

interface Props {
    date: Date;
    setDate: (value: Date) => void;
}

export function DatePickerModal({ date, setDate }: Props) {
    const [show, setShow] = useState<boolean>(false)

    const onChange = (
        event: DateTimePickerEvent,
        selectedDate?: Date
    ) => {
        const currentDate = selectedDate || date
        setShow(Platform.OS === "ios")
        setDate(currentDate)
    }

    const showDatePicker = () => {
        setShow(true)
    }

    return (
        <View>
            <TouchableOpacity onPress={showDatePicker} style={styles.touchable}>
                <CustomText 
                    content={date.toLocaleDateString()} 
                    size={16}
                    color={COLORS.primary[100]}
                />
            </TouchableOpacity>

            {show && (
                <DateTimePicker
                    value={date} // Data inicial
                    mode="date" // Modo: 'date', 'time' ou 'datetime'
                    display={Platform.OS === "ios" ? "spinner" : "default"} // Estilo de exibição
                    onChange={onChange} // Função chamada quando a data é alterada
                />
            )}
        </View>
    )
}