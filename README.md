# Geburtstags-Quiz

Ein interaktives Ja/Nein-Quiz mit zehn Fragen. Passend zu den Antworten wird eines von drei Geburtstagsgeschenken empfohlen: ein Konzert-Gutschein, ein Paarkochkurs oder Klangfarbe Wien.

## Lokal ansehen

Die Datei `index.html` in einem Browser öffnen. Es sind keine Installation, kein Build und keine externen Dienste nötig.

## Funktionen

- Responsive Oberfläche für Smartphone und Desktop
- Zehn Ja/Nein-Fragen mit Fortschrittsanzeige
- Zurück-Navigation und neu startbares Quiz
- Gewichtete Auswertung mit deterministischer Auflösung von Gleichstand
- Drei Ergebnisseiten mit Geburtstagsdesign und Konfetti
- Berücksichtigung von `prefers-reduced-motion`

## Tests

Mit installiertem Node.js:

```sh
node --test tests/*.test.js
node --check quiz.js
node --check app.js
```
