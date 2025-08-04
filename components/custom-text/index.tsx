import { COLORS } from "@/theme/colors";
import { Text } from "react-native";


interface Props {
    content: string;
    size?: 12 | 14 | 16 | 18 | 24;
    color?: string;
}

export function CustomText({ content, size = 18, color = COLORS.primary[300] }: Props) {
    return (
        <Text style={{fontSize: size, color: color}}>
            {content}
        </Text>
    )
}