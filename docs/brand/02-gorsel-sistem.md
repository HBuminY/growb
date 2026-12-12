# Renk, tipografi, logo

Hex değerler kılavuzun renk sayfasından. Oranlar kılavuzun kendi yaklaşık payları.

| Renk | Hex | Pay | Nerede |
| --- | --- | --- | --- |
| Gece mavisi | `#1A1A2E` | ~%50 | Ana koyu zemin ve koyu yazı |
| Koyu lacivert | `#16213E` | ~%25 | İkincil yüzey, kart |
| Derin kraliyet mavisi | `#0F3460` | ~%15 | Başlık ve yapısal vurgu |
| Sıcak bal altını | `#EFC07B` | ~%10 | Petek, düğme, vurgu |
| Krem | `#F8F7F4` | yardımcı | Gövde metninin okunması |

Altın gövde rengi değildir. Krem ya da beyaz metin lacivert zemindedir. Altın yalnızca düğmede, kısa vurguda ve petek çizgisinde durur.

## Tema eşlemesi

shadcn teması `src/app/globals.css` içindedir. Stil `base-nova` bırakıldı: ince çizgi, sıkı kontrol, küçük köşe. Lüks görünüm yuvarlak kart yığınından değil, boşluktan, lacivert zeminden ve tek altın aksiyondan gelir.

| Kılavuz | Değişken |
| --- | --- |
| Gece mavisi zemin | `--background` |
| Krem metin | `--foreground` |
| Koyu lacivert kart | `--card`, `--popover`, `--muted` |
| Altın düğme | `--primary` |
| Düğmenin üstündeki lacivert yazı | `--primary-foreground` |
| Derin mavi ikincil yüzey | `--secondary`, `--accent` |
| Krem, bir ton kısık | `--muted-foreground` (`#C9C3B6`) |
| Ayırıcı çizgi | `--border` (`#31405F`) |
| Odak halkası | `--ring` (`#EFC07B`) |

`#C9C3B6` ve `#31405F` kılavuzda yok. Biri ikincil metnin krem ailesinde kalması, diğeri kartın zeminden ayrılması için. Yeni marka rengi sayılmazlar. Basılı altın `#E2B06A` da kılavuzda yok. Düğmenin basılı hali için aynı altının koyusu.

Köşe: 4, 6, 8, 12, 16 px. Rozet hap biçiminde kalabilir. Gölge neredeyse yok. Ayrım çizgiyle yapılır.

Başlık Montserrat 700 ve 600. Gövde Source Sans 3. `latin-ext` açık, çünkü ğ, ş, ı, İ, ö, ü, ç lazım. Sayfa başlığı `type-display`, bölüm başlığı `type-title`, giriş paragrafı `type-lede`.

Petek, sağ üstte ince bir altın çizgi olarak kalır. Kayan arı, polen sayacı ve “kovanı doldur” oyunu bu kimliğin parçası değil.
