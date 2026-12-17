"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
    isOpen,
    onClose,
    title,
    description,
    children,
    size = "md",
    closeOnOverlay = true,
}) {
    useEffect(() => {
        if (!isOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.classList.add("modal-open");

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.classList.remove("modal-open");
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="modal-overlay"
            onMouseDown={(event) => {
                if (closeOnOverlay && event.target === event.currentTarget) {
                    onClose?.();
                }
            }}
        >
            <section
                className={`modal modal--${size}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                aria-describedby={description ? "modal-description" : undefined}
            >
                <header className="modal__header">
                    <div className="modal__heading">
                        {title && <h2 id="modal-title" className="modal__title">{title}</h2>}
                        {description && <p id="modal-description" className="modal__description">{description}</p>}
                    </div>
                    <button
                        type="button"
                        className="btn btn--icon btn--ghost modal__close"
                        onClick={onClose}
                        aria-label="Cerrar ventana"
                    >
                        <X size={18} />
                    </button>
                </header>
                <div className="modal__content">{children}</div>
            </section>
        </div>
    );
}
