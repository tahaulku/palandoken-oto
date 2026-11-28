# Palandöken Oto web sitesi

Bu site **statik** bir sitedir. React yok, derleme (build) adımı yok, `npm install` gerekmez.
Yayınlanacak her şey `public/` klasöründedir.

```
palandoken-oto/
├── public/              ← Cloudflare Pages'e yüklenecek klasör
│   ├── index.html       ← ana sayfa
│   ├── 404.html         ← bulunamayan sayfa
│   ├── css/style.css    ← tüm tasarım (renkler, kubbe, kartlar, mobil görünüm)
│   ├── js/app.js        ← arama, sekmeler, mobil menü, WhatsApp linkleri
│   ├── img/             ← logo ve parça görselleri
│   ├── _headers         ← Cloudflare güvenlik ve önbellek ayarları
│   ├── robots.txt
│   └── sitemap.xml
├── package.json         ← sadece kolaylık komutları (bağımlılık yok)
├── wrangler.toml        ← Cloudflare Workers ayarı (statik dosyalar: public)
└── README.md
```

Yazı tipleri (Saira, Barlow, Barlow Condensed) Google Fonts'tan yüklenir. Marka logoları HTML'in içine gömülüdür (Simple Icons, CC0).

## En kolay yol: sürükle bırak (kod bilgisi gerekmez)

1. https://dash.cloudflare.com adresinde oturum açın.
2. **Workers & Pages → Create → Pages → Upload assets** yolunu izleyin.
3. Proje adı olarak `palandoken-oto` yazın.
4. ZIP'i bilgisayarınızda açın. **`public` klasörünün içindekileri** (index.html, css, js, img…) sürükleyip bırakın.
5. **Deploy site** düğmesine basın. Site `palandoken-oto.pages.dev` adresinde açılır.

## Alan adını bağlama

1. Pages projesinde **Custom domains → Set up a custom domain** adımlarını izleyin.
2. `palandokenotocikmayedekparca.com.tr` yazın.
3. Alan adı Cloudflare'de değilse Cloudflare size iki **nameserver** adresi verir. Bu adresleri alan adını aldığınız firmanın (.com.tr kayıt firması) panelinde girin. Etkinleşmesi birkaç saati bulabilir.
4. İsterseniz `www.palandokenotocikmayedekparca.com.tr` adresini de ikinci özel alan adı olarak ekleyin.

## Komut satırıyla (isteğe bağlı)

```
npm start          # http://localhost:3000 adresinde önizleme
npm run deploy     # Cloudflare'e yükler (ilk seferde tarayıcıdan giriş ister)
```

GitHub'a koyup Cloudflare Workers'a bağlarsanız: Build command **npm run build**, Deploy command **npx wrangler deploy** (wrangler.toml public/ klasörünü yayınlar). Pages'e bağlarsanız: Framework preset **None**, Build command **boş**, Build output directory **public**.

## Yayına çıkmadan önce

- **Parça fotoğrafları:** `img/` klasöründeki bazı parça görselleri başka satıcıların ve internetin fotoğraflarıdır. Bunları kendi çektiğiniz fotoğraflarla **aynı dosya adıyla** değiştirin (örneğin `img/parca-kapi.webp`). Böylece kodda hiçbir şey değiştirmeniz gerekmez. Arka planı şeffaf PNG ya da WEBP en iyi sonucu verir.
- Fotoğraflar değişince `index.html` içindeki en üstteki **"Tasarım prototipi…"** satırını (`<div class="proto">…</div>`) silin.
- İlan sayıları (183 ilan vb.) `index.html` içinde yazılıdır. Güncellemek için orada değiştirin. Arama sonucundaki sayılar `js/app.js` içindeki `CNT` listesindedir.
