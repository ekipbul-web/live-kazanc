# Live Kazanç

Çok kullanıcılı TikTok LIVE yayın analiz platformu.

## Durum
- İlk mobil uyumlu gösterge paneli hazır.
- Demo metrikleri, kazanç grafiği, yayın liderleri ve kazanç açıklamaları içerir.
- Gerçek TikTok OAuth, LIVE hediye akışı, kalıcı kullanıcı verisi ve ödeme hesaplama henüz etkin değildir.

## Güvenlik ve doğruluk
- TikTok istemci sırları asla tarayıcı koduna veya Git deposuna yazılmamalıdır.
- OAuth Authorization Code akışı sunucu tarafında uygulanmalıdır.
- Gerçek zamanlı LIVE hediye olayları için kullanılacak sağlayıcı/kütüphane TikTok şartlarına uygunluk, süreklilik ve erişim açısından ayrıca doğrulanmalıdır.
- İzleyici jeton harcaması, yayıncı Diamond/ödül bakiyesi ve nakit ödeme birbirine eşit değildir. Tahminler kesin ödeme gibi gösterilmemelidir.

## Çalıştırma
Bu ilk sürüm statik HTML'dir. Vercel'e statik olarak dağıtılabilir.

## Sonraki aşamalar
1. Backend ve veritabanı şeması (users, linked_accounts, live_sessions, gift_events, payout_estimates).
2. TikTok OAuth bağlantısı.
3. LIVE event ingestion servisi.
4. Kullanıcı bazlı yetkilendirme ve dashboard verileri.
5. Yönetim paneli, raporlar ve testler.
