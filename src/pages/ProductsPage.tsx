import { useEffect } from "react";
import { useProductsStore } from "../store/products.store";
import ProductList from "../components/ProductList";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

export default function ProductsPage() {
    const { fetch } = useProductsStore();

    useEffect(() => {
        fetch();
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <h1>Products</h1>

            <Filters />
            <ProductList />
            <Pagination />
        </div>
    );
}