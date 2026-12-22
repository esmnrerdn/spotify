// Bildirim göstermek için kısayol: const toast = useToast(); toast.success('Kaydedildi')
export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string, action?: { label: string; to: string }) => ui.pushToast({ type: 'success', message, action }),
    error: (message: string) => ui.pushToast({ type: 'error', message }, 5000),
    info: (message: string) => ui.pushToast({ type: 'info', message }),
  }
}
