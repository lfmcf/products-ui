import { create } from "zustand";
import { fetchProducts } from "../api/products.api";
import type { Product } from "../types/product";

type State = {
    products: Product[];
    loading: boolean;
    page: number;
    limit: number;
    category?: string;
    stock_status?: string;

    total: number;

    fetch: () => Promise<void>;
    setPage: (page: number) => void;
    setCategory: (cat?: string) => void;
    setStock: (status?: string) => void;
};

export const useProductsStore = create<State>((set, get) => ({
    products: [],
    loading: false,
    page: 1,
    limit: 5,
    category: undefined,
    stock_status: undefined,
    total: 0,

    fetch: async () => {
        set({ loading: true });

        const { page, limit, category, stock_status } = get();

        const res = await fetchProducts({
            page,
            limit,
            category,
            stock_status,
        });

        set({
            products: res.data,
            total: res.total,
            loading: false,
        });
    },

    setPage: (page) => set({ page }),
    setCategory: (category) => set({ category, page: 1 }),
    setStock: (stock_status) => set({ stock_status, page: 1 }),
}));