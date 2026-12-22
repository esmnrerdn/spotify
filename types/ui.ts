// Arayüz durumu tipleri (ui store).
import type { Address } from './user'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
  action?: { label: string; to: string }
}

export type DrawerName = 'miniCart' | 'mobileMenu' | 'filterPanel'

export interface AddressModalState {
  open: boolean
  editing: Address | null
}

export interface LoginModalState {
  open: boolean
  reason: string
}

export interface QuickViewState {
  open: boolean
  productId: string | null
}

export type ButtonVariant = 'primary' | 'white' | 'outline' | 'dark' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface SelectOption {
  value: string
  label: string
}

export interface StepItem {
  id: string
  label: string
  to: string
}
