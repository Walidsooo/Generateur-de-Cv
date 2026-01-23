<!DOCTYPE html>
<html>

<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <style>
        body {
            font-family: <?= ($themeFont == 'font-classic') ? 'Times' : 'Helvetica' ?>, sans-serif;
            font-size: 11px;
            color: #333;
            margin: 0;
            padding: 0;
        }

        .header {
            padding: 30px;
        }

        .main-table {
            width: 100%;
            border-collapse: collapse;
        }

        .sidebar {
            vertical-align: top;
            padding: 20px;
        }

        .content {
            vertical-align: top;
            padding: 20px;
        }

        .section-title {
            font-weight: bold;
            text-transform: uppercase;
            font-size: 10px;
            border-bottom: 1px solid #ddd;
            margin-bottom: 15px;
            padding-bottom: 5px;
            margin-top: 15px;
        }

        <?php
        $brightness = (hexdec(substr($themeColor, 1, 2)) * 299 + hexdec(substr($themeColor, 3, 2)) * 587 + hexdec(substr($themeColor, 5, 2)) * 114) / 1000;
        $textColor = ($brightness < 128) ? '#ffffff' : '#333333';

        if ($themeLayout == 'layout-sidebar'): ?>.sidebar {
            width: 30%;
            background-color: <?= $themeColor ?>;
            color: <?= $textColor ?>;
        }

        .content {
            width: 70%;
            background: #fff;
        }

        <?php elseif ($themeLayout == 'layout-header'): ?>.header {
            background-color: <?= $themeColor ?>;
            color: <?= $textColor ?>;
        }

        .sidebar {
            width: 30%;
            border-right: 1px solid #eee;
        }

        .content {
            width: 70%;
        }

        <?php else: ?>.header {
            text-align: center;
            border-bottom: 2px solid <?= $themeColor ?>;
        }

        .sidebar,
        .content {
            width: 100%;
            display: block;
        }

        <?php endif; ?>
    </style>
</head>

<body>
    <div class="header">
        <table style="width: 100%;">
            <tr>
                <?php if (!empty($photoBase64)): ?><td style="width: 70px;"><img src="<?= $photoBase64 ?>" style="width: 70px; height: 70px; border-radius: 4px;"></td><?php endif; ?>
                <td style="padding-left: 20px;">
                    <div style="font-size: 24px; font-weight: bold;"><?= $prenom ?> <?= $nom ?></div>
                    <div style="font-size: 12px; font-weight: bold; opacity: 0.8;"><?= $titre ?></div>
                    <div style="font-size: 9px; margin-top: 5px;"><?= $email ?> | <?= $phone ?> | <?= $location ?></div>
                </td>
            </tr>
        </table>
    </div>
    <table class="main-table">
        <tr>
            <td class="sidebar">
                <div class="section-title">Formation</div>
                <?php foreach ($formations as $f): ?>
                    <div style="margin-bottom: 10px;">
                        <strong><?= $f['ecole'] ?></strong><br><?= $f['diplome'] ?><br>
                        <small style="opacity: 0.7;"><?= $f['debut'] ?> <?= $f['fin'] ? '- ' . $f['fin'] : '' ?></small>
                    </div>
                <?php endforeach; ?>
                <div class="section-title">Skills</div>
                <?php foreach ($competences as $c): ?><div>• <?= $c['nom'] ?> (<?= $c['niveau'] ?>)</div><?php endforeach; ?>
            </td>
            <td class="content">
                <div class="section-title">Expérience</div>
                <?php foreach ($experiences as $exp): ?>
                    <div style="margin-bottom: 15px;">
                        <div style="font-weight: bold; font-size: 12px;"><?= $exp['poste'] ?></div>
                        <div style="font-weight: bold; opacity: 0.7;"><?= $exp['entreprise'] ?></div>
                        <div style="font-size: 8px; color: #888;"><?= $exp['debut'] ?> <?= $exp['fin'] ? '- ' . $exp['fin'] : '' ?></div>
                        <ul style="margin-top: 5px;"><?php foreach (explode("\n", $exp['missions']) as $m) if (trim($m)) echo "<li>" . trim($m) . "</li>"; ?></ul>
                    </div>
                <?php endforeach; ?>
            </td>
        </tr>
    </table>
</body>

</html>