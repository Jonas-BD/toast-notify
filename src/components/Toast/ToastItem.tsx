import type { Toast } from "./Toast.types";
import style from "./Toast.module.scss";

interface ToastItemProps {
    toast: Toast
}

export function ToastItem({ toast }: ToastItemProps) {
    return (
        <div className={`${style.toastItem} ${style[toast.type]}`}>
            {toast.message}
        </div>
    )
}