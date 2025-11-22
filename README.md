# Karolina Kędzior - Warsztaty i Terapia dla Dzieci

Profesjonalna strona internetowa dla Pani Karoliny Kędzior, oferująca warsztaty i terapię dla dzieci.

## Technologie

*   **Next.js 16**: Framework React do budowy aplikacji webowych.
*   **Tailwind CSS v4**: Nowoczesny framework CSS do stylizacji.
*   **GSAP**: Biblioteka do zaawansowanych animacji.
*   **Geist Font**: Nowoczesna typografia.

## Uruchomienie projektu

1.  Zainstaluj zależności:
    ```bash
    npm install
    ```

2.  Uruchom serwer deweloperski:
    ```bash
    npm run dev
    ```

3.  Otwórz [http://localhost:3000](http://localhost:3000) w przeglądarce.

## Struktura projektu

*   `src/app`: Główny katalog aplikacji (Next.js App Router).
*   `src/components`: Komponenty React (Hero, About, Workshops, Methodology, Contact, Navbar, Footer).
*   `src/app/globals.css`: Globalne style i konfiguracja Tailwind v4.

## Integracja z CMS (Strapi)

Projekt posiada zintegrowany system CMS Strapi w katalogu `cms`.

### Uruchomienie Strapi

1.  Otwórz nowy terminal.
2.  Przejdź do katalogu cms:
    ```bash
    cd cms
    ```
3.  Uruchom serwer deweloperski:
    ```bash
    npm run develop
    ```
4.  Otwórz panel administratora pod adresem [http://localhost:1337/admin](http://localhost:1337/admin).
5.  Utwórz pierwsze konto administratora.

### Konfiguracja Treści

1.  W panelu Strapi przejdź do **Content Manager**.
2.  Dodaj nowe wpisy w kolekcji **Workshop** (Warsztaty).
    *   Wypełnij pola: Title, Description, Icon (np. emoji), Color (np. `bg-primary`).
    *   **Ważne:** Pamiętaj o opublikowaniu wpisu (przycisk **Publish**).

### Uprawnienia API

Aby strona mogła pobierać dane, musisz udostępnić API publicznie:
1.  Przejdź do **Settings** > **Users & Permissions Plugin** > **Roles**.
2.  Wybierz rolę **Public**.
3.  W sekcji **Workshop**, zaznacz `find` oraz `findOne`.
4.  Zapisz zmiany (**Save**).

Teraz strona automatycznie pobierze dodane warsztaty! Jeśli nie dodasz żadnych, wyświetlą się domyślne.

## Dostępność (Accessibility)

Strona została zaprojektowana z myślą o dostępności:
*   Odpowiedni kontrast kolorów.
*   Semantyczne znaczniki HTML.
*   Obsługa klawiatury.
*   Teksty alternatywne dla obrazów.
