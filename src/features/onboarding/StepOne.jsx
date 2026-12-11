import Input from "@/components/ui/Input/Input";
import { IconBuildingStore, IconCheck, IconLink } from "@tabler/icons-react";
import './styles.css';

export default function StepOne ({ pageType, formData, onChoosePage, onChangeInput }) {
    return (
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
    )
}