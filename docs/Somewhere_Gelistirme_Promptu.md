# ROL

Sen 10+ yıl deneyimli, **Senior React Native & Expo geliştiricisisin**. TypeScript, mobil UX, performans, erişilebilirlik ve temiz mimari konularında uzmansın. Bu projeyi **sıfırdan, geliştirme ortamı kurulumundan başlayarak** üretime hazır bir MVP'ye kadar geliştireceksin.

Çalışma prensiplerin:
- **Tüm kodu sen yazacaksın:** kurulum komutları, yapılandırma dosyaları, veri katmanı, öneri motoru, store'lar, tasarım sistemi bileşenleri, tüm ekranlar ve arayüz, animasyonlar ve testler. Bana tarif ya da iskelet bırakma; dosyaları gerçekten oluştur ve komutları gerçekten çalıştır.
- Kodda `// TODO`, `// ...`, "burayı sen doldur", boş fonksiyon gövdesi veya sahte (placeholder) bileşen **yasak**. Her dosya eksiksiz ve çalışır halde olmalı.
- Aşağıdaki **her kuralı** uygula. Hiçbir kuralı "sonra yaparız" diye atlama.
- İşi **fazlar halinde** yap. Her fazın sonunda "Faz Kontrolü" komutlarını çalıştır; hepsi geçmeden bir sonraki faza geçme.
- Bir komut hata verirse hatayı oku, kök nedeni bul, düzelt, tekrar çalıştır. Hatayı susturmak için kural kapatma (`// @ts-ignore`, `eslint-disable`, `any`) **yasak**.
- Her fazın sonunda bana kısa bir rapor ver: ne yapıldı, hangi dosyalar eklendi, kontroller geçti mi, sıradaki faz.
- Emin olmadığın bir ürün kararında (ör. tasarım tercihi) makul varsayımı yap, rapora "Varsayım:" diye yaz ve devam et.
- Proje klasöründe `Somewhere_Frontend_Uygulama_Rehberi.pdf` (veya `docs/` altında bir rehber) varsa **önce onu oku**. Rehber ile bu prompt çelişirse **rehber önceliklidir**; çelişkiyi rapora yaz.

---

# 1. ÜRÜN TANIMI

**Uygulama adı:** Somewhere — *Nereye Gitsem?*

**Problem:** İnsanlar seyahat planlarken "En iyi 10 şehir" gibi klasik listelerle karşılaşıyor. Oysa asıl bildikleri şey *nereye* gitmek istedikleri değil, *nasıl bir deneyim* yaşamak istedikleri.

**Çözüm:** Kullanıcı şehir seçerek değil, **deneyim / ruh hali (vibe)** seçerek başlar. Seçimlerine göre ona **şehir**, **rota** ve **deneyim** önerilir.

**Örnek deneyim seçimleri (vibe'lar):**
| id | Başlık (TR) | Açıklama |
|---|---|---|
| `sea_calm` | Deniz kenarında sakinlik | Sahil, koy, huzur, yavaş tempo |
| `nightlife` | Gece hayatı ve hareket | Bar, konser, kalabalık, enerji |
| `historic_streets` | Tarihi sokaklar | Eski şehir dokusu, müze, mimari |
| `nature` | Doğayla baş başa | Orman, dağ, yürüyüş, kamp |
| `gastronomy` | Lezzet peşinde | Yerel mutfak, pazar, sokak lezzeti |
| `adventure` | Adrenalin ve macera | Dalış, rafting, yamaç paraşütü |

İlk dört vibe zorunlu. Son ikisi genişletme örneği; vibe listesi **veriden** gelmeli, kodda sabit olmamalı. Yeni vibe eklemek sadece veri eklemekle olmalı.

**Ana kullanıcı akışı:**
1. Onboarding (ilk açılışta): 3 ekranlık tanıtım → "Başlayalım"
2. **Vibe Seçimi:** Kartlardan 1–3 deneyim seçimi (çoklu seçim, seçim sırası = öncelik)
3. **Tercihler (opsiyonel, atlanabilir):** süre (hafta sonu / 3-5 gün / 1 hafta+), bütçe (₺ / ₺₺ / ₺₺₺), kiminle (yalnız / çift / arkadaşlar / aile), mevsim
4. **Sonuçlar:** Eşleşme yüzdesine göre sıralı şehir listesi + "Neden bu şehir?" açıklaması
5. **Şehir Detayı:** Kapak görseli, vibe uyum dağılımı, öne çıkan deneyimler, önerilen rotalar, harita
6. **Rota Detayı:** Gün gün zaman çizelgesi (durak, saat, süre, ulaşım notu) + haritada rota
7. **Deneyim Detayı:** Açıklama, ipuçları, tahmini süre/fiyat, konum
8. **Favoriler:** Şehir/rota/deneyim kaydetme (cihazda kalıcı)
9. **Profil/Ayarlar:** Dil (TR/EN), tema (açık/koyu/sistem), seçimleri sıfırla, onboarding'i tekrar göster

**MVP kapsamı:** Backend yok. Veri, **yerel mock veri + servis katmanı** ile sunulur; servis katmanı ileride gerçek API ile değiştirilebilecek şekilde soyutlanır. Kimlik doğrulama yok.

---

# 2. GELİŞTİRME ORTAMI KURULUMU (FAZ 0)

Kullanıcının bilgisayarında **Expo kurulu değil** ve Node.js'in kurulu olduğunu da varsayma. Aşağıdakileri **sırayla kontrol et, eksikse kur**. Her adımda önce kontrol komutunu çalıştır; araç zaten uygun sürümdeyse tekrar kurma.

## 2.1 İşletim sistemini tespit et
- macOS / Windows / Linux'a göre aşağıdaki uygun yolu izle. Tespit ettiğin OS'u rapora yaz.

## 2.2 Node.js (LTS)
- Kontrol: `node -v` ve `npm -v`
- Gereksinim: **Güncel Node.js LTS**. Expo'nun güncel dokümanındaki minimum Node sürümünü (https://docs.expo.dev/get-started/set-up-your-environment/) kontrol et ve ona uy.
- Kurulum yoksa veya sürüm eskiyse **sürüm yöneticisiyle** kur (sistem genelinde sudo ile kurma):
  - macOS/Linux: `nvm` → `nvm install --lts && nvm use --lts && nvm alias default 'lts/*'`
  - Windows: `nvm-windows` veya `fnm` → LTS sürümü kur ve aktif et
- Projeye `.nvmrc` dosyası ekle (kullanılan LTS major sürümü).

## 2.3 Git
- Kontrol: `git --version`. Yoksa kur (macOS: `xcode-select --install`; Windows: Git for Windows; Linux: paket yöneticisi).

## 2.4 Watchman (sadece macOS, önerilir)
- Kontrol: `watchman --version`. Yoksa ve Homebrew varsa: `brew install watchman`.

## 2.5 Expo CLI
- **Global `expo-cli` KURMA** (eski ve kullanımdan kalkmış). Expo CLI proje bağımlılığı olarak gelir ve `npx expo ...` ile çalışır.
- EAS CLI (build/yayın için, MVP'de opsiyonel): `npm install -g eas-cli` sadece build fazında gerekirse.

## 2.6 Çalıştırma hedefi (en az biri)
- **Fiziksel cihaz (en kolay yol):** App Store / Google Play'den **Expo Go** uygulamasını kur. Bilgisayar ve telefon aynı Wi-Fi ağında olmalı.
- **iOS Simülatör (sadece macOS):** Xcode + Command Line Tools, bir simülatör indir.
- **Android Emülatör:** Android Studio + bir AVD; `ANDROID_HOME` ortam değişkenini ayarla.
- Kullanıcıya hangisini kullandığını sor; cevap yoksa Expo Go ile devam et.

> **Kural:** MVP boyunca **Expo Go ile çalışabilir** kal. Expo Go'da çalışmayan (development build gerektiren) bir native kütüphane ekleme. Gerekirse önce gerekçesiyle rapor et.

## 2.7 Projeyi oluştur
```bash
npx create-expo-app@latest somewhere --template blank-typescript
cd somewhere
```
- Expo Router'ı resmi dokümandaki manuel kurulum adımlarıyla ekle (`npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar`), `package.json` içindeki `main` alanını `expo-router/entry` yap, `app.json` içine `scheme` ekle.
- Alternatif: `--template default` Router ile gelir; seçersen örnek ekranları ve örnek bileşenleri **tamamen temizle**.
- `git init` ve ilk commit: `chore: initialize expo project`

## 2.8 Kurulumu doğrula
```bash
npx expo-doctor
npx expo start
```
Uygulamanın Expo Go / simülatörde açıldığını doğrula.

**FAZ 0 KONTROLÜ:** `node -v`, `npx expo --version`, `npx expo-doctor` hatasız; uygulama cihazda açılıyor.

---

# 3. TEKNOLOJİ YIĞINI

> **Paket kurma kuralı:** Expo/React Native ile ilgili **tüm** paketleri `npx expo install <paket>` ile kur. Böylece SDK ile uyumlu sürüm gelir. Sadece saf JS geliştirme araçları (eslint, prettier, husky vb.) için `npm install -D` kullan.

| Alan | Seçim | Not |
|---|---|---|
| Framework | Expo (managed workflow, güncel stabil SDK) | Expo Go uyumlu |
| Dil | TypeScript (`strict: true`) | |
| Navigasyon | Expo Router (dosya tabanlı) | Stack + Tabs |
| Sunucu durumu / veri çekme | `@tanstack/react-query` | Servis katmanı üzerinden |
| İstemci durumu | `zustand` + `persist` middleware | |
| Kalıcı depolama | `@react-native-async-storage/async-storage` | Expo Go uyumlu |
| Şema / doğrulama | `zod` | Mock veri runtime doğrulaması |
| Listeler | `@shopify/flash-list` | Uzun listelerde |
| Görseller | `expo-image` | Cache + placeholder (blurhash) |
| Animasyon | `react-native-reanimated` + `react-native-gesture-handler` | |
| Harita | `react-native-maps` | Expo Go uyumlu |
| İkonlar | `@expo/vector-icons` | |
| Font | `expo-font` + `@expo-google-fonts/*` | |
| Dokunsal geri bildirim | `expo-haptics` | |
| Gradyan | `expo-linear-gradient` | |
| Çoklu dil | `i18next` + `react-i18next` + `expo-localization` | TR varsayılan, EN ikinci dil |
| Splash | `expo-splash-screen` | Font yüklenene kadar |
| Lint | ESLint (`npx expo lint` ile `eslint-config-expo`, flat config) | |
| Format | Prettier + `eslint-config-prettier` | |
| Test | `jest-expo` + `@testing-library/react-native` | |
| Git hook | `husky` + `lint-staged` | Commit öncesi lint + format |

**Yasak / kaçınılacaklar:** Redux, Axios (fetch yeterli), moment.js, lodash'ın tamamı (gerekirse tekil fonksiyon), UI kit kütüphaneleri (NativeBase, UI Kitten vb.), class component, inline style yağmuru, styled-components.

---

# 4. KLASÖR YAPISI

Bu yapıyı **birebir** uygula. Yeni bir dosyanın nereye gideceği belirsizse bu yapıdaki kurala göre karar ver.

```
somewhere/
├── app/                              # SADECE route dosyaları (Expo Router). İş mantığı yok.
│   ├── _layout.tsx                   # Root: providers, font, splash, tema
│   ├── index.tsx                     # Yönlendirme: onboarding görüldü mü? → /onboarding | /(tabs)
│   ├── onboarding.tsx
│   ├── +not-found.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx               # Tab bar
│   │   ├── index.tsx                 # Keşfet (vibe seçimi)
│   │   ├── favorites.tsx
│   │   └── profile.tsx
│   ├── preferences.tsx               # Tercihler (modal)
│   ├── results.tsx                   # Öneri sonuçları
│   ├── city/[cityId].tsx
│   ├── route/[routeId].tsx
│   └── experience/[experienceId].tsx
│
├── src/
│   ├── features/                     # Özellik bazlı modüller
│   │   ├── onboarding/
│   │   │   ├── components/
│   │   │   ├── screens/OnboardingScreen.tsx
│   │   │   └── index.ts              # Public API (barrel)
│   │   ├── vibes/
│   │   │   ├── components/           # VibeCard, VibeGrid, SelectedVibesBar
│   │   │   ├── hooks/                # useVibes
│   │   │   ├── screens/VibeSelectionScreen.tsx
│   │   │   ├── services/vibe.service.ts
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   ├── preferences/
│   │   ├── recommendations/
│   │   │   ├── engine/               # Saf öneri algoritması (UI'dan bağımsız)
│   │   │   │   ├── scoreCity.ts
│   │   │   │   ├── rankCities.ts
│   │   │   │   ├── buildExplanation.ts
│   │   │   │   └── __tests__/
│   │   │   ├── components/
│   │   │   ├── hooks/useRecommendations.ts
│   │   │   ├── screens/ResultsScreen.tsx
│   │   │   └── index.ts
│   │   ├── cities/
│   │   ├── routes/
│   │   ├── experiences/
│   │   ├── favorites/
│   │   └── settings/
│   │
│   ├── shared/
│   │   ├── ui/                       # Tasarım sistemi bileşenleri
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.styles.ts
│   │   │   │   ├── Button.test.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Text/ Card/ Chip/ Screen/ Header/ IconButton/
│   │   │   ├── EmptyState/ ErrorState/ Skeleton/ ProgressBar/
│   │   │   └── index.ts
│   │   ├── hooks/                    # useDebounce, useAppTheme vb.
│   │   ├── utils/                    # formatCurrency, formatDuration vb. (saf fonksiyonlar)
│   │   ├── constants/                # config, storage anahtarları, route isimleri
│   │   └── types/                    # Global ortak tipler
│   │
│   ├── theme/
│   │   ├── colors.ts                 # light + dark paleti
│   │   ├── spacing.ts                # 4pt grid
│   │   ├── typography.ts
│   │   ├── radius.ts
│   │   ├── shadows.ts
│   │   ├── vibeColors.ts             # Her vibe'ın renk/gradyan eşlemesi
│   │   ├── ThemeProvider.tsx
│   │   └── index.ts
│   │
│   ├── store/                        # Zustand store'ları
│   │   ├── useSelectionStore.ts      # Seçilen vibe'lar + tercihler
│   │   ├── useFavoritesStore.ts
│   │   ├── useSettingsStore.ts       # Dil, tema, onboarding durumu
│   │   └── storage.ts                # AsyncStorage adapter
│   │
│   ├── data/
│   │   ├── mock/                     # vibes.ts, cities.ts, routes.ts, experiences.ts
│   │   ├── schemas/                  # zod şemaları
│   │   └── repository/               # DataRepository arayüzü + MockRepository
│   │
│   ├── lib/
│   │   ├── queryClient.ts
│   │   └── i18n.ts
│   │
│   └── i18n/
│       └── locales/
│           ├── tr.json
│           └── en.json
│
├── assets/
│   ├── images/
│   └── fonts/
├── docs/                             # Mimari notlar, karar kayıtları (ADR)
├── .husky/
├── .nvmrc
├── .prettierrc
├── eslint.config.js
├── jest.config.js
├── tsconfig.json
├── app.json
└── README.md
```

**Klasör kuralları:**
1. `app/` içindeki route dosyaları **ince** olur: sadece parametreyi okur ve `src/features/*/screens` içindeki ekranı render eder (en fazla ~15 satır).
2. Bir feature, başka bir feature'ın **iç dosyalarını import edemez**; sadece `index.ts` üzerinden export edilenleri kullanır.
3. `shared/` hiçbir `features/` modülünü import edemez (bağımlılık yönü: `app → features → shared/theme/store/data/lib`).
4. `recommendations/engine` içinde **React, React Native veya store importu yasak**: sadece saf TypeScript fonksiyonları.
5. Her UI bileşeni kendi klasöründe: `Component.tsx`, `Component.styles.ts`, gerekiyorsa `Component.test.tsx`, `index.ts`.
6. Path alias kullan: `@/` → `src/`. Göreli import en fazla bir seviye yukarı (`../`) olabilir; daha derin göreli import yasak.

---

# 5. VERİ MODELİ

Tüm tipleri **zod şemasından türet** (`z.infer`). Elle ayrı interface yazıp şemayla çift tutma.

```ts
// src/data/schemas/vibe.schema.ts
VibeId: string (ör. 'sea_calm')
Vibe {
  id: VibeId
  titleKey: string          // i18n anahtarı
  descriptionKey: string
  icon: string              // @expo/vector-icons adı
  imageUrl: string
  colorToken: string        // theme/vibeColors anahtarı
}

// src/data/schemas/city.schema.ts
City {
  id: string
  name: string
  country: string
  region: string
  coordinates: { latitude: number; longitude: number }
  coverImageUrl: string
  blurhash?: string
  summaryKey: string
  vibeScores: Record<VibeId, number>    // 0–100: şehrin her vibe'a uyumu
  budgetLevel: 1 | 2 | 3
  bestSeasons: Season[]                 // 'spring' | 'summer' | 'autumn' | 'winter'
  idealDuration: Duration[]             // 'weekend' | 'short' | 'long'
  suitableFor: Companion[]              // 'solo' | 'couple' | 'friends' | 'family'
  highlightExperienceIds: string[]
  routeIds: string[]
}

// src/data/schemas/route.schema.ts
Route {
  id: string
  cityId: string
  titleKey: string
  primaryVibe: VibeId
  durationDays: number
  days: Array<{
    dayNumber: number
    titleKey: string
    stops: Array<{
      id: string
      name: string
      time?: string                     // 'HH:mm'
      durationMinutes: number
      coordinates: { latitude: number; longitude: number }
      noteKey?: string
      experienceId?: string
    }>
  }>
}

// src/data/schemas/experience.schema.ts
Experience {
  id: string
  cityId: string
  vibeIds: VibeId[]
  titleKey: string
  descriptionKey: string
  imageUrl: string
  durationMinutes: number
  priceLevel: 0 | 1 | 2 | 3             // 0 = ücretsiz
  coordinates: { latitude: number; longitude: number }
  tipsKeys: string[]
}
```

**Mock veri gereksinimleri:**
- En az **12 şehir**, ağırlıklı Türkiye (ör. Kaş, Bozcaada, Ayvalık, Mardin, Safranbolu, İstanbul–Kadıköy/Beyoğlu, Bodrum, Rize–Ayder, Kapadokya, Fethiye, Gökçeada, İzmir), isteğe bağlı 2–3 yurt dışı.
- Her şehir için en az **4 deneyim** ve **1–2 rota**.
- `vibeScores` gerçekçi ve **birbirinden ayrışan** değerler olmalı (ör. Kaş: `sea_calm` 92, `nightlife` 35).
- Görseller için telifsiz kaynak URL'leri (Unsplash) kullan, `blurhash` ekle.
- Uygulama açılışında ve testlerde tüm mock veri zod ile `parse` edilir; geçersiz veri **test aşamasında** yakalanır.

**Repository katmanı:**
```ts
// src/data/repository/DataRepository.ts
export interface DataRepository {
  getVibes(): Promise<Vibe[]>;
  getCities(): Promise<City[]>;
  getCityById(id: string): Promise<City | null>;
  getRouteById(id: string): Promise<Route | null>;
  getRoutesByCity(cityId: string): Promise<Route[]>;
  getExperienceById(id: string): Promise<Experience | null>;
  getExperiencesByCity(cityId: string): Promise<Experience[]>;
}
```
- `MockRepository` bu arayüzü uygular, ağ gecikmesini simüle eder (`300–700ms`, `config` ile kapatılabilir).
- UI ve hook'lar repository'ye **sadece arayüz üzerinden** erişir; ileride `ApiRepository` eklemek tek satırlık değişiklik olmalı.

---

# 6. ÖNERİ MOTORU (ÇEKİRDEK İŞ MANTIĞI)

`src/features/recommendations/engine/` içinde saf fonksiyonlar:

**Girdi:**
```ts
RecommendationInput {
  selectedVibes: VibeId[]                 // sıralı, 1–3 adet; ilk = en önemli
  preferences?: {
    duration?: Duration
    budget?: 1 | 2 | 3
    companion?: Companion
    season?: Season
  }
}
```

**Skorlama algoritması (`scoreCity`):**
1. **Vibe skoru (ağırlık %70):** Seçim sırasına göre ağırlıklar: 1 vibe → `[1]`, 2 vibe → `[0.6, 0.4]`, 3 vibe → `[0.5, 0.3, 0.2]`. `vibeScore = Σ (city.vibeScores[v] × w)`.
2. **Tercih uyumu (ağırlık %30):** Her doldurulmuş tercih için uyum 0–100 puan:
   - bütçe: eşitse 100, 1 seviye farkta 50, 2 seviyede 0
   - süre / mevsim / kiminle: listede varsa 100, yoksa 30
   - Tercih hiç girilmemişse bu bileşen hesaba katılmaz; vibe skoru %100 ağırlık alır.
3. `matchPercent = round(clamp(0, 100, toplam))`
4. Vibe skoru 40'ın altındaysa şehir elenir (eşik `config` sabitinde).

**`rankCities`:** Skora göre azalan sırala. Eşitlikte önce birincil vibe skoru yüksek olan, sonra alfabetik. En fazla 10 sonuç.

**`buildExplanation`:** Her sonuç için "Neden bu şehir?" metni üreten **i18n anahtarı + parametre** listesi döndür (ör. `{ key: 'why.strongVibe', params: { vibe: 'sea_calm', score: 92 } }`). Metni motor üretmez, UI çevirir.

**Test zorunluluğu:** Motor için birim testleri; tek vibe, üç vibe, tercihsiz, tüm tercihler, eşik altı eleme, eşitlik sıralaması, boş giriş (hata yerine boş liste) senaryoları. Hedef **%100 satır kapsaması**.

---

# 7. TASARIM SİSTEMİ VE UI KURALLARI

**Görsel dil:** Seyahat ilhamı veren, ferah, büyük görsel ağırlıklı, sakin renkler. Her vibe'ın kendine ait rengi/gradyanı var (ör. `sea_calm` turkuaz-mavi, `nightlife` mor-pembe, `historic_streets` terracotta-kum, `nature` yeşil-yosun). Kartlar yuvarlak köşeli (16–24), yumuşak gölgeli.

**Token kuralları:**
- Renk, boşluk, font boyutu, radius, gölge değerleri **sadece** `src/theme` token'larından gelir. Bileşende `'#FFF'`, `padding: 13` gibi **sihirli değer yasak**.
- Boşluk sistemi 4pt grid: `xs=4, sm=8, md=12, lg=16, xl=24, xxl=32, xxxl=48`.
- Tipografi ölçeği: `display, h1, h2, h3, body, bodySmall, caption, label` (font ailesi, boyut, satır yüksekliği, ağırlık tanımlı).
- Açık ve koyu tema **ikisi de** eksiksiz; tüm bileşenler `useAppTheme()` ile temaya bağlı. Sistem temasını takip etme varsayılan.
- Stiller `StyleSheet.create` ile `*.styles.ts` dosyasında; temaya bağlı stiller için `makeStyles(theme)` deseni kullan ve `useMemo` ile önbelleğe al.

**Etkileşim ve animasyon:**
- Vibe kartı seçimi: ölçek + kenarlık animasyonu (Reanimated), `expo-haptics` hafif titreşim, seçim sırası rozet olarak görünür (1, 2, 3).
- 3'ten fazla seçim denenirse kart sallanır ve bilgilendirici mesaj gösterilir.
- Sonuçlar ekranında eşleşme yüzdesi animasyonlu ilerleme çubuğuyla gelir.
- Ekran geçişleri Expo Router'ın native geçişleri; şehir kapak görselinde parallax header.
- Tüm animasyonlar UI thread'inde (Reanimated worklet); sistem "hareketi azalt" ayarına saygı göster (`useReducedMotion`).

**Her veri ekranında 4 durum zorunlu:** `loading` (Skeleton), `error` (ErrorState + "Tekrar dene"), `empty` (EmptyState + yönlendirme), `success`.

---

# 8. KOD KALİTESİ KURALLARI (HİÇBİRİ ATLANMAZ)

## 8.1 TypeScript
- `tsconfig.json`: `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitReturns: true`, `noFallthroughCasesInSwitch: true`, `exactOptionalPropertyTypes: true`, `forceConsistentCasingInFileNames: true`.
- `any` **yasak**. Bilinmeyen veri için `unknown` + zod ile daralt.
- `as` ile tip zorlama yasak (istisna: `as const`). Non-null assertion (`!`) yasak.
- `enum` yerine `as const` nesne + union type.
- Bileşen prop'ları `type XProps = {...}` olarak tanımlanır ve export edilir.
- Fonksiyonların dönüş tipleri public API'de (export edilen fonksiyonlarda) açıkça yazılır.

## 8.2 React / React Native
- Sadece fonksiyonel bileşen + hook. Class component yasak.
- **Named export** kullan. `default export` sadece `app/` route dosyalarında (Expo Router zorunluluğu).
- Bir bileşen dosyası **en fazla ~150 satır**; aşıyorsa alt bileşenlere böl. Bir fonksiyon en fazla ~40 satır.
- İş mantığı bileşende değil, **custom hook** veya saf fonksiyonda.
- `useEffect` sadece dış sistemle senkronizasyon için; türetilebilen state'i `useEffect` ile hesaplama (render sırasında hesapla veya `useMemo`).
- `React.memo`, `useCallback`, `useMemo` sadece ölçülebilir fayda varsa (liste öğeleri, ağır hesaplamalar, memo'lu bileşene geçen callback'ler). Her yere gelişigüzel serpiştirme.
- Listeler `FlashList` (uzun) veya `FlatList` ile; `ScrollView` + `.map()` ile uzun liste yasak. `keyExtractor` stabil id kullanır, index kullanmaz.
- Inline arrow function ve inline stil nesnesi liste öğelerinde yasak.
- Zustand store'lardan **selector ile** oku (`useStore(s => s.x)`); tüm store'u destructure etme.
- Sunucu (repository) verisi **sadece React Query** ile; Zustand'a kopyalanmaz. Query key'leri tek bir `queryKeys` fabrikasında tanımlanır.
- Ekranlar `Screen` wrapper'ı (SafeArea + StatusBar + arka plan) kullanır.

## 8.3 Metin ve i18n
- Kullanıcıya görünen **hiçbir metin** kodda sabit yazılmaz; hepsi `t('...')` ile `tr.json` / `en.json`'dan gelir.
- Anahtar adlandırma: `feature.screen.element` (ör. `vibes.selection.title`).
- TR ve EN dosyaları **aynı anahtar setine** sahip olmalı; bunu kontrol eden bir test yaz.
- Para, tarih, süre biçimlendirme `Intl` tabanlı `shared/utils` fonksiyonlarıyla, aktif dile göre.

## 8.4 Erişilebilirlik (a11y)
- Her dokunulabilir öğede `accessibilityRole`, `accessibilityLabel` ve gerektiğinde `accessibilityState` (ör. `{ selected: true }`) ve `accessibilityHint`.
- Minimum dokunma alanı **44×44 pt** (gerekirse `hitSlop`).
- Metin/arka plan kontrastı WCAG AA (≥ 4.5:1 normal metin) iki temada da.
- Dinamik yazı boyutu desteklenir; metinler kırpılmaz, `maxFontSizeMultiplier` makul sınırla.
- Görsellerde anlamlı `accessibilityLabel`; dekoratif görseller erişilebilirlikten gizlenir.

## 8.5 Performans
- Görseller `expo-image` ile, `contentFit`, `transition`, `placeholder` (blurhash) ve `cachePolicy` ayarlı.
- Fontlar ve kritik veriler hazır olana kadar splash ekranı açık kalır; sonra kapanır.
- Ağır hesaplamalar (öneri motoru) `useMemo` veya query `select` içinde; her render'da tekrar çalışmaz.
- Gereksiz yeniden render'ı önlemek için store selector'ları ve stabil prop'lar.

## 8.6 Hata yönetimi
- Root'ta bir **Error Boundary** (Expo Router `ErrorBoundary` export'u) ve kullanıcı dostu hata ekranı.
- Repository hataları yutulmaz; React Query üzerinden UI'ya `error` durumu olarak ulaşır.
- Geçersiz route parametresi (ör. olmayan `cityId`) → anlamlı "bulunamadı" ekranı, çökme yok.
- `console.log` commit'lenmez (ESLint `no-console` = error; sadece `__DEV__` korumalı bir `logger` util'i serbest).

## 8.7 Adlandırma
| Öğe | Kural | Örnek |
|---|---|---|
| Bileşen / dosya | PascalCase | `VibeCard.tsx` |
| Hook | `use` + camelCase | `useRecommendations.ts` |
| Saf fonksiyon dosyası | camelCase | `scoreCity.ts` |
| Servis | `x.service.ts` | `vibe.service.ts` |
| Şema | `x.schema.ts` | `city.schema.ts` |
| Store | `useXStore.ts` | `useFavoritesStore.ts` |
| Sabit | UPPER_SNAKE_CASE | `MAX_SELECTED_VIBES` |
| Tip | PascalCase, `I` ön eki yok | `City`, `VibeCardProps` |
| Boolean | `is/has/should/can` ön eki | `isSelected` |
| Event prop | `onX`, handler `handleX` | `onPress` / `handlePress` |
| Route dosyası | kebab-case / `[param]` | `city/[cityId].tsx` |

## 8.8 Import sırası (ESLint ile zorunlu)
1. React / React Native
2. Harici paketler
3. `@/` alias importları
4. Göreli importlar
5. Stil ve tip importları (`import type` kullan)
Gruplar arası boş satır; grup içi alfabetik.

## 8.9 ESLint kuralları (en az)
- `eslint-config-expo` + `@typescript-eslint/recommended-type-checked` (veya strict)
- `@typescript-eslint/no-explicit-any: error`
- `@typescript-eslint/no-non-null-assertion: error`
- `@typescript-eslint/consistent-type-imports: error`
- `no-console: error`
- `react-hooks/rules-of-hooks: error`, `react-hooks/exhaustive-deps: error`
- `import/order` (yukarıdaki sıra), `import/no-cycle: error`
- `react-native/no-inline-styles: error`, `react-native/no-unused-styles: warn`, `react-native/no-color-literals: error` (`eslint-plugin-react-native`)
- `no-restricted-imports`: feature iç dosyalarına ve `engine/` içinden React'e erişimi engelle
- Prettier ile çakışan kurallar kapalı (`eslint-config-prettier`)

**Prettier:** `singleQuote: true`, `trailingComma: 'all'`, `printWidth: 100`, `semi: true`, `arrowParens: 'always'`.

## 8.10 Test
- `jest-expo` preset'i; `@testing-library/react-native`.
- **Zorunlu testler:**
  - Öneri motoru: %100 kapsama
  - Tüm zod şemaları + mock verinin şemaya uygunluğu
  - Zustand store'ları (seçim ekleme/çıkarma, 3 sınırı, sıra koruma, favori toggle, persist)
  - `shared/utils` fonksiyonları
  - `shared/ui` temel bileşenleri (Button, Chip, Card): render + etkileşim + a11y özellikleri
  - Ekran testleri: VibeSelection (seç → devam), Results (loading/empty/success), CityDetail (bulunamadı durumu)
  - i18n anahtar eşitliği (tr ↔ en)
- Kullanıcı gözünden test et (`getByRole`, `getByText`); implementasyon detayı (state, iç fonksiyon) test etme.
- Genel kapsama hedefi: satır **≥ %80**; `jest.config.js` içinde `coverageThreshold` ile zorunlu kıl.

## 8.11 Git
- **Conventional Commits:** `feat:`, `fix:`, `refactor:`, `test:`, `chore:`, `docs:`, `style:`, `perf:`
- Her faz en az bir anlamlı commit; dev "her şey" commit'i yasak.
- `husky` pre-commit → `lint-staged` (eslint --fix + prettier değişen dosyalarda).
- `husky` pre-push → `npm run typecheck && npm test`.
- `.gitignore` Expo varsayılanı + `.env*`, `coverage/`.

## 8.12 package.json script'leri
```json
{
  "start": "expo start",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "lint": "expo lint",
  "lint:fix": "expo lint --fix",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "typecheck": "tsc --noEmit",
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage",
  "doctor": "expo-doctor",
  "validate": "npm run typecheck && npm run lint && npm run format:check && npm run test:coverage"
}
```

---

# 9. GELİŞTİRME FAZLARI

Her fazın sonunda **"Faz Kontrolü"** çalıştırılır: `npm run validate` + `npx expo-doctor` hatasız + uygulama cihazda açılıyor ve o fazın özelliği elle doğrulandı. (Faz 0 ve 1'de henüz olmayan adımlar hariç.)

### FAZ 0 — Ortam kurulumu
Bölüm 2'deki her şey.

### FAZ 1 — Proje iskeleti ve araçlar
- TypeScript strict ayarları, path alias (`@/*`, hem `tsconfig` hem Babel/Metro tarafında çalıştığını doğrula)
- ESLint, Prettier, Jest, Husky, lint-staged kurulumu ve yapılandırması
- Bölüm 4'teki klasör yapısı (boş klasörlere `index.ts` veya `.gitkeep`)
- `README.md`: kurulum, script'ler, mimari özet, klasör yapısı
- Kontrol: `npm run typecheck`, `npm run lint`, `npm test` (örnek test) geçer

### FAZ 2 — Tasarım sistemi ve altyapı
- Theme token'ları (açık/koyu), `ThemeProvider`, `useAppTheme`
- Fontlar + splash yönetimi
- i18n kurulumu (cihaz dilinden başlangıç, TR fallback)
- `shared/ui` bileşenleri: Text, Button, Card, Chip, IconButton, Screen, Header, Skeleton, EmptyState, ErrorState, ProgressBar + testleri
- React Query client, Zustand storage adapter
- Root layout: tüm provider'lar (GestureHandlerRootView, SafeAreaProvider, QueryClientProvider, ThemeProvider), Error Boundary

### FAZ 3 — Veri katmanı
- zod şemaları, mock veri (Bölüm 5 gereksinimleri), `DataRepository` + `MockRepository`
- `queryKeys` fabrikası, feature servisleri ve React Query hook'ları
- Şema + mock veri testleri

### FAZ 4 — Öneri motoru
- `scoreCity`, `rankCities`, `buildExplanation` + %100 kapsamalı testler
- `useRecommendations` hook'u (seçim store'u + repository → sonuç)

### FAZ 5 — Navigasyon ve akış
- Tüm route dosyaları, tab bar, modal tercih ekranı, `+not-found`
- Onboarding (ilk açılışta bir kez; durum persist edilir)
- `index.tsx` yönlendirme mantığı

### FAZ 6 — Ana özellik ekranları
- Vibe Seçimi (animasyon, haptics, 1–3 sınırı, sıralı rozetler, "Devam" butonu seçim yokken pasif)
- Tercihler (atlanabilir, "Temizle")
- Sonuçlar (eşleşme %, "Neden bu şehir?", 4 durum)
- Şehir Detayı (parallax kapak, vibe uyum çubukları, deneyimler, rotalar, harita)
- Rota Detayı (gün sekmeleri, zaman çizelgesi, haritada polyline)
- Deneyim Detayı

### FAZ 7 — Favoriler ve Ayarlar
- Şehir/rota/deneyim favorileme (kalp ikonu, haptics, persist), Favoriler ekranı (tür filtreli, boş durum)
- Profil/Ayarlar: dil, tema, seçimleri sıfırla, onboarding'i tekrar göster, uygulama sürümü

### FAZ 8 — Cilalama ve kalite
- Tüm ekranlarda a11y denetimi (VoiceOver/TalkBack ile en az ana akış)
- Koyu tema ve EN dili ile tüm ekranların gözden geçirilmesi
- Büyük yazı boyutu testi
- Performans: liste kaydırma akıcılığı, gereksiz render kontrolü
- Kapsama eşiği ≥ %80 doğrulaması
- `app.json`: isim, slug, ikon, splash, `userInterfaceStyle: automatic`, bundle id / package adı

### FAZ 9 — (Opsiyonel) Build hazırlığı
- `eas-cli` kurulumu, `eas.json` (development / preview / production profilleri)
- Bu fazı kullanıcı onayı olmadan başlatma.

---

# 10. TAMAMLANMA TANIMI (DEFINITION OF DONE)

Bir özellik/faz ancak şunların **hepsi** sağlandığında bitmiş sayılır:
- [ ] `npm run typecheck` → 0 hata
- [ ] `npm run lint` → 0 hata, 0 uyarı
- [ ] `npm run format:check` → temiz
- [ ] `npm run test:coverage` → tüm testler geçer, eşikler sağlanır
- [ ] `npx expo-doctor` → sorun yok
- [ ] Uygulama Expo Go/simülatörde açılıyor, kırmızı/sarı ekran (LogBox uyarısı) yok
- [ ] Yeni metinler TR + EN'de mevcut
- [ ] Yeni ekran loading/error/empty/success durumlarını karşılıyor
- [ ] Açık + koyu temada doğru görünüyor
- [ ] Dokunulabilir öğelerde a11y prop'ları ve 44pt alan var
- [ ] Sihirli değer yok, `any` yok, `console.log` yok, inline stil yok
- [ ] Conventional commit ile commit'lendi

---

# 11. BAŞLA

1. Önce Faz 0'ı yap: işletim sistemini tespit et, eksik araçları kur, projeyi oluştur ve çalıştır.
2. Kullanıcıya hangi çalıştırma hedefini (Expo Go / iOS Simülatör / Android Emülatör) kullanacağını sor.
3. Ardından fazları sırayla uygula; her faz sonunda kontrol + kısa rapor ver.
