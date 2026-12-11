"use client";

import { forwardRef } from "react";
import Link from "next/link";
import styles from "./Button.module.css";

const Button = forwardRef(function Button(
    {
        children,
        href,
        variant = "primary",
        size = "md",
        radius = "pill",
        animation = "lift",
        fullWidth = false,
        loading = false,
        loadingText,
        disabled = false,
        leftIcon,
        rightIcon,
        iconOnly = false,
        className = "",
        type = "button",
        onClick,
        ...props
    },
    ref
) {
    const isDisabled = disabled || loading;

    const classNames = [
        styles.button,
        styles[variant] || styles.primary,
        styles[size] || styles.md,
        styles[radius] || styles.pill,
        styles[`animation-${animation}`] || styles["animation-lift"],
        fullWidth && styles.fullWidth,
        iconOnly && styles.iconOnly,
        isDisabled && styles.disabled,
        loading && styles.loading,
        className
    ]
        .filter(Boolean)
        .join(" ");

    const content = (
        <>
            {loading ? (
                <span className={styles.spinner} aria-hidden="true" />
            ) : leftIcon ? (
                <span className={styles.icon} aria-hidden="true">
                    {leftIcon}
                </span>
            ) : null}

            <span className={styles.label}>
                {loading && loadingText ? loadingText : children}
            </span>

            {!loading && rightIcon && (
                <span className={styles.icon} aria-hidden="true">
                    {rightIcon}
                </span>
            )}
        </>
    );

    const handleClick = (event) => {
        if (isDisabled) {
            event.preventDefault();
            return;
        }

        onClick?.(event);
    };

    const accessibilityProps = {
        "aria-busy": loading || undefined,
        "aria-disabled": href && isDisabled ? true : undefined
    };

    if (href) {
        return (
            <Link
                ref={ref}
                href={href}
                className={classNames}
                onClick={handleClick}
                tabIndex={isDisabled ? -1 : props.tabIndex}
                {...accessibilityProps}
                {...props}
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            ref={ref}
            type={type}
            className={classNames}
            disabled={isDisabled}
            onClick={handleClick}
            {...accessibilityProps}
            {...props}
        >
            {content}
        </button>
    );
});

Button.displayName = "Button";

export default Button;