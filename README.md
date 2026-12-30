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

## Stand und nächste Schritte

Stand 28.12.2026: Version 0.1.1 ist ein spielbares Muster. Roli: «wir arbeiten später dran weiter».

**0.1.3 (30.12.2026):** Teilen mit drei Wegen: Bild mit Link (Teilen-Menü des Handys), WhatsApp direkt mit Link, Link kopieren. Vorschaubild `vorschau.jpg` für den Link. Zieht das Spiel um, die Adressen `og:url` und `og:image` in index.html anpassen.

**0.1.2 (30.12.2026):** Auf dem Handy stehen Meldungen oben im Auftragsfeld und Sprüche unten über den Knöpfen, die Strasse bleibt frei.

**0.1.1 (30.12.2026), nach Rolis Probefahrt:** Fahrschulauto steht weiter vorne und man fährt darum herum statt hindurch. Stopp zählt ab 15 m vor der Linie, am Streifen ist frei, sobald Trudi am Auto vorbei ist. Die Auswertung nennt den Grund für jedes Kreuz. Beim zweiten Spiel wird der Stopp wieder richtig geprüft.

Öffentliche Vorschau: https://rolgei.github.io/levisfahrschule/

- [ ] **Levis Ja und ein Foto von ihm**, dann bekommt der Fahrlehrer sein Gesicht. Bis dahin ist die Figur erfunden
- [ ] Roli testet auf dem Handy: Lenken, Bremsen, Schwierigkeit
- [ ] Levi prüft die Verkehrsregeln im Spiel
- [ ] Levi bestimmt Wert, Anzahl und Ablaufdatum der Gutscheine
- [ ] Erst nach Levis Zusage: Mail bestätigen, Code verschicken, ein Gutschein pro Person, Datenschutztext und Teilnahmebedingungen
- [ ] Später: Einstieg in der GTB vor der Sittertal-Garage. Die Garage gehört Levis Vater und hat laut Roli nichts dagegen

Private Vorschau für Roli: https://claude.ai/artifact/TYR2BzWNBzc35GpoVwAM8Y

© 2026/27 Roli Geiger, programmierwerk.ch. Muster zur Ansicht, Verwendung nur nach Absprache.
