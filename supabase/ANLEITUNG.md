# Supabase für den Physik-Trainer einrichten

Dauer: etwa 10 Minuten. Das kostenlose Supabase-Konto reicht völlig aus.

## 1. Projekt anlegen oder bestehendes nutzen

> **Bestehendes Projekt mitnutzen:** Das geht problemlos. Alle Tabellen heißen `physik_…` und haben eigene Sicherheitsregeln. Überspringe die Schritte unten und öffne einfach dein vorhandenes Projekt. In Schritt 3 die **Site URL nicht ändern** (sonst stört das dein anderes Projekt), sondern nur die Redirect-URL **hinzufügen**.


1. Auf <https://supabase.com> anmelden (z. B. mit GitHub) und **New project** wählen.
2. Name: z. B. `physik-trainer`. Region: **Central EU (Frankfurt)**. Ein sicheres Datenbank-Passwort vergeben und gut aufbewahren; du brauchst es für die App nicht.
3. Warten, bis das Projekt bereit ist (1–2 Minuten).

## 2. Tabellen anlegen

1. Links **SQL Editor** → **New query**.
2. Den kompletten Inhalt von [`schema.sql`](schema.sql) einfügen und **Run** klicken.
3. Es sollte „Success. No rows returned“ erscheinen. Unter **Table Editor** gibt es jetzt `physik_progress` und `physik_settings`, beide mit dem Hinweis, dass RLS aktiv ist.

## 3. Login einstellen

1. Links **Authentication** → **Sign In / Providers**: **Email** muss aktiviert sein (Standard).
   - Optional: „Confirm email“ ausschalten, dann ist man nach dem Registrieren sofort angemeldet. Mit Bestätigung ist es sicherer; dann musst du einmal auf den Link in der E-Mail klicken.
2. **Authentication** → **URL Configuration**:
   - **Site URL**: die Adresse der App, z. B. `https://<dein-github-name>.github.io/physik-trainer/`
   - **Redirect URLs** → **Add URL**: dieselbe Adresse mit Sternchen, z. B. `https://<dein-github-name>.github.io/physik-trainer/**`, und zum lokalen Testen zusätzlich `http://localhost:8000/**`

## 4. Die zwei Werte für die App

**Project Settings** (Zahnrad) → **Data API** bzw. **API Keys**:

| Wert | Wo | Beispiel |
|---|---|---|
| **Project URL** | Data API → Project URL | `https://abcdefghijklm.supabase.co` |
| **anon / publishable key** | API Keys → `anon` `public` (bzw. „Publishable key“) | `eyJhbGciOi…` oder `sb_publishable_…` |

Diese beiden Werte kommen in `src/config.js`. Der anon-Key ist öffentlich und darf im Code stehen; die Daten schützt die Row Level Security aus Schritt 2.

> ⚠️ **Niemals** den `service_role`- bzw. „Secret“-Key verwenden oder weitergeben. Er umgeht alle Sicherheitsregeln.

## 5. Benutzen

In der App unter **Einstellungen → Sync zwischen Geräten** auf jedem Gerät mit derselben E-Mail anmelden. Beim ersten Login wird der bisherige Fortschritt des Geräts hochgeladen. Danach wird automatisch abgeglichen: nach Änderungen, beim Öffnen und beim Schließen der App. Bei Konflikten gewinnt pro Lern-Element die neueste Änderung.
