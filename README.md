# RettMax 2.0 – Firebase-Prototyp

## GitHub Secret FIREBASE_API
Der Secret-Wert muss gültiges JSON sein:
```json
{
  "apiKey": "…",
  "authDomain": "…",
  "projectId": "…",
  "storageBucket": "…",
  "messagingSenderId": "…",
  "appId": "…",
  "measurementId": "…"
}
```
GitHub Actions erzeugt daraus beim Deployment `firebase-config.js`. Die Firebase-Web-Konfiguration ist im ausgelieferten Browsercode sichtbar; der API-Key ist kein Datenbankpasswort. Schutz erfolgt über Authentication und Firestore-Regeln.

## Firebase vorbereiten
1. Firebase Console → Authentication → Sign-in method → **Anonymous** aktivieren.
2. Firestore Database erstellen.
3. Inhalt von `firestore.rules` im Firestore-Bereich Rules veröffentlichen.
4. GitHub Repository Settings → Secrets and variables → Actions: Secret `FIREBASE_API` prüfen.
5. GitHub Repository Settings → Pages → Build and deployment: Source **GitHub Actions** wählen.
6. Workflow **Deploy RettMax 2.0** ausführen lassen.

## Test
Zwei Browserfenster öffnen. In `/leitstelle/` einen fiktiven Auftrag erstellen und KTW 1 zuweisen. In `/transport/` KTW 1 auswählen. Auftrag und Statusänderungen sollten live synchronisiert werden.

## Sicherheitsgrenze
Ausschließlich mit fiktiven Testdaten verwenden. Die temporären Firestore-Regeln erlauben jedem Besucher mit anonymer Anmeldung Zugriff auf den gemeinsamen Demo-Mandanten. Es gibt noch keine Unternehmensauthentifizierung, echte Mandantentrennung, Rollen, Auditierung oder produktive Zugriffskontrolle. Niemals echte Patienten-, Gesundheits- oder Transportdaten eintragen.
