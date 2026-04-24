import { createContext, useState, useEffect } from "react";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await fetch("https://dummyjson.com/products?limit=30");
                const data = await res.json();
                setProducts(data.products);

                const uniqueCategories = [
                    ...new Set(data.products.map((p) => p.category)),
                ];
                setCategories(uniqueCategories);
            } catch {
                setError("Failed to fetch products");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <DataContext.Provider value={{ products, categories, loading, error }}>
            {children}
        </DataContext.Provider>
    );
};

export { DataContext };