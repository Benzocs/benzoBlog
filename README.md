# 0xHandle — Red Team Notes

Oddiy HTML/CSS'da qurilgan shaxsiy blog shabloni. Hech qanday build tool,
Node yoki freymvork kerak emas — to'g'ridan-to'g'ri GitHub Pages'da ishlaydi.

## Fayllar tuzilishi

```
redteam-blog/
├── index.html          ← bosh sahifa (post ro'yxati)
├── about.html           ← "Men haqimda" sahifasi
├── style.css            ← butun sayt uchun yagona stil fayli
└── posts/
    └── amsi-bypass-concepts.html   ← namuna post
```

## GitHub Pages'ga joylash

1. GitHub'da yangi repository yarating, masalan `username.github.io`
   (agar `https://username.github.io` manzilida bo'lishini xohlasangiz)
   yoki istalgan boshqa nom (masalan `blog`) — u holda sayt
   `https://username.github.io/blog/` manzilida bo'ladi.
2. Shu papkadagi barcha fayllarni repository'ning **root** papkasiga qo'ying.
3. Terminalda:
   ```bash
   git init
   git add .
   git commit -m "ilk versiya"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
4. GitHub'da repository → **Settings → Pages** bo'limiga o'ting.
5. "Branch" ostida `main` va `/ (root)` ni tanlang, **Save** bosing.
6. Bir necha daqiqadan so'ng sayt `https://USERNAME.github.io/REPO/` (yoki
   `https://USERNAME.github.io/` agar repo nomi shunday bo'lsa) manzilida
   ochiladi.

## Yangi post qo'shish

1. `posts/amsi-bypass-concepts.html` faylini nusxalab, yangi nom bilan
   saqlang (masalan `posts/process-injection-asoslari.html`).
2. Ichidagi sarlavha, sana, teglar va `.prose` ichidagi matnni almashtiring.
3. `index.html` dagi `post-list` bo'limiga yangi `<article class="post-item">`
   blokini qo'shing va yangi faylga havola bering.

## Sozlash

- `index.html` va `about.html` dagi `0xHandle`, email, GitHub/Twitter
  havolalarini o'zingizniki bilan almashtiring.
- Ranglar va shriftlar `style.css` fayli boshidagi `:root` ichidagi
  o'zgaruvchilarda — asosiy rang `--amber` (`#ffb000`).
- Shriftlar Google Fonts orqali ulangan (`JetBrains Mono` + `Inter`);
  internetga ehtiyoj yo'q qilmoqchi bo'lsangiz, ularni lokal yuklab,
  `@font-face` bilan almashtirishingiz mumkin.
