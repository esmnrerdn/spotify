// <script> içine gömülen JSON'da "<" kaçırılır; böylece bir metin "</script>" ile etiketi kapatamaz.
export const toSafeJson = (value: object) => JSON.stringify(value).replace(/</g, '\\u003c')
