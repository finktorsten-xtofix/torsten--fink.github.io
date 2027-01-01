# torsten-fink.de — Reisegeschichten, Fotos, Tipps

**Live:** [https://torsten-fink.de](https://torsten-fink.de)

Persönliche Website von **Torsten Fink** — Reiseerzähler, Fotograf und Golfer aus Fürth.
Zehn Reisegeschichten zwischen Kamakura und Bad Heilbrunn, dazu eine Golf-Story vom Heimatclub, erzählt in eigenem Ton und bebildert mit eigenen Fotografien.

## Geschichten

| Jahr | Geschichte |
|---|---|
| 2026 | [München 2026: Zwischen Frauenkirche und U-Bahnhof](https://torsten-fink.de/stories/muenchen.html) |
| 2026 | [Passau: Am Dreiflüsseeck, wo Inn und Ilz in die Donau fließen](https://torsten-fink.de/stories/passau.html) |
| 2026 | [Bad Heilbrunn: Ein Kompass, der immer auf Wasser zeigt](https://torsten-fink.de/stories/bad-heilbrunn.html) |
| 2026 | [Beldibi: Türkisfarbenes Wasser & Russische Geschichten](https://torsten-fink.de/stories/beldibi.html) |
| 2025 | [Locarno & Ascona: Das Tessin im Entschleunigungsmodus](https://torsten-fink.de/stories/ascona.html) |
| 2023 | [Istanbul: Andere Städte haben Stadtteile, Istanbul hat Erdteile](https://torsten-fink.de/stories/istanbul.html) |
| 2019 | [Hongkong: Meinen Platz am Rand gebe ich nicht mehr her](https://torsten-fink.de/stories/hongkong.html) |
| 2017 | [Kamakura: Wo die Shogun surften?](https://torsten-fink.de/stories/kamakura.html) |
| 2017 | [Tokio: Alle kannten die Schritte, nur ich nicht](https://torsten-fink.de/stories/tokio.html) |
| 2015 | [Singapur: Einmal hoch und runter im SG50-Jahr](https://torsten-fink.de/stories/singapur.html) |

## Golf

| Story | Beschreibung |
|---|---|
| [Golfplatz Herzogenaurach: Zwischen drei Streifen und einer Raubkatze](https://torsten-fink.de/stories/herzogenaurach.html) | Heimatclub, Craig Miller Golfschule, die Adidas/Puma-Geschichte der Stadt. Von der Startseite aus über den Golf-Bereich verlinkt, läuft nicht in der Pager-Reihenfolge der neun Reisegeschichten mit. |

## Reise-Wissen

| Seite | Beschreibung |
|---|---|
| [Tokio zu Fuß: 8 Bahnhöfe](https://torsten-fink.de/guides/tokio-bahnhoefe-zu-fuss.html) | Acht Tokioter Bahnhöfe mit Gehzeiten aus offiziellen Quellen, schematischer Karte (Bild im Ring: KI-Fotomontage, gekennzeichnet) und eigenen Fotos. Schema Article + BreadcrumbList. Läuft außerhalb der Pager-Reihenfolge. |
| [Verbeugen in Japan](https://torsten-fink.de/guides/japan-verbeugung-ojigi.html) | Eshaku, Keirei, Saikeirei, Dogeza mit Winkeln, Anlässen und Beispielsätzen. Grafik selbst gesetzt, Figuren sind Fotos von Torsten (keine KI). |
| [Tai Chi in Hongkong](https://torsten-fink.de/guides/hongkong-tai-chi.html) | Herkunft, belegte Wirkung und die Schwert-Finger-Übung in vier Phasen, dazu optional Wolkenhände, Goldener Hahn und Einfache Peitsche. Grafiken selbst gezeichnet (keine KI), Fotos von Torsten (Aberdeen 2015, Central 2019, mit Erlaubnis). |

## Notizen

| Seite | Beschreibung |
|---|---|
| [Notizen: Bild des Monats und kurze Beobachtungen unterwegs](https://torsten-fink.de/notizen.html) | Bild des Monats, Fototechnik und Neues von den Rechnern auf einer Seite. Jede Notiz hat eine eigene `id` als Sprungziel und einen Eintrag in `feed.xml`. Schema Blog + BlogPosting + BreadcrumbList. |

## Tools

| Tool | Beschreibung |
|---|---|
| [Handicap-Rechner Golf](https://torsten-fink.de/tools/handicap-rechner.html) | Score Differential, Handicap-Index und Course Handicap nach WHS inkl. 9-Loch-Runden, PCC, außergewöhnlichen Runden, Soft/Hard Cap und 26,5-Bremse, Rechenweg zum Aufklappen. Reines Vanilla-JS, Speicherung nur im `localStorage` des Browsers, Export/Import als JSON, keine Anmeldung, kein Server-Backend. |
| [Handicap Calculator (EN)](https://torsten-fink.de/tools/handicap-calculator.html) | Englische Fassung des Handicap-Rechners mit demselben Rechenkern. Standard ist der internationale WHS (erster Index ab drei Ergebnissen, keine 26,5-Bremse), die DGV-Fassung lässt sich zuschalten. Teilt `golf:rounds` und `golf:courses` mit der deutschen Seite, eigene Einstellungen unter `golf:settings:en`. |
| [Stableford-Rechner](https://torsten-fink.de/tools/stableford-rechner.html) | Playing Handicap nach WHS mit Vorgabe-Prozentsatz, Vorgabeschläge pro Loch nach Stroke Index inkl. Plus-Handicaps, Netto- und Bruttopunkte für 18 oder 9 Löcher, Rechenweg zum Aufklappen. Speichert laufende Runde und gemerkte Plätze im `localStorage`, übernimmt den Index aus dem Handicap-Rechner (`golf:hi`). Plätze lassen sich per Link teilen (Platzname, Par, Stroke Index, CR und Slope im URL-Hash, Umami mit `data-exclude-hash`). |
| [Golf-Physik: Flugbahn-Rechner mit Smash Factor und Spin-Loft](https://torsten-fink.de/tools/golf-physik.html) | Flugbahn des Balls beim Drive aus Schlägerkopfgeschwindigkeit, Smash Factor, Abflugwinkel und Backspin, Anzeige in km/h mit mph in Klammern. 2D-Modell mit Luftwiderstand und Magnus-Auftrieb, Beiwerte an vier TrackMan-Messreihen geeicht und an neun weiteren geprüft (Tabelle auf der Seite). Grafik „Gleicher Schlag, drei Flugbahnen“ aus demselben Modell gezeichnet. Keine Speicherung, keine Umami-Ereignisse. |
| [Länderkarte](https://torsten-fink.de/tools/meine-karte.html) | Länderkarte zum Ausmalen: Länder antippen oder suchen, Anzahl, Download als PNG 1080 × 1080 (Canvas im Browser). localStorage-Schlüssel `karte:laender`. Geometrie Natural Earth 110m über world-atlas, Namen aus i18n-iso-countries (MIT). |
| [Reisekarte](https://torsten-fink.de/tools/reisekarte.html) | Alle Reisegeschichten auf einer Karte, Punkte am Standort des Titelbilds. Kartengeometrie Natural Earth (gemeinfrei) über world-atlas, beim Bauen mit d3-geo projiziert; im Browser keine Kartenbibliothek, keine Kartenkacheln. |
| [Mein Bag: Schlägerdistanzen eintragen und Lücken finden](https://torsten-fink.de/tools/schlaegerdistanzen.html) | Carry-Weite je Schläger in Meter oder Yards, sortiert nach Weite mit Abstand zum nächstkürzeren Schläger, größter und kleinster Lücke, Warnung ab 15 Schlägern. Vergleich mit Shot-Scope-Durchschnitten 2026 (Golf Monthly) für Driver, Eisen 5, Eisen 7 und Pitching Wedge in sechs Handicap-Klassen. Speichert unter `golf:bag` im `localStorage`. Umami-Ereignisse `bag-saved` und `bag-example` ohne Eigenschaften. |
| [Jetlag-Rechner](https://torsten-fink.de/tools/jetlag-rechner.html) | Zeitzonen-Unterschied inkl. Sommer-/Winterzeit berechnen, Tag-für-Tag-Anpassungsplan. Verlinkt aus Tokio, Kamakura, Hongkong und Singapur. Reines Vanilla-JS, keine Anmeldung, kein Server-Backend. |

## Technik

- **Hosting:** GitHub Pages, Custom Domain `torsten-fink.de` (CNAME-Datei im Root — nicht löschen!), HTTPS erzwungen
- **Stack:** Pures HTML/CSS, kein Framework, kein Build-Prozess, keine Cookies
- **Reichweitenmessung:** Umami Cloud, cookielos, auf allen Seiten eingebunden. Handicap-Rechner (deutsch und englisch), Stableford-Rechner und Mein Bag speichern Eingaben nur im `localStorage` des Browsers. Auf beiden Handicap-Seiten zählt Umami die Ereignisse `hcp-round-saved` und `hcp-course-handicap` mit den Eigenschaften `lang` und `holes`, um die Nutzung der Sprachfassungen zu vergleichen. Details in `datenschutz.html`, Abschnitte 5 und 6.
- **Offline-Modus:** Die fünf Golf-Rechner (Handicap deutsch, Handicap englisch, Stableford, Golf-Physik, Mein Bag) lassen sich per Klick auf „Offline speichern“ im Browser ablegen. `sw.js` speichert dann 35 Dateien im Cache `tf-golf-offline-v1` (Seiten erst aus dem Netz, sonst aus dem Speicher, sonst `offline.html`; Dateien aus dem Speicher, im Hintergrund aufgefrischt). Fremde Adressen wie Umami fasst der Service Worker nicht an. Umami-Ereignisse `offline-on` und `offline-off` ohne Eigenschaften. Auf iPhone und iPad ohne Service Worker (Chrome, Edge, Firefox nutzen dort WKWebView) zeigt die Box statt der Schaltfläche einen Hinweis auf Safari. Neue Version: Konstante `CACHE` in `sw.js` und `assets/js/offline.js` hochzählen.
- **Design:** Dunkles Kino-Theme, EXIF-Daten als Gestaltungselement, japanische Typografie, Filmstreifen-Galerie
- **Schriften:** Syne · Instrument Sans · IBM Plex Mono · Noto Serif JP · Noto Serif SC, lokal gehostet in `assets/fonts/` (Fontsource, SIL Open Font License), eingebunden über `assets/css/fonts.css`. Noto Serif JP und SC enthalten nur die Zeichenbereiche, die auf der Website vorkommen. Für neue Kanji in einer Story den passenden Bereich aus dem Fontsource-Paket ergänzen, sonst zeigt der Browser für dieses Zeichen eine Ersatzschrift.
- **IndexNow:** GitHub-Aktion `.github/workflows/indexnow.yml` meldet nach jedem Push auf `main` neue oder geänderte HTML-Seiten an Bing und die übrigen IndexNow-Suchmaschinen (nicht Google). Von Hand unter Actions → IndexNow → Run workflow: alle Seiten aus `sitemap.xml`. Schlüsseldatei `705f3334de5bd9d14abfc21e1fd270c6.txt` im Root nicht löschen.
- **RSS-Feed:** `feed.xml` (RSS 2.0, statisch, von Hand gepflegt). Neue Einträge oben einfügen, `pubDate` ist der Tag der Veröffentlichung, `lastBuildDate` mitziehen, eine `guid` danach nie mehr ändern. Bilder über `media:content`. Autodiscovery-Zeile im `<head>` aller deutschen Inhaltsseiten, Symbol `assets/images/brand/feed-144.png`. Anleitung für Leser auf `notizen.html#rss`, dorthin führt der Link „RSS“ im Fußbereich der Startseite.
- **SEO/KI:** JSON-LD (Person, WebSite, Blog + BlogPostings), `sitemap.xml`, `robots.txt`, `llms.txt`, Open Graph, Twitter Cards, Quellenverzeichnis am Ende jeder Story (Kicker „Quellen & Recherche", verlinkte Quellenliste als GEO-Signal)

## Struktur

```
├── index.html            Startseite
├── stories/              Zehn Reisegeschichten + eine Golf-Story (Herzogenaurach)
├── guides/               Reise-Wissen: Tokio zu Fuß, Verbeugen in Japan, Tai Chi in Hongkong
├── offline.html          Übersicht der offline gespeicherten Golf-Rechner (noindex, Startseite der installierten App)
├── sw.js                 Service Worker des Offline-Modus (nur nach Klick auf „Offline speichern“)
├── manifest.webmanifest  Web-App-Manifest „Golf-Rechner“
├── tools/                Interaktive Tools: Handicap-Rechner (deutsch und englisch), Stableford-Rechner, Golf-Physik, Jetlag-Rechner, Mein Bag, Reisekarte, Länderkarte
├── assets/
│   ├── css/story.css     Stylesheet der Unterseiten
│   ├── css/offline.css   Box „Offline speichern“
│   ├── js/offline.js     Schaltfläche „Offline speichern“ und „Offline-Speicher löschen“
│   └── images/           Optimierte Fotos (Startseite, stories/, guides/, tools/)
├── impressum.html        § 5 DDG
├── datenschutz.html      DSGVO
├── notizen.html          Bild des Monats und kurze Notizen
├── feed.xml              RSS-Feed
├── sitemap.xml · robots.txt · llms.txt · 404.html · CNAME
```

## Rechtliches

Alle Fotografien und Texte © Torsten Fink. Alle Rechte vorbehalten — keine Nutzung ohne schriftliche Zustimmung.
Der Code (HTML/CSS) darf gern als Inspiration dienen.

---

*Die nächste Geschichte lädt schon hoch.* 📷
