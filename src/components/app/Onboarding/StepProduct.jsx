import { useProducts } from "@/hooks/useProducts"
import { IconPackage, IconPlus, IconTrash } from "@tabler/icons-react";
import styles from '@/components/app/Onboarding/Onboarding.module.css';
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";

export default function StepProduct () {

    const { products, productForm, productLimit, setProductForm, addProduct, removeProduct } = useProducts();

    return (
        <div className={styles.productStep}>
            <div className={styles.productLimit}>
                <div>
                    <strong>Productos de tu catálogo</strong>
                    <span>{products.length} de {productLimit} productos</span>
                </div>

                <div className={styles.limitTrack}>
                    <span style={{width: `${Math.min((products.length / productLimit) * 100, 100)}%`}}/>
                </div>
            </div>

                        <div className={styles.productForm}>
                            <Input
                                id="productName"
                                label="Nombre del producto"
                                placeholder="Ej. Camiseta básica"
                                value={productForm.name}
                                onChange={(value) =>
                                    setProductForm((previous) => ({
                                        ...previous,
                                        name: value,
                                    }))
                                }
                            />

                            <Input
                                id="productPrice"
                                label="Precio (S/)"
                                type="number"
                                min="0"
                                placeholder="49.90"
                                value={productForm.price}
                                onChange={(value) =>
                                    setProductForm((previous) => ({
                                        ...previous,
                                        price: value,
                                    }))
                                }
                            />

                            <Button
                                type="button"
                                variant="secondary"
                                size="lg"
                                leftIcon={<IconPlus size={18} />}
                                onClick={addProduct}
                                disabled={
                                    !productForm.name.trim() ||
                                    products.length >= productLimit
                                }
                            >
                                Agregar
                            </Button>
                        </div>

                        {products.length > 0 ? (
                            <div className={styles.productList}>
                                {products.map((product) => (
                                    <div key={product.id} className={styles.productItem}>
                                        <div className={styles.productPlaceholder}><IconPackage size={20} /></div>
                                        <div className={styles.productInfo}>
                                            <strong>{product.name}</strong>
                                            <span>{product.price ? `S/ ${Number(product.price).toFixed(2)}` : "Precio por definir"}</span>
                                        </div>
                                        <button type="button" className={styles.removeProduct} onClick={() => removeProduct(product.id)} aria-label={`Eliminar ${product.name}`}><IconTrash size={18} /></button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className={styles.emptyProducts}>
                                <IconPackage size={30} />
                                <strong>Aún no tienes productos</strong>
                                <span>Agrega tu primer producto para comenzar tu catálogo.</span>
                            </div>
                        )}

                        <p className={styles.helperText}>Puedes agregar imágenes y descripciones desde el administrador de productos.</p>
                    </div>
    )
}