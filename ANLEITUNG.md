# Atatürk – Kalorien-Tracker: so kommt die App auf dein iPhone

Du brauchst einen Computer (für GitHub und Gemini) und dein iPhone.
Die App liegt auf deinem PC im Ordner **`logbuch`**.

---

## 1. Auf GitHub hochladen (bzw. aktualisieren)

Dein Repository heißt **`lockin`** (github.com/atatiak2421-stack/lockin).

**Aktualisieren (ein einziger Upload):**

1. In der App ein Backup machen (Punkt 5).
2. Das Repository öffnen → **Add file → Upload files**.
3. **`index.html` und `sw.js` immer gemeinsam** in das Fenster ziehen. Gleiche Namen werden überschrieben.
4. Nur wenn sie sich geändert haben, im selben Upload dazu: `foods.json`, `manifest.webmanifest`, Ordner `icons`.
5. Unten einmal auf **Commit changes** klicken.

Die Versionsnummer steht in beiden Dateien und muss gleich sein. Fehlt eine Datei, verwirft die App das Update und läuft mit der alten Version weiter.

**Beim allerersten Mal** alle fünf hochladen: `index.html`, `sw.js`, `foods.json`, `manifest.webmanifest` und den Ordner `icons`.

Den Ordner `tools` brauchst du nicht hochzuladen. Er enthält nur meine Werkzeuge und Tests, keine Daten von dir.

> **Wichtig:** Lade **niemals** eine Backup-Datei (`atatuerk-backup-….json` oder `logbuch-backup-….json`) hoch. Das Repository ist öffentlich.

Nach 1–10 Minuten zeigt die App am iPhone **„Neue Version ist da – Neu laden“**. Erst wenn du darauf tippst, wird neu geladen. Einträge, angefangene Notizen und Aufgaben bleiben erhalten.

## 2. Aufs iPhone holen (nur beim allerersten Mal)

1. `https://atatiak2421-stack.github.io/lockin/` in **Safari** öffnen.
2. **Teilen** → **„Zum Home-Bildschirm“** → **Hinzufügen**.
3. Die App einmal mit Internet öffnen. Danach geht sie auch offline.

> **Achtung:** Lösch das Symbol am Home-Bildschirm nicht, solange du kein frisches Backup hast. Mit dem Symbol löscht das iPhone auch die Daten der App.
> Unter dem Symbol kann noch „Logbuch“ stehen. Der neue Name „Atatürk“ erscheint dort erst, wenn du die App neu zum Home-Bildschirm hinzufügst.
> Willst du das, gehst du so vor:
> 1. Backup machen (Punkt 5).
> 2. Das alte Symbol löschen.
> 3. Die App neu hinzufügen.
> 4. Das Backup laden.

## 3. Gemini einrichten (einmal)

Den ganzen Ablauf findest du auch in der App unter **Mehr → Gemini einrichten**.

1. Am **PC** **gemini.google.com** öffnen. Ein „Gem“, also ein eigener Gemini-Assistent, lässt sich nur dort anlegen.
2. Links auf **Gems** → **Neues Gem** klicken. Als Name **Atatürk Essen** eintragen.
3. Am PC die App im Browser öffnen: `https://atatiak2421-stack.github.io/lockin/`. Dort auf **Mehr → Gemini einrichten → Anweisung kopieren** klicken.
4. Den kopierten Text ins Feld **Anweisungen** des Gems einfügen, dann **Speichern**.
5. Am iPhone in der **Gemini-App**: **Menü → Gems → Atatürk Essen**.

**Deine eigenen Lebensmittel** (Datteln, Eier, Farmer's Snack Ananas …) stehen in [GEMINI-MEINE-LEBENSMITTEL.txt](GEMINI-MEINE-LEBENSMITTEL.txt):
1. Im Gem auf **Bearbeiten** klicken.
2. Diesen Text **unten an die Anweisung anhängen** (nach der Lebensmittel-Liste).
3. **Speichern**.

Diese Datei nicht auf GitHub hochladen. Sie ist nur für Gemini.

**Falls Gemini sagt, die Anweisung ist zu lang:**
1. In der App auf **Als Textdatei sichern** tippen.
2. Die Datei im Gem unter **Wissen** hochladen.
3. Als Anweisung nur schreiben: *Halte dich genau an die Datei atatuerk-gemini.txt.*

## 4. Jeden Tag: Essen einsprechen

1. Im Gem „Atatürk Essen“ sagen, was du gegessen hast. Zum Beispiel: „400 Gramm trockener Reis, 300 Gramm rohe Hühnerbrust und eine ganze Ananas.“
2. Gemini antwortet mit einem kleinen Block, z. B. `169756 | Reis, weiß, roh | 400`. Darunter auf **Kopieren** tippen.
3. In der App aufs orange **+** tippen → **Von Gemini einfügen** → **Aus Zwischenablage einfügen**.
4. Die App zeigt alles mit Kalorien an. Passt es, auf **Einträge eintragen** tippen.

**Was die App aus Gemini macht:**
- Gemini nimmt die Werte aus der USDA-Liste der App.
- Was nicht in der Liste steht (z. B. ein Kebab), schätzt Gemini. In der App steht dann **„geschätzt“** dabei.
- Sagst du nicht dazu, ob etwas roh oder gekocht war, nimmt Gemini bei Reis, Nudeln, Fleisch und Fisch die **rohe** Variante, weil du vor dem Kochen abwiegst.
- „≈“ heißt: Gemini hat Stück, Scheiben oder Löffel in Gramm umgerechnet.

## 5. Backup (etwa einmal pro Woche)

1. **Mehr → Backup → Backup speichern**.
2. Im Teilen-Menü **„In Dateien sichern“** wählen.
3. **iCloud Drive** wählen.

Die App erinnert dich nach 7 Tagen. Zum Wiederherstellen: **Mehr → Backup → Backup-Datei auswählen**. Das geht auch mit alten Logbuch-Backups.

## 6. Notiz, Schlaf und Supplemente

- **Notiz:** Auf der Seite **Tag** bei „Heute“ aufs Mikrofon tippen oder ins Feld tippen. Text prüfen, dann **Speichern**. Neue Notizen kommen unten dazu.
- **Schlaf:** Abends **Schlafen**, morgens **Wach** tippen. Oder auf die Zeile tippen und Zeiten, Wachphasen und Nickerchen nachtragen.
- **Supplemente:** Mit **+** anlegen. Ein Tipp auf den Kreis trägt es als genommen ein, noch ein Tipp nimmt es zurück.
- **Täglich:** Beim Supplement **Nehme ich jeden Tag** einschalten. Es wird dann jeden Tag von selbst eingetragen, auch für Tage, an denen du die App nicht öffnest. Ausgelassen? Kreis antippen.
- **Alles in einem Satz:** Schlaf und Einnahme werden vorgeschlagen und erst mit deiner Bestätigung eingetragen.

Das Einsprechen braucht einen Erkennungsdienst (**Mehr → Spracherkennung**). Bis der eingerichtet ist, kannst du tippen. API-Schlüssel gehören nie in die App oder auf GitHub.
