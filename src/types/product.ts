export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock_status: StockStatus;
}