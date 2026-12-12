import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.0.5799:3',
  releaseNotes: {
    en_US:
      'Updates the Prowlarr image’s underlying system packages. Prowlarr itself is unchanged at 3.1.0.5799.',
    es_ES:
      'Actualiza los paquetes del sistema de la imagen de Prowlarr. Prowlarr sigue en la versión 3.1.0.5799.',
    de_DE:
      'Aktualisiert die Systempakete des Prowlarr-Images. Prowlarr selbst bleibt bei Version 3.1.0.5799.',
    pl_PL:
      'Aktualizuje pakiety systemowe obrazu Prowlarr. Sam Prowlarr pozostaje w wersji 3.1.0.5799.',
    fr_FR:
      'Met à jour les paquets système de l’image Prowlarr. Prowlarr reste en version 3.1.0.5799.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
