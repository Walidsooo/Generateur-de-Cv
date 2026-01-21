<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Générateur de CV Professionnel</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="assets/styles/styles.css">
    <style>
        #cvPreview {
            overflow: hidden;
            background: #fff;
            min-height: 842px;
            border: 1px solid #ddd;
            transition: all 0.3s ease;
        }

        .layout-sidebar {
            display: flex;
            flex-direction: column;
        }

        .layout-sidebar .cv-header {
            padding: 30px;
            border-bottom: 1px solid #eee;
        }

        .layout-sidebar .cv-body {
            display: flex;
            flex-grow: 1;
        }

        .layout-sidebar .cv-sidebar {
            width: 33%;
            padding: 20px;
        }

        .layout-sidebar .cv-main {
            width: 67%;
            padding: 20px;
        }

        .layout-minimal .cv-header {
            padding: 40px;
            text-align: center;
            border-bottom: 2px solid #333;
        }

        .layout-minimal .cv-body {
            display: block;
            padding: 30px;
        }

        .layout-minimal .cv-sidebar {
            width: 100%;
            border-bottom: 1px solid #eee;
            padding-bottom: 20px;
            margin-bottom: 20px;
        }

        .layout-minimal .cv-main {
            width: 100%;
        }

        .layout-header .cv-header {
            padding: 40px;
            color: white;
        }

        .layout-header .cv-body {
            display: flex;
        }

        .layout-header .cv-sidebar {
            width: 30%;
            border-right: 1px solid #eee;
            padding: 20px;
        }

        .layout-header .cv-main {
            width: 70%;
            padding: 20px;
        }

        .font-modern {
            font-family: 'Inter', sans-serif;
        }

        .font-classic {
            font-family: 'Georgia', serif;
        }

        .font-elegant {
            font-family: 'Verdana', sans-serif;
        }

        .photo-placeholder {
            width: 100px;
            height: 100px;
            background: #f8f9fa;
            border: 1px dashed #ccc;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4px;
            overflow: hidden;
        }

        .photo-placeholder img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .cv-section-title {
            font-weight: bold;
            text-transform: uppercase;
            font-size: 0.9rem;
            margin-bottom: 15px;
            padding-bottom: 5px;
            margin-top: 20px;
            border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }
    </style>
</head>

<body class="bg-light">
    <div class="container-fluid py-5">
        <div class="row px-4">
            <div class="col-lg-5">
                <div class="form-section p-4 bg-white rounded shadow-sm">
                    <form id="cvForm" action="export.php" method="POST" enctype="multipart/form-data" novalidate>
                        <h2 class="mb-4 fw-bold">Éditeur de CV</h2>
                        <div class="mb-5 p-3 bg-light rounded border shadow-sm">
                            <h6 class="fw-bold mb-3">🎨 Personnalisation Graphique</h6>
                            <div class="row g-3">
                                <div class="col-md-6"> <label class="form-label small fw-bold">Disposition</label> <select name="theme_layout" id="input-layout" class="form-select form-select-sm">
                                        <option value="layout-sidebar">Moderne (Sidebar)</option>
                                        <option value="layout-minimal">Minimaliste (Linéaire)</option>
                                        <option value="layout-header">Élégant (En-tête coloré)</option>
                                    </select> </div>
                                <div class="col-md-6"> <label class="form-label small fw-bold">Typographie</label> <select name="theme_font" id="input-font" class="form-select form-select-sm">
                                        <option value="font-modern">Inter (Moderne)</option>
                                        <option value="font-classic">Georgia (Classique)</option>
                                        <option value="font-elegant">Verdana (Épuré)</option>
                                    </select> </div>
                                <div class="col-12"> <label class="form-label small fw-bold">Couleur du thème</label> <input type="color" name="theme_color" id="input-color" class="form-control form-control-color w-100" value="#0d6efd"> </div>
                            </div>
                        </div>
                        <div class="mb-5">
                            <h5 class="rubric-header"><span>Informations Générales</span></h5>
                            <div class="row g-3">
                                <div class="col-md-6 form-container" id="prenom-container"> <label class="form-label small fw-bold">Prénom</label> <input type="text" name="prenom" id="input-prenom" class="form-control" placeholder="Prénom" required pattern="^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}([ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$"> <span>2 lettres min., pas de chiffres ni symboles.</span> </div>
                                <div class="col-md-6 form-container" id="nom-container"> <label class="form-label small fw-bold">Nom</label> <input type="text" name="nom" id="input-nom" class="form-control" placeholder="Nom" required pattern="^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}([ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$"> <span>2 lettres min., pas de chiffres ni symboles.</span> </div>
                                <div class="col-12 form-container" id="titre-container"> <input type="text" name="titre" id="input-titre" class="form-control" placeholder="Titre professionnel" required> <span>Champ obligatoire.</span> </div>
                                <div class="col-12 form-container" id="photo-container"> <label class="form-label small fw-bold">Photo de profil</label> <input type="file" name="photo" id="input-photo" class="form-control" accept="image/jpeg, image/png"> </div>
                                <div class="col-12 form-container" id="email-container"> <input type="email" name="email" id="input-email" class="form-control" placeholder="email@exemple.com" required pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$"> <span>Email invalide (ex: nom@domaine.fr).</span> </div>
                                <div class="col-12 form-container" id="phone-container"> <input type="tel" name="telephone" id="input-phone" class="form-control" placeholder="0612345678" required pattern="^(?:(?:\+|00)33|0)[1-9]\d{8}$"> <span>Numéro français requis (06... ou +33...).</span> </div>
                                <div class="col-md-4 form-container" id="cp-container"> <input type="text" name="cp" id="input-cp" class="form-control" placeholder="Code Postal" required pattern="^\d{5}$"> <span>5 chiffres.</span> </div>
                                <div class="col-md-8 form-container" id="ville-container"> <input type="text" name="ville" id="input-ville" class="form-control" placeholder="Ville" required> <span>Champ obligatoire.</span> </div>
                            </div>
                        </div>
                        <div class="mb-5">
                            <h5 class="rubric-header"><span>Expériences</span> <button type="button" class="btn btn-sm btn-outline-primary" onclick="createDynamicInput('experienceContainer', 'experience')">+ Ajouter</button></h5>
                            <div id="experienceContainer"></div>
                        </div>
                        <div class="mb-5">
                            <h5 class="rubric-header"><span>Formations</span> <button type="button" class="btn btn-sm btn-outline-primary" onclick="createDynamicInput('educationContainer', 'formation')">+ Ajouter</button></h5>
                            <div id="educationContainer"></div>
                        </div>
                        <div class="mb-5">
                            <h5 class="rubric-header"><span>Compétences</span> <button type="button" class="btn btn-sm btn-outline-primary" onclick="createDynamicInput('skillContainer', 'skill')">+ Ajouter</button></h5>
                            <div id="skillContainer"></div>
                        </div> <button type="submit" class="btn btn-primary btn-lg w-100 shadow mt-4">Générer mon CV PDF</button>
                    </form>
                </div>
            </div>
            <div class="col-lg-7">
                <div id="cvPreview" class="layout-sidebar font-modern shadow-lg">
                    <div id="cv-header-area" class="cv-header">
                        <div class="row align-items-center">
                            <div class="col-auto">
                                <div class="photo-placeholder"> <img id="preview-photo" src="" style="display: none;"> <span id="preview-photo-text">PHOTO</span> </div>
                            </div>
                            <div class="col">
                                <h1 id="preview-nom-complet" class="fw-bold m-0" style="font-size: 2.2rem;">VOTRE NOM</h1>
                                <div id="preview-titre-header" class="fw-bold" style="font-size: 1.1rem; opacity: 0.8;"></div>
                                <div class="contact-info" id="preview-contact-area"> <span id="preview-email"></span> <span id="preview-phone"></span> <span id="preview-location"></span> </div>
                            </div>
                        </div>
                    </div>
                    <div class="cv-body">
                        <div class="cv-sidebar" id="sidebar-preview">
                            <div class="cv-section-title">Formation</div>
                            <div id="preview-education-list"></div>
                            <div class="cv-section-title">Skills</div>
                            <div id="preview-skills-list" class="d-flex flex-column gap-1"></div>
                        </div>
                        <div class="cv-main">
                            <div class="cv-section-title">Expérience</div>
                            <div id="preview-experience-list"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <script src="assets/js/script.js"></script>
</body>

</html>