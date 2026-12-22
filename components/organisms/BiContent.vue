<template>
  <section class="sec">
    <header class="head">
      <h2>Sevdiğin her içerik burada</h2>
      <p>İstediğin anda her ruh haline uygun içerikleri keşfet.</p>
    </header>

    <!-- Her zaman 2 sütun; dar ekranda oranlı küçülür -->
    <div class="grid">
      <article class="card books">
        <div class="spines" aria-hidden="true">
          <i v-for="n in 9" :key="n" :class="'s' + n"></i>
        </div>
        <span class="badge">Sesli Kitaplar</span>
        <div class="txt">
          <h3>Sesli Kitaplar</h3>
          <p>Sesli Kitaplar+ eklentisiyle her ay saatlik dinleme süresi satın al. <a href="#">Bilgi edin</a></p>
        </div>
      </article>

      <article class="card pods">
        <div class="tiles" aria-hidden="true">
          <div v-for="n in 5" :key="n" :class="['tile', 'p' + n]">
            <svg viewBox="0 0 100 40" preserveAspectRatio="none">
              <rect v-for="k in 24" :key="k" :x="k * 4 - 2" :width="1.6"
                    :y="(20 - (6 + 14 * Math.abs(Math.sin(k * (n + 1) * 0.7)))).toFixed(3)"
                    :height="(2 * (6 + 14 * Math.abs(Math.sin(k * (n + 1) * 0.7)))).toFixed(3)" />
            </svg>
          </div>
        </div>
        <div class="txt">
          <h3>Podcast'ler</h3>
          <p>Her dinlemeye uygun milyonlarca programı hem dinleyebilir hem izleyebilirsin.</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sec { background: #0a0a0a; color: #fff; padding: clamp(40px, 6vw, 90px) clamp(14px, 10.9vw, 160px) clamp(60px, 10vw, 150px); }
.head { text-align: center; margin-bottom: clamp(24px, 3.4vw, 50px); }
h2 { margin: 0; font-size: clamp(26px, 4.4vw, 66px); line-height: 1.1; font-weight: 800; letter-spacing: -0.05em; }
.head p { margin: clamp(10px, 2.4vw, 36px) auto 0; font-size: clamp(13px, 1.55vw, 23px); line-height: 1.35; letter-spacing: -0.01em; }

.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(8px, 2.2vw, 32px); max-width: 1150px; margin: 0 auto; }
.card {
  position: relative; aspect-ratio: 559 / 400; overflow: hidden; border-radius: 3cqw;
  container-type: inline-size; isolation: isolate;
}
.card::after { content: ''; position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, transparent 45%, rgba(20, 6, 30, .75)); }
.txt { position: absolute; left: 4.3cqw; right: 4.3cqw; bottom: 6.5cqw; z-index: 2; }
h3 { margin: 0 0 .8cqw; font-size: max(11px, 4cqw); font-weight: 800; letter-spacing: -0.03em; }
.txt p { margin: 0; font-size: max(9px, 3.35cqw); line-height: 1.3; }
.txt a { color: #fff; text-decoration: underline; }
.badge { position: absolute; left: 4.3cqw; top: 5cqw; z-index: 2; font-size: max(8px, 2.75cqw); font-weight: 800; letter-spacing: -0.02em; }

/* --- Sesli kitaplar: kitap sırtları --- */
.books { background: linear-gradient(180deg, #7a4a8f, #b06b9c 55%, #8a4e7c); }
.spines { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: space-around; padding: 3cqw 2cqw 0; filter: blur(.15cqw); }
.spines i { display: block; width: 7cqw; border-radius: 3.5cqw 3.5cqw 1cqw 1cqw; }
.s1 { height: 70%; background: linear-gradient(#c4c13a, #6a6a20); width: 4cqw !important; }
.s2 { height: 64%; background: linear-gradient(#2341c9, #0d1b6a); }
.s3 { height: 72%; background: linear-gradient(#ff8a2a, #b33a12); width: 3cqw !important; }
.s4 { height: 58%; background: linear-gradient(#1c2a55, #05070f); }
.s5 { height: 60%; background: linear-gradient(#8b5a8e, #4c2a4f); width: 12cqw !important; border-radius: 1cqw !important; }
.s6 { height: 74%; background: radial-gradient(ellipse at 50% 50%, #3a0010, #c3002f 70%, #ff6a8a); width: 9cqw !important; }
.s7 { height: 72%; background: linear-gradient(#6c8de0, #3554b0); }
.s8 { height: 62%; background: radial-gradient(ellipse, #d4c22b, #8a7d1b 70%, transparent 72%); width: 8cqw !important; }
.s9 { height: 80%; background: linear-gradient(#2a6bff, #1640b5); width: 4cqw !important; }

/* --- Podcast'ler: ses dalgalı kutular --- */
.pods { background: linear-gradient(160deg, #2b1a6a, #1a1140 60%, #3a1950); }
.tile { position: absolute; border-radius: 2.4cqw; overflow: hidden; }
.tile svg { position: absolute; left: 6%; right: 6%; top: 25%; width: 88%; height: 50%; fill: rgba(255,255,255,.75); }
.p1 { left: -2%; top: -2%; width: 32%; height: 48%; background: linear-gradient(160deg, #c254ff, #6b2bd1); }
.p2 { left: 27%; top: 7%; width: 31%; height: 54%; background: linear-gradient(160deg, #40e0c0, #1a8f8a); }
.p3 { left: 68%; top: 18%; width: 36%; height: 50%; background: linear-gradient(160deg, #ff7fc0, #b0408a); }
.p4 { left: 40%; top: 37%; width: 34%; height: 40%; background: linear-gradient(160deg, #4b6bff, #2a2a9a); }
.p5 { left: 54%; top: 70%; width: 36%; height: 40%; background: linear-gradient(160deg, #a64bd6, #4e1f7a); }
</style>
<style scoped>
/* çok dar ekranda kart küçük kaldığı için üstteki rozet gizlenir, metin sığar */
@media (max-width: 520px) {
  .badge { display: none; }
  .txt { bottom: 4cqw; }
  .txt p { font-size: max(8px, 3.35cqw); }
}
</style>
