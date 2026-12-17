# RettMax 2.0 – Prototyp

Ein statischer Frontend-Prototyp mit getrennten URL-Routen für Leitstelle und Fahrzeugansicht.

## Routen

- /leitstelle/ – Leitstellen-Dashboard
- /transport/ – mobile Fahrzeugansicht
- / – leitet standardmäßig zur Leitstelle weiter

Bei GitHub Pages im Projekt-Repository lautet die Testadresse zunächst:
- https://rettmax.github.io/RettMax2.0/leitstelle/
- https://rettmax.github.io/RettMax2.0/transport/
Mit einer später verbundenen eigenen Domain sind die gewünschten Adressen https://rettmax.de/leitstelle/ und https://rettmax.de/transport/ möglich.

## Enthalten

- Fahrzeugübersicht mit Demo-Status
- Transporte anlegen und einem Fahrzeug zuweisen
- Aufträge in der Fahrzeugansicht anzeigen
- Fahrtstatus von „Zugewiesen“ über „Unterwegs“ bis „Abgeschlossen“ ändern
- Suche und Statusfilter für die Transportübersicht
- Responsive Darstellung für Desktop, Tablet und Smartphone

## GitHub Pages aktivieren

1. Repository Settings → Pages öffnen.
2. Unter Build and deployment die Quelle Deploy from a branch auswählen.
3. Branch main und Ordner /(root) auswählen und speichern.
4. Nach dem Deployment die oben genannten Routen öffnen.

## Wichtige Grenzen des Prototyps

- Alle Daten sind fiktiv und liegen nur im Arbeitsspeicher des jeweiligen Browser-Tabs.
- Es gibt noch keine echte Anmeldung, keine Benutzer- oder Fahrzeugkonten und keine Synchronisierung zwischen Geräten.
- Es gibt noch keine Firebase-/Cloudflare-Anbindung, keine Verschlüsselungsarchitektur und keine produktive Zugriffskontrolle.
- **Keine echten Patienten-, Gesundheits- oder sonstigen personenbezogenen Daten eingeben.**

## Geplante nächste Ausbaustufe

1. Datenmodell und Mandantentrennung festlegen.
2. Firebase Authentication für Disponenten und persönliche Mitarbeiterkonten integrieren.
3. Fahrzeugkonten mit Gerätebindung und widerrufbaren Gerätetokens umsetzen.
4. Auftragsübermittlung und Statusänderungen über Firestore oder eine geeignete API synchronisieren.
5. Firestore Security Rules, serverseitige Validierung, Audit-Log und Datenschutzkonzept ergänzen.
