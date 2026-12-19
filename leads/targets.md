# VaultSync Leads (Phase 3)

## Zielgruppen
1. **AI-Tooling-Builder** auf HN/r/SideProject, die Memory-Probleme posten
2. **MCP/Agent-Framework-Nutzer** (Claude Code, opencode, CrewAI-Like)
3. **Selfhoster**, die OSS-Solutions bevorzugen

## Sammeln: HN "Show HN"/"Ask HN" zu Agent-Memory & Context
- vgl. tool_28f026b03001mPUcE7JTfKCR04 (invoice search) — nicht relevant
- vgl. tool_28f1bb870001t7iWorCeqQLera ("AI coding agent lacks context", "What Context Does a Coding Agent Actually Need")

## Kandidaten-Posts (warte auf Live-Suche)

## Echte Schmerzpunkte (belegt)
- **Ask HN 50798228** "How do you give coding agent memory accross session" — Nutzer nutzt Claude Code/Codex/Cursor parallel, Memory geht verloren. Kommentare von midbrain.ai-Nutzer, CROW-Autoren (AGPL), LOAM-Befürworter → Marktlücke bestätigt.
- HN-Kommentare "agent memory across teams" (LOAM-Frage) = Team-Sync需求.

## Kontaktstrategie (realistisch, ohne fremde Accounts)
1. **Eigene Antworten** unter HN/Reddit-Threads posten (dort wo Nutzer nach Memory-Lösungen fragen).
2. **Show HN vorbereiten**: VaultSync Launch-Post schreiben (Warteschlange bis Freigabe).
3. **Direkt-Pitch** an Nutzer die in Threads "ich suche eine Lösung" geschrieben haben.

## Leads-Liste (aus echten Threads)
| Person | Kontext | Thread | Status |
|---|---|---|---|
| Alien_here | Multi-Agent-Workflow, Memory verloren | HN 50798228 | offen |
| DebbieShapiro | Hat selbst Tool gebaut, will evtl. besser | HN 50809962-kommentar | offen |
| r/SideProject-Poster (Memory-Likes) | via GitHub-Issues | TODO | offen |

## GitHub-Issues als Nachfrage-Beweis (claude-code Repo)
- #90394 "Store per-project memory and settings inside the project directory" — OPEN, enhancement, 6 comments. Nutzer will git-syncbare Memory. EXAKT unser Value Prop.
- #87517 "[FEATURE] autoMemoryDirectory should support local repo storage" — HIGH priority, 7 +1s. "Save memories → Commit memories → Share and retain memories".
- #102045 Memory verliert sich über Sessions hinweg (Bug) — Realer Schmerz.

## Konkrete Leads (Issue-Autoren = warm)
| Lead | Issue | Signal | Status |
|---|---|---|---|
| gmantova | claude-code#90394 | will git-syncbare Memory | offen |
| mryellow | claude-code#87517 | HIGH-priority feature request | offen |
| drjamesarobertson-design | claude-code#102045 | Commercial user, Memory-Verlust-Schmerz | offen |

## Outreach-Plan (realistisch ohne fremde Accounts)
1. Antwort in Issue #90394/#87517 posten: "I built VaultSync (github.com/kbhsv040/vaultsync) — git-native agent memory sync, exactly what this asks for. $0 free self-hosted."
2. HN Show-Prep vorbereiten.
3. Eigene Kanäle: GitHub README + Demo-Link.
