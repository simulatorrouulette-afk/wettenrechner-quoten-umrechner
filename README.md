<p align="center">
  <img src="assets/wettenrechner-mark.png" width="72" height="72" alt="Wettenrechner.de" />
</p>
<h1 align="center">Quoten-Umrechner</h1>
<p align="center">
  Dezimalquoten, Bruchquoten und US-Quoten mit exakter Bruchrechnung umrechnen.
</p>
<p align="center">
  <a href="https://wettenrechner.de/quoten-umrechner/"><strong>Quoten im Browser umrechnen</strong></a>
  ·
  <a href="https://wettenrechner.de/">Alle Rechner auf Wettenrechner.de</a>
</p>

## Ein Beispiel

Die drei Eingaben `2,50`, `3/2` und `+150` ergeben dieselben Werte.

| Ausgabe | Ergebnis | Rechenschritt |
| --- | ---: | --- |
| Dezimalquote | **2,50** | Faktor einschließlich Einsatz |
| Bruchquote | **3/2** | Dezimalquote minus 1 |
| US-Quote | **+150** | Gewinnfaktor mal 100 bei einer Dezimalquote ab 2 |
| Implizite Wahrscheinlichkeit | **40 %** | 100 geteilt durch die Dezimalquote |

Für Dezimalquoten unter 2 ergibt sich die US-Quote aus `−100 / (Dezimalquote − 1)`.
Zwischenergebnisse bleiben als gekürzte Brüche mit `BigInt` erhalten. Die Ausgabe markiert gerundete Quoten mit `≈`.

## Lokal ausführen

Voraussetzung ist Node.js 24 oder neuer. Das Beispiel läuft ohne zusätzliche Pakete.

```bash
git clone https://github.com/simulatorrouulette-afk/wettenrechner-quoten-umrechner.git
cd wettenrechner-quoten-umrechner
node cli.ts "2,50"
node --test
```

Auch Eingaben wie `2.50`, `-120` und `evens` funktionieren. Der CLI-Befehl zeigt die vier Ergebnisse untereinander an.

## Rechenkern

Der Umrechner nutzt dieselben Parser und Umrechnungsfunktionen wie die Webversion. [Quotenformate](src/odds.ts) · [Bruchrechnung](src/fraction.ts) · [Beispieltests](test/odds.test.ts)
