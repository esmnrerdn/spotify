<script setup lang="ts">
</script>

<template>
  <section class="sec">
    <header class="head">
      <h2>Sevdiklerinle birlikte dinle</h2>
      <p>Arkadaşlarınla ve ailene katıl. Yeni müzikleri birlikte keşfet, paylaş ve ortak çalma listeleri oluştur.</p>
    </header>

    <MoleculesCardStack>
      <!-- Pembe: Jam -->
      <MoleculesFeatureCard from="#C328A4" to="#B21F96" premium title="Jam ile dilediğin şarkıyı arkadaşlarınla aynı anda çal">
        <div class="jam">
          <div class="avatars"><span class="av"></span><span class="av"></span></div>
          <div class="sq s1"></div><div class="sq s2"></div>
          <div class="eq"><i></i><i></i><i></i><i></i><span></span></div>
          <div class="invite">
            <div class="avatars"><span class="av"></span><span class="av"></span><span class="av plus">+</span></div>
            <b>Derya'nın Jam'ine katıl</b>
            <small>Derya'nın hoparlöründe dinleniyor</small>
          </div>
        </div>
      </MoleculesFeatureCard>

      <!-- Zümrüt: Blend -->
      <MoleculesFeatureCard from="#05775B" to="#046A50" title="Blend ile müzik zevkinizin ortak yönlerini keşfet">
        <div class="blend">
          <div class="frame">
            <div class="row"><i></i><span></span></div>
            <div class="row"><i></i><span></span></div>
          </div>
          <span class="c yellow"></span><span class="c orange"></span>
          <span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span>
          <div class="badge">
            <small>Müzik kimyanız</small>
            <strong>87%</strong>
            <span class="mini"><span class="av y"></span><span class="av o"></span></span>
          </div>
        </div>
      </MoleculesFeatureCard>
    </MoleculesCardStack>
  </section>
</template>

<style scoped>
.sec { background: #0a0a0a; color: #fff; padding: clamp(40px, 7vw, 100px) 0 clamp(48px, 8vw, 120px); }
.head { text-align: center; padding: 0 20px; margin-bottom: clamp(32px, 5.5vw, 82px); }
h2 { margin: 0; font-size: clamp(26px, 4.4vw, 66px); line-height: 1.1; font-weight: 800; letter-spacing: -0.05em; }
.head p { margin: clamp(10px, 2.6vw, 38px) auto 0; max-width: 820px; font-size: clamp(13px, 1.55vw, 23px); line-height: 1.35; letter-spacing: -0.01em; }

/* ortak avatar (kullanıcı ikonu) */
.av {
  display: inline-block; width: 4.2cqw; aspect-ratio: 1; border-radius: 50%; position: relative;
  background: #f06292;
  background-image:
    radial-gradient(circle at 50% 36%, #4a0b26 0 17%, transparent 18%),
    radial-gradient(ellipse 36% 26% at 50% 82%, #4a0b26 0 98%, transparent 100%);
}
.avatars { display: flex; gap: .5cqw; }

/* --- Jam --- */
.jam { position: absolute; inset: 0; }
.jam > .avatars { position: absolute; left: 14%; top: 11%; }
.jam::before {
  content: ''; position: absolute; left: 0; top: 4%; width: 33%; height: 100%;
  border-radius: 0 2cqw 0 0; background: linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.08));
}
.sq { position: absolute; left: 3%; width: 9%; aspect-ratio: 1; border-radius: .4cqw; }
.s1 { top: 34%; background: #e463b4; }
.s2 { top: 59%; background: #6d1145; }
.eq { position: absolute; left: 14%; top: 42%; width: 22%; display: flex; align-items: flex-end; gap: .25cqw; }
.eq i { width: .35cqw; background: #2bd567; height: .8cqw; }
.eq i:nth-child(2) { height: 1.4cqw; } .eq i:nth-child(3) { height: 1cqw; } .eq i:nth-child(4) { height: 1.6cqw; }
.eq span { flex: 1; height: 1.4cqw; border-radius: 999px; background: #2bd567; margin-left: .4cqw; }
.invite {
  position: absolute; left: 19%; top: 54%; width: 34%; height: 60%;
  border-radius: 1.6cqw; padding: 3cqw 2cqw 0; text-align: center;
  background: linear-gradient(180deg, #e2287c, #b8145f);
  box-shadow: 0 0 3cqw rgba(0,0,0,.25);
}
.invite .avatars { justify-content: center; margin-bottom: 2cqw; }
.plus { background: #b277d8; color: #3a1352; font-weight: 800; display: inline-grid; place-items: center; font-size: 2cqw; background-image: none; }
.invite b { display: block; font-size: max(6px, 1.15cqw); color: #f6a2c8; }
.invite small { display: block; margin-top: .5cqw; font-size: max(4px, .7cqw); color: #f6a2c8; opacity: .85; }

/* --- Blend --- */
.blend { position: absolute; inset: 0; }
.frame {
  position: absolute; left: 8%; top: 3%; width: 46%; height: 100%; border-radius: 2cqw 2cqw 0 0;
  background: linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.04)); padding: 0 6%;
}
.row { display: flex; align-items: center; gap: 6%; position: absolute; left: 6%; right: 6%; }
.row:nth-child(1) { top: 54%; } .row:nth-child(2) { top: 75%; }
.row i { width: 20%; aspect-ratio: 1; border-radius: .5cqw; background: rgba(255,255,255,.14); }
.row span { flex: 1; height: 1cqw; border-radius: 999px; background: rgba(255,255,255,.14); }
.c { position: absolute; border-radius: 50%; mix-blend-mode: normal; }
.yellow { left: 15%; top: 21%; width: 13.5%; aspect-ratio: 1; background: #f7e14a; }
.orange { left: 23.5%; top: 13%; width: 15.5%; aspect-ratio: 1; background: #ff6a3d; opacity: .92; }
.dot { position: absolute; border-radius: 50%; width: 2.4%; aspect-ratio: 1; }
.d1 { left: 46%; top: 68%; background: #f7e14a; }
.d2 { left: 45%; top: 93%; background: #f7e14a; }
.d3 { left: 46.6%; top: 93%; background: #ff6a3d; }
.badge {
  position: absolute; left: 0; top: 16%; width: 21%; height: 38%; border-radius: 0 1.2cqw 1.2cqw 0;
  background: #8ee6cf; color: #0b2b21; text-align: center; padding-top: 2.3%;
}
.badge small { display: block; font-size: max(5px, .85cqw); font-weight: 700; }
.badge strong { display: block; font-size: max(10px, 2.4cqw); font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; }
.mini { display: inline-flex; }
.mini .av { width: 2cqw; }
.mini .av + .av { margin-left: -.4cqw; margin-top: -.8cqw; }
.av.y { background-color: #f7c544; }
.av.o { background-color: #ff6a3d; }
</style>
