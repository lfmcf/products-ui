import { useProductsStore } from "../store/products.store";

export default function Filters() {
    const { setCategory, setStock, fetch } = useProductsStore();

    return (
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <select
                onChange={(e) => {
                    setCategory(e.target.value || undefined);
                    fetch();
                }}
            >
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Food">Food</option>
            </select>

            <select
                onChange={(e) => {
                    setStock(e.target.value || undefined);
                    fetch();
                }}
            >
                <option value="">All Stock</option>
                <option value="in_stock">In Stock</option>
                <option value="low_stock">Low Stock</option>
                <option value="out_of_stock">Out of Stock</option>
            </select>
        </div>
    );
}