import { useProductsStore } from "../store/products.store";

export default function Pagination() {
    const { page, setPage, fetch, total, limit } = useProductsStore();

    const totalPages = Math.ceil(total / limit);

    return (
        <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
            <button
                disabled={page === 1}
                onClick={() => {
                    setPage(page - 1);
                    fetch();
                }}
            >
                Prev
            </button>

            <span>
                Page {page} / {totalPages}
            </span>

            <button
                disabled={page === totalPages}
                onClick={() => {
                    setPage(page + 1);
                    fetch();
                }}
            >
                Next
            </button>
        </div>
    );
}