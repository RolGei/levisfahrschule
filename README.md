# Mami bremst mit

Spielmuster für Levis Fahrschule, noch kein Angebot der Fahrschule. Idee: Roli Geiger, 28.12.2026.

Lernfahrt von Sitterdorf nach Bischofszell in Papis Cabrio. Mami bremst ohne Pedal mit, Grosi hält eine Torte auf dem Schoss. Unterwegs übernimmt der Fahrlehrer.

- **Start:** `index.html` auf einem Webserver öffnen. Kein Bauschritt, keine Abhängigkeiten im Netz
- **Direkt zu einem Teil:** `?teil=velo`, `kreisel`, `lehrer`, `streifen`, `altstadt`
- **Punkte:** Start mit 100, Abzüge für Fehler und verlorene Kirschen. Gutschein ab 80 (`GUTSCHEIN` in `spiel.js`)
- **Gutschein:** im Muster nur ein Bild. Mailversand und Codes werden erst gebaut, wenn Levi zusagt
- **GTB:** mit `?rahmen=1` läuft das Spiel später im Rahmen der Grand Tour Bischofszell und meldet Punkte dorthin

| Datei | Inhalt |
|---|---|
| `spiel.js` | Ablauf, Fahrgefühl, Regeln, Texte |
| `welt.js` | Strecke, Dörfer, Kreisel, Garage, Bogenturm, Rathaus |
| `autos.js` | Cabrio, Autos, Traktor, Velo, Torte |
| `ton.js` | Geräusche, alle im Browser erzeugt |

Offen: Fahrlehrer Levi angleichen (braucht sein Ja und ein Foto), Verkehrsregeln von Levi prüfen lassen, Wert und Anzahl der Gutscheine.

© 2026/27 Roli Geiger, programmierwerk.ch. Muster zur Ansicht, Verwendung nur nach Absprache.
