
<?php
error_reporting(0);
ini_set('display_errors', 0);

require 'vendor/autoload.php';

use Dompdf\Dompdf;
use Dompdf\Options;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $nameRegex = "/^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}([ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/";
    $emailRegex = "/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/";
    $phoneRegex = "/^(?:(?:\+|00)33|0)[1-9]\d{8}$/";
    $cpRegex = "/^\d{5}$/";

    $errors = [];
    if (!preg_match($nameRegex, $_POST['prenom'])) $errors[] = "Prénom invalide.";
    if (!preg_match($nameRegex, $_POST['nom'])) $errors[] = "Nom invalide.";
    if (!preg_match($emailRegex, $_POST['email'])) $errors[] = "Email invalide.";
    if (!preg_match($phoneRegex, $_POST['telephone'])) $errors[] = "Téléphone invalide.";
    if (!preg_match($cpRegex, $_POST['cp'])) $errors[] = "CP invalide.";

    if (!empty($errors)) die("Erreur critique : " . implode(" ", $errors));

    $themeLayout = $_POST['theme_layout'] ?? 'layout-sidebar';
    $themeFont = $_POST['theme_font'] ?? 'font-modern';
    $themeColor = $_POST['theme_color'] ?? '#0d6efd';

    $photoBase64 = null;
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        $photoBase64 = 'data:' . $_FILES['photo']['type'] . ';base64,' . base64_encode(file_get_contents($_FILES['photo']['tmp_name']));
    }

    $prenom = htmlspecialchars($_POST['prenom']);
    $nom = htmlspecialchars($_POST['nom']);
    $titre = htmlspecialchars($_POST['titre']);
    $email = htmlspecialchars($_POST['email']);
    $phone = htmlspecialchars($_POST['telephone']);
    $location = htmlspecialchars($_POST['cp'] . " " . $_POST['ville']);

    $experiences = [];
    if (isset($_POST['exp_poste'])) {
        foreach ($_POST['exp_poste'] as $k => $v) {
            if (!empty($v)) $experiences[] = ['poste' => htmlspecialchars($v), 'entreprise' => htmlspecialchars($_POST['exp_entreprise'][$k]), 'debut' => htmlspecialchars($_POST['exp_debut'][$k]), 'fin' => htmlspecialchars($_POST['exp_fin'][$k]), 'missions' => htmlspecialchars($_POST['exp_missions'][$k])];
        }
    }

    $formations = [];
    if (isset($_POST['form_diplome'])) {
        foreach ($_POST['form_diplome'] as $k => $v) {
            if (!empty($v)) $formations[] = ['diplome' => htmlspecialchars($v), 'ecole' => htmlspecialchars($_POST['form_etablissement'][$k]), 'debut' => htmlspecialchars($_POST['form_debut'][$k]), 'fin' => htmlspecialchars($_POST['form_fin'][$k])];
        }
    }

    $competences = [];
    if (isset($_POST['comp_nom'])) {
        foreach ($_POST['comp_nom'] as $k => $v) {
            if (!empty($v)) $competences[] = ['nom' => htmlspecialchars($v), 'niveau' => htmlspecialchars($_POST['comp_niveau'][$k])];
        }
    }

    ob_start();
    include 'cv.php';
    $html = ob_get_clean();

    $options = new Options();
    $options->setIsRemoteEnabled(true);
    $dompdf = new Dompdf($options);
    $dompdf->loadHtml($html);
    $dompdf->setPaper('A4', 'portrait');
    $dompdf->render();
    $dompdf->stream("CV_" . $nom . ".pdf", ["Attachment" => true]);
    exit;
}
