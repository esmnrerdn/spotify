// Genel form doğrulama: alan değerleri + kurallar → hata mesajları.
// Bir alandan çıkıldığında (blur) o alan doğrulanır; sonrasında yazdıkça güncellenir.
import type { FieldValue, Rule } from '~/utils/validators'

// { isDefault: false } gibi değerler `false` değil `boolean` olarak tiplensin
type Widen<T> = { [K in keyof T]: T[K] extends boolean ? boolean : T[K] extends number ? number : T[K] extends string ? string : T[K] }

export function useFormValidation<T extends Record<string, FieldValue>>(initial: T, schema: Partial<Record<keyof T, Rule[]>>) {
  const values = reactive({ ...initial }) as Widen<T>
  const errors = reactive<Partial<Record<keyof T, string | null>>>({}) as Partial<Record<keyof T, string | null>>
  const touched = new Set<keyof T>()
  const fields = Object.keys(schema) as Array<keyof T>

  function validateField(name: keyof T): boolean {
    const rules = schema[name] ?? []
    let message: string | null = null
    for (const rule of rules) {
      message = rule(values[name])
      if (message) break
    }
    errors[name] = message
    return message === null
  }

  // Hiç doldurulmamış bir alandan çıkınca hata gösterilmez (gönderince gösterilir).
  // Aksi hâlde beliren hata satırı düğmeyi aşağı iter ve ilk tıklama boşa gider.
  function touch(name: keyof T) {
    if (values[name] === '' && !errors[name]) return
    touched.add(name)
    validateField(name)
  }

  // Tüm alanları doğrular; ilk hatalı alana odaklanır
  function validate(): boolean {
    let ok = true
    for (const f of fields) {
      touched.add(f)
      if (!validateField(f)) ok = false
    }
    if (!ok && import.meta.client) {
      nextTick(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    }
    return ok
  }

  function reset(next: Partial<Widen<T>> = {}) {
    Object.assign(values, initial, next)
    touched.clear()
    for (const f of fields) errors[f] = null
  }

  watch(
    () => ({ ...values }),
    () => {
      for (const f of touched) validateField(f)
    },
  )

  const hasErrors = computed(() => fields.some((f) => Boolean(errors[f])))

  return { values, errors, validate, validateField, touch, reset, hasErrors }
}
