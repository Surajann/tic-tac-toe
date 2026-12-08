# Tic-Tac-Toe vs AI

Game tic-tac-toe di browser melawan AI **minimax**. Kamu bermain sebagai X dan
selalu jalan duluan; AI bermain sebagai O. Di level **sulit** AI tidak bisa
dikalahkan — paling banter kamu seri.

## Demo

https://surajann.github.io/tic-tac-toe/

## Fitur

- **Tiga level kesulitan** — mudah (langkah acak), sedang (50% peluang
  blunder), sulit (minimax penuh).
- **AI tak terkalahkan di level sulit** — dibuktikan tes ekshaustif yang
  mencoba semua kemungkinan langkah manusia.
- **Status permainan** — giliran, menang, kalah, atau seri, diumumkan lewat
  `aria-live`.
- **Main lagi** — papan langsung kosong untuk ronde baru.
- **Aksesibel** — setiap sel punya label posisi, bisa dimainkan dengan
  keyboard, dan fokus selalu terlihat.
- **Animasi halus** — bidak muncul dengan pop dan tiga sel pemenang
  berdenyut, otomatis nonaktif saat pengguna memilih *reduced motion*.
- **Responsif** — nyaman dari layar 320 px sampai desktop.

## Cara kerja AI

AI memakai minimax sederhana: skor `+1` kalau AI menang, `0` kalau seri, dan
`-1` kalau kalah, lalu memilih langkah dengan skor terbaik. Kalau ada beberapa
langkah sama-sama terbaik, AI memilih salah satunya secara acak supaya
permainan tidak monoton.

Level mengatur seberapa sering AI memakai langkah terbaik:

| Level | Perilaku |
| ----- | -------- |
| Mudah | selalu langkah acak |
| Sedang | 50% langkah terbaik, 50% acak |
| Sulit | selalu langkah terbaik |

## Stack

React 19 · TypeScript · Vite · Vitest · Testing Library · CSS Grid

## Menjalankan

```bash
npm install
npm run dev        # server pengembangan
npm test           # jalankan seluruh test
npm run build      # build produksi ke dist/
npm run preview    # pratinjau hasil build
```

## Deploy ke GitHub Pages

Repo sudah menyertakan workflow `.github/workflows/deploy.yml`. Setelah push
ke `main`:

1. Buka **Settings → Pages** di repo GitHub.
2. Pilih **Source: GitHub Actions**.
3. Workflow akan menjalankan tes, build, dan menerbitkan situs. Alamatnya
   `https://<username>.github.io/tic-tac-toe/`.

Vite memakai `base: './'`, jadi hasil build tetap jalan di subpath mana pun.

## Struktur

```
src/
  engine/
    game.ts          # papan, deteksi menang, langkah legal
    minimax.ts       # minimax dan tiga level kesulitan
  components/
    Board.tsx        # papan 3×3
  App.tsx            # state permainan dan status
  index.css          # tema, tata letak, animasi
```

## Lisensi

MIT
