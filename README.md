# API Tabanlı E-Ticaret Mobil Uygulaması

## Proje Hakkında

Bu proje, Mobil Programlama dersi kapsamında React Native ve Expo kullanılarak geliştirilmiş API tabanlı bir e-ticaret mobil uygulamasıdır.

Uygulama, DummyJSON API üzerinden ürün verilerini alarak kullanıcıya ürünleri inceleme, ürün detaylarını görüntüleme ve sepet işlemlerini gerçekleştirme imkânı sunar.

## Kullanılan Teknolojiler

- React Native
- Expo
- JavaScript
- Expo Router
- Context API
- DummyJSON API

## Uygulama Özellikleri

- API üzerinden ürünleri listeleme
- Ürün arama
- Ürün detaylarını görüntüleme
- Ürün fiyatı ve indirim oranlarını gösterme
- Ürünleri sepete ekleme
- Sepette ürün adetlerini artırma ve azaltma
- Sepetten ürün silme
- Sepet toplam tutarını hesaplama

## Proje Yapısı

```text
eticaret-lab/
├── app/
│   ├── _layout.js
│   ├── index.js
│   ├── sepet.js
│   └── urun/
│       └── [id].js
├── components/
│   └── UrunKarti.js
├── context/
│   └── SepetContext.js
├── app.json
├── package.json
└── README.md
```

## Kurulum

Projeyi bilgisayarınıza indirdikten sonra proje klasöründe terminal açın ve aşağıdaki komutları çalıştırın:

```bash
npm install
```

Gerekli paketleri yükledikten sonra uygulamayı başlatın:

```bash
npx expo start
```

Uygulamayı telefon üzerinden çalıştırmak için Expo Go kullanılabilir.

## API

Ürün verileri DummyJSON API üzerinden alınmaktadır.

https://dummyjson.com/products

## Geliştirme Ortamı

Proje JavaScript kullanılarak geliştirilmiştir. TypeScript kullanılmamıştır.

## Ders

Mobil Programlama

## Proje Türü

React Native ile API Tabanlı E-Ticaret Uygulaması
