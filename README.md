🎓 Générateur de CV Professionnel
Ce projet est une application web interactive permettant de créer des CV personnalisés avec un rendu professionnel. L'objectif est d'offrir une expérience fluide grâce à une prévisualisation en temps réel et une sécurité renforcée des données saisies.

✨ Fonctionnalités principales
Édition en direct : Les modifications apparaissent instantanément sur l'aperçu du CV.

Personnalisation complète :

3 mises en page : Sidebar, Minimal ou Banner.

Choix de typographies et de couleurs (presets ou sélecteur libre).

Photo de profil : Gestion d'un upload d'image intégrée au design.

Validation sécurisée : Utilisation de Regex pour valider strictement le format des noms (pas de chiffres), des emails, des téléphones et des codes postaux.

Mode Sombre / Clair : Interface adaptable pour le confort de l'utilisateur.

Export PDF : Génération d'un document haute définition via la bibliothèque Dompdf.

🛠️ Technologies utilisées
Frontend : HTML5, CSS3 (Grid & Flexbox custom), JavaScript Vanille.

Backend : PHP.

Dépendances : Dompdf (gestion via Composer).

🚀 Installation & Configuration
1. Prérequis
Serveur local (XAMPP, WAMP, ou Laragon) avec PHP 7.4+.

Composer installé sur l'ordinateur.

2. Installation de Dompdf (Étape clé)
Pour ce projet, j'ai utilisé Composer pour intégrer la génération de PDF. Voici la démarche suivie :

Ouvrir un terminal à la racine du projet.

Lancer la commande : composer require dompdf/dompdf.

Cela crée automatiquement le dossier vendor/ et le fichier autoload.php nécessaires au projet.

3. Mise en service
Cloner ou copier le dossier du projet dans votre répertoire serveur (htdocs ou www).

Accéder à l'application via http://localhost/nom-du-projet/index.php.

📂 Organisation du projet
index.php : Cœur de l'interface (formulaire et prévisualisation).

assets/ : Regroupe le design CSS (Bento Grid, thèmes) et la logique JS (validation, preview live).

export.php : Script de traitement des données et pilotage de Dompdf.

cv.php : Template HTML utilisé spécifiquement pour structurer le PDF final.

📝 Mode d'emploi
Design : Choisir la structure et le thème dans "Design & Thématiques".

Saisie : Remplir les informations. Les erreurs de format bloquent visuellement le champ (couleur rouge).

Contenu : Ajouter dynamiquement les expériences, formations et compétences.

Finalisation : Cliquer sur "GÉNÉRER PDF" pour ouvrir le CV dans une nouvelle page.