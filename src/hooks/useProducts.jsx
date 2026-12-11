"use client";
import { useState } from "react"
import { useAuth } from "./useAuth";

const INITIAL_PRODUCT = {
    name: "",
    price: "",
};

export const useProducts = () => {

    const { profile } = useAuth();
    const productLimit = profile?.plan === "free" ? 15 : Infinity;

    const [products, setProducts] = useState([]);
    const [productForm, setProductForm] = useState(INITIAL_PRODUCT);

    const addProduct = () => {
        if (!productForm.name.trim()) return;
        if (products.length >= productLimit) return;

        setProducts((previous) => [
            ...previous,
            {
                id: crypto.randomUUID(),
                name: productForm.name.trim(),
                price: productForm.price,
            },
        ]);

        setProductForm(INITIAL_PRODUCT);
    };

    const removeProduct = (id) => {
        setProducts((previous) =>
            previous.filter((product) => product.id !== id)
        );
    };

    return {
        products,
        productForm,
        productLimit,
        setProductForm,
        addProduct,
        removeProduct,
    }

}