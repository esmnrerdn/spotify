// Nuxt, utils/ fonksiyonlarını otomatik içe aktarır (ör. commerce.ts içinde formatPrice).
// Testler Nuxt olmadan çalıştığı için bu fonksiyonlar global olarak tanımlanır.
import * as format from '../utils/format'

Object.assign(globalThis, format)
