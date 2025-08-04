export type CategoryType = {
    id: string;
    name: string;
    products: {
        id: string;
        name: string;
        costPrice: number;
        salePrice: number;
        categoryId: string;
    }[]
}