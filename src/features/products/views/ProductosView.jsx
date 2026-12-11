import Card from "@/components/Card";
import {getProducts} from "../services/productsService";
export default async function ProductosView(){const products=await getProducts();return <section className="stack"><header><h1>Productos</h1><p>Administra los productos de tu catálogo.</p></header><Card><p>{products.length?`Tienes ${products.length} productos registrados.`:"Todavía no tienes productos registrados."}</p></Card></section>;}
