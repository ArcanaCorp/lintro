import styles from "./Input.module.css";

export default function Input({ id, label, icon, className = "", ...props }) {
    return (
        <div className={`${styles.field} ${className}`}>
            {label && (
                <label htmlFor={id} className={styles.label}>
                    {label}
                </label>
            )}

            <div className={styles.inputWrapper}>
                {icon && (
                    <span className={styles.icon}>
                        {icon}
                    </span>
                )}

                <input id={id} className={styles.input} {...props}/>
            </div>
        </div>
    );
}