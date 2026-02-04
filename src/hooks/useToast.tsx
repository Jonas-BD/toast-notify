import { useState } from "react";
import type { Toast, ToastType } from "../components/Toast/Toast.types";

export function useToast(duration = 3000) {
    const [toasts, setToasts] = useState<Toast[]>([])

    const showToast = (message: string, type: ToastType) => {
        const id = Date.now()

        setToasts((prevToasts) => [...prevToasts, { id, message, type }])

        setTimeout(() => {
            setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id))
        }, duration)
    }
    return { toasts, showToast }
}