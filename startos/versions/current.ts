import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.1.5871:0',
  releaseNotes: {
    en_US:
      'Updated Prowlarr to 3.2.1.5871. Fixes searches on several indexers (including MAM, Toloka, NzbIndex, HD-Torrents and RuTracker), keeps background housekeeping from running alongside other tasks, and hides Telegram bot tokens and Slack webhook URLs from logs. Full notes: https://github.com/Prowlarr/Prowlarr/releases/tag/v3.2.1.5871',
    es_ES:
      'Actualiza Prowlarr a 3.2.1.5871. Corrige búsquedas en varios indexadores (como MAM, Toloka, NzbIndex, HD-Torrents y RuTracker), evita que el mantenimiento en segundo plano se ejecute junto a otras tareas y oculta en los registros los tokens de bots de Telegram y las URL de webhooks de Slack. Notas completas: https://github.com/Prowlarr/Prowlarr/releases/tag/v3.2.1.5871',
    de_DE:
      'Aktualisiert Prowlarr auf 3.2.1.5871. Behebt Suchprobleme bei mehreren Indexern (darunter MAM, Toloka, NzbIndex, HD-Torrents und RuTracker), verhindert, dass die Hintergrundwartung gleichzeitig mit anderen Aufgaben läuft, und blendet Telegram-Bot-Tokens und Slack-Webhook-URLs in den Protokollen aus. Vollständige Hinweise: https://github.com/Prowlarr/Prowlarr/releases/tag/v3.2.1.5871',
    pl_PL:
      'Aktualizuje Prowlarr do wersji 3.2.1.5871. Naprawia wyszukiwanie w kilku indeksatorach (m.in. MAM, Toloka, NzbIndex, HD-Torrents i RuTracker), zapobiega uruchamianiu konserwacji w tle równocześnie z innymi zadaniami oraz ukrywa w logach tokeny botów Telegram i adresy URL webhooków Slack. Pełne informacje: https://github.com/Prowlarr/Prowlarr/releases/tag/v3.2.1.5871',
    fr_FR:
      'Met à jour Prowlarr vers 3.2.1.5871. Corrige les recherches sur plusieurs indexeurs (dont MAM, Toloka, NzbIndex, HD-Torrents et RuTracker), empêche la maintenance en arrière-plan de s’exécuter en même temps que d’autres tâches et masque dans les journaux les jetons de bot Telegram et les URL de webhook Slack. Notes complètes : https://github.com/Prowlarr/Prowlarr/releases/tag/v3.2.1.5871',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
