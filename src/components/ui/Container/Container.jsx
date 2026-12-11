import styles from "./Container.module.css";

export default function Container({
    children,
    className = "",
    as: Component = "div",
    size = "default",
    ...props
}) {
    return (
        <Component
            className={[
                styles.container,
                styles[size] || styles.default,
                className
            ].filter(Boolean).join(" ")}
            {...props}
        >
            {children}
        </Component>
    );
}