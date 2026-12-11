import Input from "@/components/ui/Input/Input";
import { IconBrandWhatsapp, IconLink, IconCheck, IconBuildingStore, IconTrash, IconPackage, IconSparkles, IconPalette } from "@tabler/icons-react";
import styles from "./Onboarding.module.css";
import StepProduct from "./StepProduct";

export default function Steps ({  step, formData, pageType, onChoosePage, onChangeInput }) {

    return (
        <>
            
            {step === 0 && (
                <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                    <div className={styles.typeGrid}>
                        <button type="button" className={`${styles.typeCard} ${pageType === "landing" ? styles.selected : ""}`} onClick={() => onChoosePage("landing")}>
                            <div className={styles.typeIcon}><IconLink size={26} /></div>
                            <div className={styles.typeCardText}>
                                <strong>Landing page</strong>
                                <span>Una página para mostrar tu marca, enlaces y servicios.</span>
                            </div>
                            <span className={styles.radio}>{pageType === "landing" && <IconCheck size={14} />}</span>
                        </button>
                    
                        <button type="button" className={`${styles.typeCard} ${pageType === "ecommerce" ? styles.selected : ""}`} onClick={() => onChoosePage("ecommerce")}>
                            <div className={styles.typeIcon}><IconBuildingStore size={26} /></div>
                    
                            <div className={styles.typeCardText}>
                                <strong>Catálogo ecommerce</strong>
                                <span>Muestra tus productos y recibe pedidos por WhatsApp.</span>
                            </div>
                    
                            <span className={styles.radio}>{pageType === "ecommerce" && <IconCheck size={14} />}</span>
                        </button>
                    </div>
                    <div className={styles.slugField}>
                        <Input id="slug" name="slug" label="Tu enlace personalizado" placeholder="mi-tienda" value={formData.slug} onChange={(e) => onChangeInput(e)} required/>
                        <span className={styles.slugPreview}>lintro.link/{formData.slug || "tu-marca"}</span>
                    </div>
                </div>
            )}

            {step === 1 && (
                <div className={styles.fieldsGrid}>
                    <Input id="brandName" name="brandName" label="Nombre de tu marca" placeholder="Ej. Mi Tienda" value={formData.brandName} onChange={(e) => onChangeInput(e)} required/>

                    <div className={styles.fullField}>
                        <label htmlFor="description">Descripción de tu marca</label>
                        <textarea id="description" name="description" className={styles.textarea} placeholder="Cuéntales a tus visitantes qué hace especial a tu negocio..." value={formData.description} onChange={(e) => onChangeInput(e)} rows={4}/>
                    </div>

                    <Input id="logoUrl" label="URL del logo (opcional)" placeholder="https://..." value={formData.logoUrl} onChange={(e) => onChangeInput(e)}/>
                </div>
            )}

            {step === 2 && (
                <div className={styles.fieldsGrid}>
                    <Input id="whatsapp" name="whatsapp" label="Número de WhatsApp" placeholder="51987654321" value={formData.whatsapp} onChange={(e) => onChangeInput(e)} icon={<IconBrandWhatsapp size={19} />}/>
                    <Input id="email" name="email" label="Correo de contacto" type="email" placeholder="hola@tumarca.com" value={formData.email} onChange={(e) => onChangeInput(e)}/>
                    <Input id="instagram" name="instagram" label="Instagram" placeholder="https://instagram.com/tumarca" value={formData.instagram} onChange={(e) => onChangeInput(e)}/>
                    <Input id="website" name="website" label="Sitio web (opcional)" placeholder="https://tumarca.com" value={formData.website} onChange={(e) => onChangeInput(e)}/>
                </div>
            )}

            {step === 3 && (
                pageType === 'ecommerce' ? (
                    <StepProduct/>
                ) : (
                    <div className={styles.fieldsGrid}>
                        <Input id="title" name="title" label="Título principal" placeholder="Todo lo que necesitas, en un solo lugar." value={formData.title} onChange={(e) => onChangeInput(e)}/>
                        <div className={styles.fullField}>
                            <label htmlFor="subtitle">Texto de presentación</label>
                            <textarea id="subtitle" name="subtitle" className={styles.textarea} placeholder="Describe brevemente tu negocio..." value={formData.subtitle} onChange={(e) => onChangeInput(e)} rows={3}/>
                        </div>
                        <Input id="buttonText" name="buttonText" label="Texto del botón" placeholder="Contáctanos" value={formData.buttonText} onChange={(e) => onChangeInput(e)}/>
                        <Input id="buttonUrl" name="buttonUrl" label="Enlace del botón" placeholder="https://..." value={formData.buttonUrl} onChange={(e) => onChangeInput(e)}/>
                    </div>
                )
            )}

            {step === 4 && (
                <div className={styles.designStep}>
                    <div className={styles.designOption}>
                        <div className={styles.designIcon}><IconPalette size={22} /></div>
                        <div>
                            <strong>Color principal</strong>
                            <span>Elige el color que representa tu marca.</span>
                        </div>
                    </div>

                    <div className={styles.colorPicker}>
                        <input type="color" name="primaryColor" value={formData.primaryColor} onChange={(e) => onChangeInput(e)} aria-label="Color principal"/>
                        <span>{formData.primaryColor.toUpperCase()}</span>
                    </div>

                    <div className={styles.designOption}>
                        <div className={styles.designIcon}><IconSparkles size={22} /></div>
                        <div>
                            <strong>Tu página está tomando forma</strong>
                            <span>Podrás seguir personalizando tu diseño después de crearla.</span>
                        </div>
                    </div>

                    <div className={styles.reviewCard}>
                        <div className={styles.reviewHeader}>
                            <span className={styles.reviewDot} />
                            Vista previa de tu página
                        </div>

                        <div className={styles.reviewContent}>
                            <div className={styles.reviewAvatar} style={{backgroundColor: formData.primaryColor}}>{formData.brandName?.charAt(0)?.toUpperCase() || "L"}</div>
                            <strong>{formData.brandName || "Nombre de tu marca"}</strong>
                            <span>{formData.description || "Tu descripción aparecerá aquí."}</span>
                            <div className={styles.reviewButton} style={{backgroundColor: formData.primaryColor}}>
                                {pageType === "ecommerce" ? "Ver catálogo" : formData.buttonText || "Contáctanos"}
                            </div>
                            <small>lintro.link/{formData.slug || "tu-marca"}</small>
                        </div>
                    </div>
                </div>
            )}

        </>
    )
}