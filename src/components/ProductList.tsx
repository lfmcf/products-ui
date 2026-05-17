import { useProductsStore } from "../store/products.store";

export default function ProductList() {
    const { products, loading } = useProductsStore();

    if (loading) return <p>Loading...</p>;

    return (
        <div style={{ display: "grid", gap: 10 }}>
            {products.map((p) => (
                <div key={p.id} style={{ border: "1px solid #ddd", padding: 10 }}>
                    <h3>{p.name}</h3>
                    <p>Category: {p.category}</p>
                    <p>Price: ${p.price}</p>
                    <p>Status: {p.stock_status}</p>
                </div>
            ))}
        </div>
    );
}