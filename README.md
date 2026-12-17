# RettMax 2.0 – Prototyp

Ein statischer Frontend-Prototyp für die Bereiche **Leitstelle** und **Fahrzeugansicht**.

## Enthalten

- `/` bzw. `index.html`: Leitstellen-Dashboard
- `#transport`: mobile Fahrzeugansicht
- Fahrzeugübersicht mit Demo-Status
- Transporte anlegen und einem Fahrzeug zuweisen
- Aufträge in der Fahrzeugansicht empfangen
- Fahrtstatus von „Zugewiesen“ über „Unterwegs“ bis „Abgeschlossen“ ändern
- Suche und Statusfilter für die Transportübersicht
- Responsive Darstellung für Desktop, Tablet und Smartphone

## Lokal testen

Die drei Dateien `index.html`, `styles.css` und `app.js` in einem Ordner ablegen und `index.html` im Browser öffnen. Es wird kein Build-Schritt benötigt.

## GitHub Pages aktivieren

1. Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** die Quelle **Deploy from a branch** auswählen.
3. Branch `main` und Ordner `/(root)` auswählen und speichern.
4. Nach dem Deployment ist die Anwendung über die von GitHub angezeigte Pages-Adresse erreichbar.

## Testablauf

1. In der Leitstelle auf **Neuer Transport** klicken.
2. Fiktive Abhol- und Zielorte eintragen und z. B. **KTW 1** auswählen.
3. Zur **Fahrzeugansicht** wechseln und KTW 1 auswählen.
4. Der neue Auftrag erscheint dort. **Fahrt beginnen** und anschließend **Fahrt abschließen** testen.
5. Zur Leitstelle zurückkehren und den aktualisierten Status prüfen.

## Wichtige Grenzen des Prototyps

- Alle Daten sind fiktiv und liegen nur im Arbeitsspeicher des aktuellen Browser-Tabs.
- Es gibt noch keine echte Anmeldung, keine Benutzer- oder Fahrzeugkonten und keine Synchronisierung zwischen Geräten.
- Es gibt noch keine Firebase-/Cloudflare-Anbindung, keine Verschlüsselungsarchitektur und keine produktive Zugriffskontrolle.
- **Keine echten Patienten-, Gesundheits- oder sonstigen personenbezogenen Daten eingeben.**

## Geplante nächste Ausbaustufe

1. Datenmodell und Mandantentrennung festlegen.
2. Firebase Authentication für Disponenten und persönliche Mitarbeiterkonten integrieren.
3. Fahrzeugkonten mit Gerätebindung und widerrufbaren Gerätetokens umsetzen.
4. Auftragsübermittlung und Statusänderungen über Firestore oder eine geeignete API synchronisieren.
5. Firestore Security Rules, serverseitige Validierung, Audit-Log und Datenschutzkonzept ergänzen.
6. Erst nach Sicherheitsprüfung mit realen Daten testen.

Cloudflare kann später für Domain, DNS und Hosting/Edge-Funktionen eingesetzt werden. Es ersetzt nicht automatisch Authentifizierung, Datenbankregeln oder serverseitige Autorisierung.
