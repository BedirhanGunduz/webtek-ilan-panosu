# Staj ve İş İlanı Panosu

**Ad Soyad:** Bedirhan Gündüz
**Yayın adresi:** https://bedirhangunduz.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım ve GitHub Pages ile yayına aldım.
- **Adım 1:** Sayfanın iskeletini header, nav, main, section ve footer ile anlamsal HTML olarak kurdum.
- **Adım 2:** Altı alanlı başvuru formunu yaptım. Doğrulamayı HTML öznitelikleriyle sağladım, `form.js` ile sayfa yenilenmeden "Başvurunuz alındı." mesajını gösterdim.
- **Adım 3:** `stil.css` dosyasında `--ton` değişkeniyle ana rengi tanımladım ve başlık, bağlantı ve düğmelerde kullandım.
- **Adım 4:** İlan kartlarını `grid` ve `auto-fit, minmax` ile telefonda tek, geniş ekranda birkaç sütun olacak şekilde dizdim.
- **Adım 5:** `app.js` ile `ilanlar.json` dosyasını `fetch` ile okuyup kartları JavaScript ile ürettim. İki yeni hayali ilan ekledim.
- **Adım 6:** Alan seçim kutusu ve arama kutusu ekledim, ikisi birlikte ilanları süzüyor.
- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `localStorage`'da `basvuracaklarim` anahtarıyla saklanıyor ve sayfa yenilenince korunuyor.
- **Adım 8:** Veri getiren kodu `veri.js` modülüne taşıdım, `app.js` bunu `import` ile kullanıyor.

## Yapay zekâ kullanımı

## Yapay zekâ kullanımı

Bu ödevde üç yapay zekâ aracı kullandım. ChatGPT'yi, ödevin PDF'ini analiz etmesi için Claude'a vereceğim adım adım yönlendirme istemini (prompt) hazırlamakta kullandım. Claude'dan ödevin adımlarını sırayla ve adım adım yapmak için yardım aldım. Kod parçalarını da Claude'un verdiği örneklerle yazdım, sonra çalıştırıp "Deneyin" kutularındaki denemeleri kendim yaptım. Gemini'yi ise hata ayıklama ve hataların nasıl düzeltileceği konusunda yardım almak için kullandım.