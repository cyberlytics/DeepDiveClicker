**User Story:**  
Als Nutzer möchte ich meinen Spielfortschritt manuell oder automatisch in einer Datei speichern, um später weiterspielen zu können.

**Akzeptanzkriterien:**
- Gegeben ich speichere manuell, wenn die Speicherung ausgelöst wird, dann sollte der aktuelle Zustand (Währung, Upgrades, Tiefe) in einer Datei gespeichert werden.
- Gegeben ich starte das Spiel, wenn ich einen vorherigen Spielstand nach Login lade, dann sollten Währung, Upgrades und Tiefe aus der JSON-Datei wiederhergestellt werden.
- Gegeben ein Zeitintervall oder eine Spielaktion tritt ein, wenn Autosave aktiviert ist, dann sollte der Fortschritt automatisch gespeichert werden.