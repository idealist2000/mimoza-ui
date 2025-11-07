# 🎬 Mimoza UI

Video ders hazırlama ve ekran kaydı yapabileceğiniz modern masaüstü uygulaması.

## ✨ Özellikler

- 🎥 **Ekran Kaydı**: Tam ekran veya pencere bazlı ekran kaydı
- ⏯️ **Kayıt Kontrolü**: Başlat, duraklat, durdur kontrolleri
- 🎬 **Video Önizleme**: Canlı önizleme ve kayıttan oynatma
- 💾 **Video Kaydetme**: WebM formatında video export
- 🎨 **Modern UI**: Kullanıcı dostu ve şık arayüz
- ⏱️ **Zaman Takibi**: Kayıt süresini takip etme

## 🚀 Kurulum

### Gereksinimler

- Node.js 18 veya üzeri
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı geliştirme modunda çalıştırın:
```bash
npm run dev
```

3. Production build oluşturun:
```bash
npm run build
```

4. Masaüstü uygulamasını paketleyin:
```bash
npm run package
```

## 🎯 Kullanım

### Ekran Kaydı Başlatma

1. Uygulama açıldığında kayıt kaynağını seçin (ekran veya pencere)
2. "Kaydı Başlat" butonuna tıklayın
3. Kayıt sırasında duraklat veya durdur seçeneklerini kullanın
4. Kaydı bitirdikten sonra önizleyebilir veya kaydedebilirsiniz

### Kısayollar

- Kayıt sırasında sağ üst köşede kayıt göstergesi görünür
- Kayıt süresi otomatik olarak gösterilir
- Videolar WebM formatında kaydedilir

## 🛠️ Teknolojiler

- **Electron**: Masaüstü uygulama framework'ü
- **React**: UI kütüphanesi
- **TypeScript**: Tip güvenli geliştirme
- **Vite**: Hızlı build tool
- **MediaRecorder API**: Ekran kaydı

## 📁 Proje Yapısı

```
mimoza-ui/
├── electron/          # Electron main process
│   ├── main.ts       # Ana process dosyası
│   └── preload.ts    # Preload script
├── src/              # React uygulaması
│   ├── App.tsx       # Ana component
│   ├── App.css       # Stiller
│   ├── main.tsx      # React entry point
│   └── types/        # TypeScript tanımlamaları
├── package.json      # Proje bağımlılıkları
└── vite.config.ts    # Vite yapılandırması
```

## 🎨 Özelleştirme

### Tema Renkleri

`src/App.css` dosyasındaki CSS değişkenlerini düzenleyerek tema renklerini değiştirebilirsiniz.

### Video Formatı

`src/App.tsx` dosyasında `mimeType` değerini değiştirerek farklı video formatları kullanabilirsiniz:
```typescript
const options = { mimeType: 'video/webm; codecs=vp9' };
```

## 📝 Lisans

MIT

## 🤝 Katkıda Bulunma

Pull request'ler kabul edilir. Büyük değişiklikler için lütfen önce bir issue açın.

## 📧 İletişim

Sorularınız için issue açabilirsiniz.
