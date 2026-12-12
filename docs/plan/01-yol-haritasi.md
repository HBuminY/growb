# Yol haritası

Sıra bozulmaz. Bir faz bitmeden sonraki fazın sayfası “bitti” sayılmaz. Tema bu turda işlendi. Metin henüz yer tutucu.

## Faz 0. Kurallar ve tema

Bitti sayılması: marka, dil, mevcut site ve hedef dosyaları `docs/` altında durur. `globals.css` kılavuzun hex renklerini kullanır. Başlık Montserrat, gövde Source Sans 3, `latin-ext` açıktır. Yazım GrowB’dir.

Bu faz görsel iskelet içindir. Ana sayfa metni hâlâ İngilizce yer tutucudur. O bir hata değil, faz 2’nin işi.

## Faz 1. Adres haritası

Karar verilir, sayfa yazılmaz.

- Ana sayfa, hizmetler, her hizmet, fiyat, hakkında, iletişim, dört yasal sayfa.
- Şehir URL’leri ya kapanır ya da yalnızca o şehirde yapılmış iş varsa açılır. Beş kopya kapı sayfası açılmaz.
- Blog ancak yazılacak gerçek yazı varsa kurulur. Boş bir blog adresi açılmaz.
- Her adresin tek işi, başlığı ve `updated` tarihi `src/content/pages.ts` düzenine bağlanır.

Bitti sayılması: adres listesi bu dosyaya eklenmiş bir tablo olur ve faz 2 yalnızca o adreslere yazar.

## Faz 2. Metin

[Dil kuralları](../icerik/00-dil.md) ve [ses](../brand/03-ses.md) uygulanır.

- Ana sayfa: slogan, kime çalışıldığı, üç iş kolu, fiyat sayfasına ve iletişime giden düz cümle.
- Hizmet sayfaları: ne yapılır, ne yapılmaz, süre ve fiyat sayfasına link. Ölçülmemiş yüzde yok.
- Fiyat: mevcut tarifedeki bedel, KDV, süre ve şart. “Kazancınız” satırı hesap gösterilmeden yazılmaz.
- Hakkında: Nevşehir / Kapadokya, GrowB’nin yayıncı olduğu, kurucunun adı yalnızca kamuya açık bilgiyle.
- İletişim: telefon, e-posta, saat. Yeni adres uydurulmaz.

Bitti sayılması: her sayfanın başlığı, giriş cümlesi ve gövdesi Türkçedir. Bir işletme sahibi sayfayı okuyunca ne alacağını anlar.

## Faz 3. Sayfaların kurulması

Metin, sunucuda çizilen sayfaya girer. Yeni bir bileşen gerekiyorsa önce shadcn’de var mı diye bakılır. Renk ve punto, tema değişkeninden gelir. `className` yerleşim içindir.

Ana sayfa bir kart ızgarası olmaz. Geniş boşluk, bir fikir, bir sonraki adıma giden tek düğme.

Bitti sayılması: faz 1’deki her adres 200 döner, yer tutucu İngilizce kalmaz, `curl` ile başlık ve ana metin görünür.

## Faz 4. Talep ve yasal metin

- Görüşme formu: hizmet seçimi, sektör, telefon, zaman. KVKK metnine link ve onay.
- WhatsApp, gerçek hatta gider.
- Dört yasal sayfa, mevcut metin gözden geçirilerek taşınır. Uydurma madde eklenmez.
- Form, tarayıcıda kaybolan bir state olmaz. Gönderim sunucuda olur.

Bitti sayılması: onaysız form gitmez. Teşekkür sayfası dizine girmez. Yasal sayfalar sitemap’te durur, satış vaadi taşımaz.

## Faz 5. Arama denetimi

[SEO-VERIFY](../workflows/SEO-VERIFY.md) sırası, canlı adreste. Ham HTML, `robots.txt`, sitemap, kanonik, JSON-LD. JSON-LD yalnızca sayfada görüneni söyler. Organization adı GrowB’dir. `sameAs` yalnızca duran profillere konur: site, Instagram.

Şehir kapısı kapalıysa Search Console’da 404 veya 301 kararı yazılır. 301 ancak hedef sayfa o şehrin gerçek sayfasıysa.

Bitti sayılması: denetim notu `docs/workflows` altına işlenir. Açık K1 hatası yoktur. Üretimde `noindex` kalkmıştır ve `NEXT_PUBLIC_SITE_URL` growbdijital.com’dur.

## Faz 6. Portal

Markanın şeffaflık vaadi: müşteri harcamayı, talebi ve sonucu görür. Bu, pazarlama sitesinin içine sıkıştırılmaz. Ayrı uygulama, ayrı faz. Site o faz bitmeden “canlı portal” diye bir ekran görseli yayınlamaz.

Bitti sayılması: müşteri kendi verisini girer, başkasınınkini görmez, rapordaki rakam reklam hesabından gelir.
