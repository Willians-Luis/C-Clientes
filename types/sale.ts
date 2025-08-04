export type SaleType = {
    id?: string;
    customerId: string;
    productId: string;
    productName: string;
    salePrice: number;
    quantity: number;
    saleDate: string;
    paymentDate: string | null;
    paid: boolean;
}

export type SaleTypeByDate = {
    date: string;
    sales: SaleType[];
}