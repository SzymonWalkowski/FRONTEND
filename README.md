# Walsify Frontend – Next.js High-Performance Client 🎧

Zaawansowana aplikacja kliencka zbudowana w oparciu o framework **Next.js**, wykorzystująca architekturę App Router, GraphQL oraz zaawansowane zarządzanie stanem.

## 🚀 Technologie i Funkcje
- **Framework**: Next.js 14/15 (App Router)
- **Data Fetching**:
    - **React Query**: Dla cache'owania i synchronizacji danych REST API.
    - **Apollo Client**: Integracja z GraphQL (lib/apollo-client.js).
- **Stylizacja**: Zaawansowany **SASS (SCSS)** z podziałem modułowym na komponenty i zmienne.
- **Internacjonalizacja (i18n)**: Własny mechanizm tłumaczeń (LanguageContext + translations.js).
- **Testowanie & Jakość**:
    - **Storybook**: Dokumentacja i izolowane testowanie komponentów UI (`TrackCard.stories.jsx`).
    - **Jest/React Testing Library**: Testy jednostkowe komponentów (`TrackCard.test.jsx`).

## 📁 Szczegółowa Struktura Plików

### 🗺️ Routing (app/)
- **`(auth)/`**: Logika uwierzytelniania (Login/Register). Wykorzystuje dedykowane style `_auth.scss`.
- **`(main)/`**: Główny interfejs aplikacji (Search, Library, Playlists).
- **`api/music/`**: Route Handler do serwerowej obsługi danych muzycznych.

### 🏗️ Komponenty (components/)
- **`layout/`**: Kluczowe elementy interfejsu (SideBar, PlayerBar, BottomNav) zapewniające spójność UX.
- **`providers/`**: Globalne kontenery stanów (MainProvider), łączące Context API dla Auth, Player i i18n.
- **`ui/`**: Generyczne komponenty interfejsu (np. LanguageSwitcher).

### 🧠 Logika i Stan (context/ & hooks/)
- **`AuthContext.jsx`**: Zarządzanie sesją JWT i integracja z backendowym systemem ról.
- **`PlayerContext.jsx` & `useAudio.js`**: Kompleksowa logika odtwarzacza audio (play/pause/skip).
- **`useDebounce.js`**: Optymalizacja wyszukiwarki (ograniczenie liczby zapytań do API).

### 🛠️ Biblioteki i Konfiguracja (lib/)
- **`react-query.js`**: Konfiguracja QueryClient dla optymalnego fetchingu danych z backendu.
- **`translations.js`**: Słownik wspierający wielojęzyczność aplikacji.

---

## 🛠️ Instrukcja Deweloperska

### Uruchomienie lokalne
```bash
npm install
npm run dev

npm run test          # Uruchomienie testów Jest
npm run storybook     # Start środowiska Storybook

npm run build
npm run start