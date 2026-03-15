import { useEffect } from "react";
import "./Modal.css";

function Modal({ isOpen, onClose, title, children, className = "" }) {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="kz-modal-overlay" onClick={onClose}>
            <div
                className={`kz-modal ${className}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="kz-modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="kz-modal-close"
                    onClick={onClose}
                    aria-label="Close modal"
                    type="button"
                >
                    ×
                </button>

                {title && <h2 id="kz-modal-title">{title}</h2>}

                <div className="kz-modal-content">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Modal;