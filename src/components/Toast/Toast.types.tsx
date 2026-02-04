export type ToastType = 'success' | 'error' | 'warning'

export interface Toast {
    id: number
    message: string
    type: ToastType
}