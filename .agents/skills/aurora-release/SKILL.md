---
name: aurora-release
description: Préparer et vérifier un bundle Android signé pour Aurorapp, via Android Studio ou le script local, ou déployer la fonction Firebase aurora sur demande.
---

# Release Aurorapp

## Android

Lire le [guide Android](../../../README_ANDROID_DEPLOYMENT.md). Reprendre les versions déjà convenues et vérifier que le `versionCode` dépasse le plus grand code utilisé sur les pistes Play. Pour un bundle déjà généré, passer directement à la vérification.

- **Android Studio.** Préparer et synchroniser le build web de production si nécessaire avec `npm run deploy`. Ouvrir le dossier `aurora-front/android`, attendre la synchronisation Gradle, puis utiliser **Build → Generate Signed Bundle / APK → Android App Bundle**. Choisir le module `app` et la variante `release`. Vérifier les valeurs par défaut de `versionName` et `versionCode` dans `android/app/build.gradle`. Le dossier de sortie se choisit dans l’assistant. Vérifier en premier `android/app/release/app-release.aab` si l’utilisateur vient de générer le bundle dans Android Studio.
- **Terminal.** Utiliser `npm run android:bundle -- VERSION_NAME VERSION_CODE` avec le JDK 21 et le SDK Android. Sur ce Mac, le JDK d’Android Studio est sous `$HOME/Applications/Android Studio.app/Contents/jbr/Contents/Home`. Vérifier qu’il s’agit d’un JDK 21 avant de l’utiliser comme `JAVA_HOME`. Le bundle signé est produit sous `android/app/build/outputs/bundle/release/aurorapp-VERSION_CODE-VERSION_NAME.aab`.

### Clé d’envoi et mots de passe

Le keystore utilisé pour Aurorapp est `aurora-release-key.keystore` à la racine, avec l’alias `alias_aurora`. Le repère **« vieux mdp papa »** désigne l’entrée à retrouver dans le gestionnaire de mots de passe. Garder les valeurs dans ce coffre et les saisir dans les champs **Key store password** et **Key password** d’Android Studio. Si les mots de passe diffèrent, conserver les deux dans la même entrée avec leurs libellés.

Le script charge automatiquement `.versions/android-signing.env`, ignoré par Git, avec des permissions `600`. Configurer `AURORA_ANDROID_STORE_PASSWORD` une fois. Renseigner `AURORA_ANDROID_KEY_PASSWORD` si la clé a un mot de passe distinct. `AURORA_ANDROID_UPLOAD_SHA256` est facultatif et sert à comparer le certificat à celui enregistré dans Play Console. Réutiliser cette configuration sans afficher le fichier ni les valeurs. `src/environments/keep.ts` sert au client web et sa clé météo est intégrée au bundle.

### Vérification et diffusion

Vérifier l’intégrité de la signature et contrôler le package `io.aurora.start`, les versions, l’API cible et l’alignement 16 Kio du bundle final. Comparer l’empreinte au **certificat d’envoi** de Play Console si cette référence est disponible. Sinon, préciser que la correspondance sera confirmée au dépôt. Donner le chemin absolu du bundle et le SHA-256 du fichier. Le dépôt sur une piste Play demande une autorisation explicite. Valider la mise à jour depuis la version Play sur la piste interne avant la diffusion publique.

## Firebase

Confirmer séparément le déploiement backend pour une release combinée. Poursuivre Android si cette décision reste en attente. Si le déploiement est autorisé, lire le [plan de qualification Firebase](../../../ia/back/01-firebase-et-contrat.md) et le guide `aurora-back/docs/deployment.md` s’il est présent. Consigner le projet, la référence de release et l’URL attendue. Pour une cible de production, confirmer le projet si l’autorisation ne le nomme pas et vérifier l’URL utilisée par les clients existants.

Dans `aurora-back`, vérifier `npm run docs:check`, l’artefact contenant le catalogue et l’API de qualification. Déployer uniquement la fonction avec `./node_modules/.bin/firebase deploy --only functions:aurora --project PROJECT_ID`. Le hook Firebase compile avant la mise en ligne. Après déploiement, contrôler l’URL, la version et la cible avec le header `aurora: true`. En cas d’échec du smoke test, interrompre la diffusion mobile et qualifier le retour arrière avec le propriétaire.
