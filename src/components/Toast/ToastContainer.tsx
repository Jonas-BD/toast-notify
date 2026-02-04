import type { Toast } from "./Toast.types";
import { ToastItem } from "./ToastItem";
import style from "./Toast.module.scss";

interface ToastItemProps {
    toasts: Toast[]
}

export function ToastContainer({ toasts }: ToastItemProps) {
    return (
        <div className={style.toastContainer}>
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} />
            ))}
        </div>
    )
}