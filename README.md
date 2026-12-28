<p align="center"><img src="docs/logo/puls.svg" width="240" alt="GAIN"></p>

# GAIN — Twój asystent

GAIN to prototyp polskojęzycznego asystenta do projektowania automatyzacji. Użytkownik może zacząć od własnego polecenia lub gotowego szablonu, dopracować pomysł w wątku i zapisać konfigurację w przeglądarce.

**Stan projektu** — działa warstwa interfejsu. Model AI, połączenia z usługami i wykonywanie harmonogramów wymagają podłączenia backendu. Wysłanie wiadomości zapisuje szkic. Nie uruchamia żadnej operacji w zewnętrznym systemie.

## Dlaczego cztery obszary?

Nazwa GAIN pochodzi od **Generate, Automate, Integrate, Navigate**. Każdy obszar odpowiada na inne pytanie. Użytkownik wybiera go według efektu, jaki chce uzyskać. Kolory pomagają odnaleźć powiązane szablony w bibliotece.

| Obszar | Pytanie użytkownika | Przykładowe polecenie | Szablony na stronie głównej |
| --- | --- | --- | --- |
| 🟢 **G · Generuj** | Co chcę stworzyć? | Przygotuj odpowiedź na pytanie o zwrot towaru na podstawie firmowego FAQ. | Chatbot firmowy, Tworzenie dokumentów |
| 🔵 **A · Automatyzuj** | Co ma się powtarzać i kiedy? | Po wpłynięciu faktury odczytaj termin płatności i przekaż dokument do akceptacji. | Obsługa zamówień, Obieg faktur |
| 🟣 **I · Integruj** | Które systemy mają wymieniać dane? | Porównaj kontakty w sklepie i CRM po adresie e-mail. Wskaż duplikaty. | Synchronizacja danych, Baza klientów |
| 🟠 **N · Nawiguj** | Co wymaga mojej uwagi lub decyzji? | Wskaż zamówienia z największym opóźnieniem i zasugeruj kolejność interwencji. | Monitoring procesów, Raport sprzedaży |

### Jeden proces może łączyć wszystkie obszary

Wyobraź sobie poniedziałkowy raport sprzedaży. **Integruj** określa, skąd pochodzą dane o zamówieniach i klientach. **Automatyzuj** ustala, że raport ma powstawać co poniedziałek o 9.00. **Nawiguj** pomaga wskazać produkty z największym spadkiem sprzedaży. **Generuj** zamienia wnioski w krótką wiadomość dla zespołu.

To przykład docelowego procesu. W obecnej wersji wybór kafelka filtruje szablony i ustawia kategorię szkicu. Każda konfiguracja ma jeden główny obszar. Pozostałe wymagania można zapisać w opisie zadania.

## Jak sprawdzić prototyp

1. Na [stronie głównej](docs/index.html) wybierz **Integruj**. W [bibliotece](docs/projekt/index.html) otwórz **Synchronizację danych**. Aby ponownie zobaczyć wszystkie szablony, wybierz tryb **gAIn**.
2. Dostosuj polecenie i naciśnij Enter. Shift+Enter dodaje nowy wiersz. Kolejne wiadomości trafiają do tego samego czatu.
3. Kliknij **Otwórz szkic** pod wiadomością. Pobierz JSON lub wybierz **Otwórz kreator**. W trybie ogólnym kreator domyślnie wybiera obszar Generuj.
4. W [kreatorze](docs/kreator/index.html) ustaw nazwę, obszar i wyzwalacz. Zapisany szkic znajdziesz w sekcji **Moje automatyzacje**. Przycisk **+** przy polu wiadomości otwiera pusty kreator.
5. W lewym panelu wyszukaj fragment dowolnej wiadomości, wróć do rozmowy lub wybierz **Nowy czat**. Na mniejszych ekranach rozwiń **Historię czatów**.

## Uruchomienie lokalne

Na macOS otwórz plik **Uruchom gAIn.command** lub wykonaj w katalogu projektu poniższe polecenie. Wymagany jest Python 3.9 lub nowszy.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory docs
```

Otwórz [localhost:4173](http://localhost:4173). Serwer zatrzymasz przez Ctrl+C. Z Node.js 20+ i npm możesz też użyć polecenia `npm start`. Projekt nie wymaga instalowania paczek.

## Dane i prywatność

- Historia rozmów i konfiguracje są przechowywane w localStorage dla danego adresu i profilu przeglądarki. Dane z localhost nie pojawią się automatycznie na GitHub Pages. Wyczyszczenie danych witryny usuwa lokalne zapisy.
- Eksport JSON zawiera nazwy dołączonych plików. Zawartość plików pozostaje na urządzeniu. Tekst szkicu trafia do kreatora przez fragment adresu URL, więc unikaj danych poufnych.
- Dyktowanie zależy od przeglądarki i może korzystać z usługi sieciowej jej dostawcy.

## Rozwój i publikacja

| Plik lub katalog | Rola |
| --- | --- |
| `build.js` | Definicje obszarów, szablonów i ikon oraz generator strony startowej, biblioteki i gwiazd |
| `docs/app.js`, `docs/sidebar.js` | Polecenia, eksport szkiców i historia czatów |
| `docs/style.css` | Układ responsywny, kolory i animacje tła |
| `docs/kreator/` | Samodzielny kreator konfiguracji |
| `docs/logo/` | [Trzy propozycje logo](docs/logo/index.html). W interfejsie użyto wariantu Puls |
| `app.test.js` | Testy odnośników, filtrowania, eksportu i historii rozmów |

Po zmianach w generatorze uruchom `npm run build`, a następnie `npm test`. Do repozytorium dołącz także wygenerowane pliki z katalogu docs. Bezpośrednie zmiany w docs/index.html i docs/projekt/index.html zostaną zastąpione podczas kolejnego generowania.

Aby opublikować prototyp w [repozytorium Inferly-Lab/GAIN-interface](https://github.com/Inferly-Lab/GAIN-interface), w ustawieniach GitHub Pages wybierz **Deploy from a branch**, gałąź zawierającą projekt i katalog **/docs**.
# GAIN-interface
# GAIN-interface
