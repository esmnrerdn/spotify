<script setup lang="ts">
const features = [
  {
    icon: 'ads',
    title: 'Reklamsız müzik dinleme deneyimi',
    text: 'Sadece müzik var, reklamlar yok. Her anın tadını kesintisiz çıkar.',
  },
  {
    icon: 'bars',
    title: 'Çok yüksek ses kalitesi',
    text: '~320 kbps ses kalitesiyle müziğin tadını doyasıya çıkar.',
  },
  {
    icon: 'download',
    title: 'Çevrimdışı dinleme',
    text: "Binlerce şarkıyı hemen indir veya Çevrimdışı Müziğin'i otomatik indirt.",
  },
  {
    icon: 'shuffle',
    title: 'Ne çalacağına yalnızca sen karar ver',
    text: 'Şarkıları tekrarla, atla veya istediğin sırayla çal, dilediğin kadar şarkı atla.',
  },
]
</script>

<template>
  <section class="feat">
    <div class="head">
      <div class="tag"><span class="dot"></span>Premium Bireysel</div>
      <h2>Müziğin tadını kesintisiz çıkar</h2>
    </div>

    <ul class="grid">
      <li v-for="f in features" :key="f.icon">
        <svg class="ico" viewBox="0 0 48 48" fill="none" stroke="#1ED760" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <!-- reklamsız: megafon + çarpı -->
          <template v-if="f.icon === 'ads'">
            <path d="M5 20v8l8 2 14 9V9L13 18z" />
            <path d="M5 20l8-2M13 30v8" />
            <path d="M33 14l9 9M42 14l-9 9" />
          </template>
          <!-- ses kalitesi: eşitleyici çubukları -->
          <template v-if="f.icon === 'bars'">
            <path d="M10 44V6M24 44V20M38 44V30" stroke-width="7" stroke-linecap="butt" />
          </template>
          <!-- çevrimdışı: indir -->
          <template v-if="f.icon === 'download'">
            <circle cx="24" cy="24" r="21" />
            <path d="M24 12v22M15 26l9 9 9-9" />
          </template>
          <!-- karışık çal -->
          <template v-if="f.icon === 'shuffle'">
            <path d="M3 14h8c10 0 12 20 22 20h9M3 34h8c3 0 5-2 7-5M26 19c2-3 4-5 7-5h9" />
            <path d="M36 8l6 6-6 6M36 28l6 6-6 6" />
          </template>
        </svg>
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.feat { background: #0a0a0a; color: #fff; padding: clamp(56px, 11vw, 160px) clamp(14px, 10.9vw, 160px) clamp(28px, 6vw, 90px); }
.head { text-align: center; margin-bottom: clamp(32px, 6.5vw, 96px); }
.tag { display: inline-flex; align-items: center; gap: .5em; font-size: clamp(11px, 1.35vw, 20px); font-weight: 800; letter-spacing: -0.02em; margin-bottom: clamp(2px, .6vw, 8px); }
.dot { width: 1.5em; aspect-ratio: 1; border-radius: 50%; background: #fff; display: inline-block; }
h2 { font-size: clamp(24px, 4.5vw, 66px); line-height: 1.05; font-weight: 800; letter-spacing: -0.045em; margin: 0; }

/* Her zaman 4 sütun: dar ekranda yazılar ve ikonlar oranlı küçülür */
.grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(8px, 2.4vw, 36px); }
.ico { width: clamp(22px, 3.4vw, 50px); height: auto; aspect-ratio: 1; display: block; margin-bottom: clamp(8px, 1.4vw, 20px); }
h3 { font-size: clamp(10.5px, 1.45vw, 21px); line-height: 1.18; font-weight: 800; letter-spacing: -0.03em; margin: 0 0 clamp(5px, .8vw, 12px); }
p { font-size: clamp(9.5px, 1.1vw, 16px); line-height: 1.3; font-weight: 500; color: #f4f4f4; margin: 0; letter-spacing: -0.01em; overflow-wrap: anywhere; }
</style>
