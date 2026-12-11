"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

const EMPTY_PRODUCT = {
    name: "",
    price: "",
    imageFile: null,
};

export function useProducts() {
    const { profile, profileLoading } = useAuth();
    const productLimit =
        profileLoading || !profile || profile.plan === "free"
            ? 15
            : Infinity;

    const [products, setProducts] = useState([]);
    const [productForm, setProductForm] = useState(EMPTY_PRODUCT);

    function addProduct() {
        if (
            !productForm.name.trim() ||
            products.length >= productLimit
        ) {
            return;
        }

        setProducts((currentProducts) => [
            ...currentProducts,
            {
                id: crypto.randomUUID(),
                name: productForm.name.trim(),
                price: productForm.price,
                imageFile: productForm.imageFile,
            },
        ]);

        setProductForm(EMPTY_PRODUCT);
    }

    function removeProduct(productId) {
        setProducts((currentProducts) =>
            currentProducts.filter((product) => product.id !== productId)
        );
    }

    return {
        products,
        productForm,
        productLimit,
        setProductForm,
        addProduct,
        removeProduct,
    };
}
