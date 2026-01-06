import { useEffect, useState } from "react";
import { Circles } from "react-loader-spinner";
import ProductTile from "../components/product-tile";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    async function fetchListOfProducts() {
        try {
        setLoading(true);
        const resp = await fetch("https://fakestoreapi.com/products");
        const data = await resp.json();

        if (data) {
            setProducts(data);
            setLoading(false);
        }
        } catch (e) {
        console.log(e);
        setLoading(false);
        }
    }

    useEffect(() => {
        fetchListOfProducts();
    }, []);

    return (
        <main className="min-h-screen bg-slate-100">
        {loading ? (
            <div className="flex items-center justify-center h-[70vh]">
            <Circles height="80" width="80" color="#0f172a" />
            </div>
        ) : (
            <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products && products.length
                ? products.map((productItem) => (
                    <ProductTile
                        key={productItem.id}
                        product={productItem}
                    />
                    ))
                : null}
            </div>
            </div>
        )}
        </main>
    );
}
