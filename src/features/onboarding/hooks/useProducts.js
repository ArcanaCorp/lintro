"use client";
import {useState} from "react";
import {useAuth} from "@/hooks/useAuth";
const EMPTY={name:"",price:""};
export function useProducts(){const {profile,profileLoading}=useAuth();const productLimit=profileLoading||!profile||profile.plan==="free"?15:Infinity;const [products,setProducts]=useState([]);const [productForm,setProductForm]=useState(EMPTY);function addProduct(){if(!productForm.name.trim()||products.length>=productLimit)return;setProducts(list=>[...list,{id:crypto.randomUUID(),name:productForm.name.trim(),price:productForm.price}]);setProductForm(EMPTY);}function removeProduct(id){setProducts(list=>list.filter(item=>item.id!==id));}return {products,productForm,productLimit,setProductForm,addProduct,removeProduct};}
