import {
    Zap,
    Shield,
    Kayak,
    Ship,
    Users,
    HeartHandshake,
    MessageCircleHeart,
    Sun,
    Smile,
    Smartphone,
    Wifi,
    Signpost
} from "lucide-react";

export const programsData = [
    {
        title: "Akademia Mocy",
        description: "Autorski program łączący Trening Zastępowania Agresji (TZA) z nauką samodzielności. Pomagamy młodzieży zamieniać złość w konstruktywne działanie i budować zdrowe relacje rówieśnicze.",
        icon: Zap,
        color: "bg-primary"
    },
    {
        title: "Profilaktyka w Kajaku",
        description: "Wykorzystujemy turystykę wodną jako narzędzie terapeutyczne. Spływy z naszą kadrą to nie tylko rekreacja, to nauka współpracy w osadzie, odpowiedzialności za innych i pokonywania własnych słabości.",
        icon: Kayak,
        color: "bg-highlight"
    },
    {
        title: "Szkoła dla Rodziców i Wychowawców",
        description: "Wspieramy dorosłych w budowaniu lepszego kontaktu z dziećmi. Prowadzimy certyfikowane warsztaty oparte na empatii i skutecznej komunikacji (metoda „Jak mówić, żeby dzieci nas słuchały”).",
        icon: HeartHandshake,
        color: "bg-accent"
    }
];

export const workshopsData = [
    {
        id: "relacje",
        title: "Ścieżka Relacji",
        subtitle: "TZA i Emocje",
        icon: MessageCircleHeart,
        description: "Budowanie zgranej klasy bez agresji i mowy nienawiści. Tematy: 1, 2, 5, 8, 9.",
        topics: [
            {
                id: "temat-1",
                title: "Temat 1: \"Złość pod kontrolą\" – trening uważności i empatii",
                target: "Uczniowie klas IV-VIII oraz szkół ponadpodstawowych",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Podczas 90-minutowego spotkania nie oceniamy. Analizujemy mechanizm złości z trzech perspektyw. Uczymy, jak zatrzymać \"lawinę agresji\", zanim wyrządzi krzywdę.",
                methods: "Drama, praca w grupach, analiza kazusów, elementy Treningu Zastępowania Agresji (TZA)."
            },
            {
                id: "temat-2",
                title: "Temat 2: \"Słowa, które ranią\" – o mowie nienawiści i hejcie",
                target: "Klasy VI-VIII i szkoły średnie",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Analizujemy mechanizm powstawania hejtu i jego wpływ na psychikę ofiary. Uczymy się asertywnej obrony przed werbalną agresją.",
                methods: "Analiza screenów i komentarzy (case study), ćwiczenia z komunikacji empatycznej, budowanie „tarczy anty-hejt”."
            },
            {
                id: "temat-5",
                title: "Temat 5: \"Od emocji do porozumienia\" – strategie rozwiązywania konfliktów",
                target: "Klasy VII-VIII i szkoły średnie",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Przechodzimy od kłótni do negocjacji. Uczymy się rozróżniać fakty od interpretacji.",
                methods: "Odgrywanie ról (scenki konfliktowe), metoda „Komunikatu JA”, praca z arkuszem negocjacyjnym."
            },
            {
                id: "temat-8",
                title: "Temat 8: \"Integracja klasowa\" – sztuka budowania zespołu",
                target: "Nowe klasy (kl. IV, kl. I szkół średnich)",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Budujemy zaufanie i poczucie przynależności. Ustalamy wspólny kodeks klasy.",
                methods: "Gry integracyjne typu „Icebreakers”, budowanie wspólnej wieży (teambuilding), tworzenie kontraktu grupowego."
            },
            {
                id: "temat-9",
                title: "Temat 9: \"Rozmowa bez murów\" – warsztat aktywnego słuchania",
                target: "Wszystkie grupy wiekowe",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Ćwiczymy słuchanie, które nie przerywa i nie ocenia. Rozpracowujemy bariery komunikacyjne.",
                methods: "Ćwiczenie „Głuchy telefon” (w wersji zaawansowanej), trening parafrazy, praca w parach nad trudnymi tematami."
            }
        ]
    },
    {
        id: "dobrostan",
        title: "Ścieżka Dobrostanu",
        subtitle: "Zdrowie Psychiczne",
        icon: Sun,
        description: "Profilaktyka depresji, budowanie samooceny i radzenie sobie ze stresem egzaminacyjnym. Tematy: 6, 7, 10.",
        topics: [
            {
                id: "temat-6",
                title: "Temat 6: \"Mój wewnętrzny spokój\" – profilaktyka zdrowia psychicznego",
                target: "Szkoły średnie i klasy VIII (przedegzaminacyjne)",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Oswajamy temat depresji i lęku. Uczymy, gdzie szukać profesjonalnej pomocy i jak wspierać rówieśnika w kryzysie.",
                methods: "Wykład interaktywny, praca z kartami emocji, technika „bezpiecznego miejsca”."
            },
            {
                id: "temat-7",
                title: "Temat 7: \"Wierzę w siebie\" – fundament pewności siebie",
                target: "Klasy VI-VIII",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Odkrywamy mocne strony i talenty. Walczymy z wewnętrznym krytykiem i porównywaniem się do idealnych zdjęć z sieci.",
                methods: "„Drzewo zasobów”, ćwiczenia wzmacniające samoocenę, praca z lustrem i pozytywnymi afirmacjami."
            },
            {
                id: "temat-10",
                title: "Temat 10: \"Stres pod kontrolą\" – techniki relaksacyjne",
                target: "Ósmoklasiści i maturzyści",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Uczymy się, jak ciało reaguje na stres i jak je uspokoić w 5 minut przed egzaminem.",
                methods: "Trening autogenny Schulza, techniki oddechowe, wizualizacje, praca z piłeczkami antystresowymi."
            }
        ]
    },
    {
        id: "cyfrowa",
        title: "Ścieżka Cyfrowa",
        subtitle: "Bezpieczeństwo Online",
        icon: Smartphone,
        description: "Higiena cyfrowa i ochrona przed hejtem w sieci. Tematy: 3, 4.",
        topics: [
            {
                id: "temat-3",
                title: "Temat 3: \"Cyfrowa równowaga\" – higiena korzystania z technologii",
                target: "Klasy IV-VIII",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Sprawdzamy, ile czasu realnie tracimy w sieci i jak algorytmy walczą o naszą uwagę. Budujemy plan „cyfrowego detoksu”.",
                methods: "Test uzależnienia od smartfona, projektowanie offline-owych pasji, praca z aplikacjami monitorującymi czas ekranowy.",
                tools: "wykorzystanie gogli symulujących konsekwencje braku snu"
            },
            {
                id: "temat-4",
                title: "Temat 4: \"Bezpieczna sieć\" – cyberbezpieczeństwo w praktyce",
                target: "Klasy IV-VI",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Uczymy, jak chronić swój wizerunek i prywatność. Rozmawiamy o tym, że w Internecie nic nie ginie.",
                methods: "Symulacje zagrożeń (phishing, grooming), warsztat ustawień prywatności w social mediach, tworzenie „mapy zaufania”."
            }
        ]
    },
    {
        id: "swiadomy-wybor",
        title: "Ścieżka Świadomego Wyboru",
        subtitle: "Przeciwdziałanie Uzależnieniom",
        icon: Signpost,
        description: "Przeciwdziałanie uzależnieniom, budowanie świadomości na temat mechanizmów działania uzależnienia.",
        topics: [
            {
                id: "temat-11",
                title: "Temat 11: \"Przejrzyj na oczy – świat przez okulary substancji\"",
                target: "Uczniowie klas IV–VIII (wersja dostosowana) oraz szkół ponadpodstawowych",
                duration: "90 min (2 godziny lekcyjne)",
                whatWeDo: "Dajemy wiedzę i doświadczenie, które pomagają podjąć najlepszą dla siebie decyzję.",
                methods: "Alkogogle (symulacja stanu upojenia), Nakogogle (symulacja stanu po środkach odurzających), pachołki, drobny sprzęt sportowy."
            }
        ]
    }
];
