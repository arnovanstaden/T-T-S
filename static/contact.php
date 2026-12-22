<?php
// Contact form handler for the TTS website (replaces Netlify Forms).
// Sends the submission to the address below using the server's mail().

const TO_ADDRESS   = 'info@t-t-s.co.za';
const FROM_ADDRESS = 'no-reply@t-t-s.co.za'; // must be on this domain so mail passes SPF/DKIM
const SITE_NAME    = 'Together Through Skills';

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function respond($ok, $wantsJson, $status = 200)
{
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode(['ok' => $ok]);
    } else {
        header('Location: /contact/?' . ($ok ? 'sent=1' : 'error=1'), true, 303);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /contact/', true, 303);
    exit;
}

// Honeypot: real visitors never see or fill this field. Pretend success to bots.
if (!empty($_POST['website'])) {
    respond(true, $wantsJson);
}

// Strip CR/LF from single-line values to prevent email header injection.
$clean = function ($value) {
    return trim(preg_replace('/[\r\n]+/', ' ', (string) $value));
};

$name    = $clean($_POST['Name'] ?? '');
$email   = $clean($_POST['Email'] ?? '');
$message = trim((string) ($_POST['Message'] ?? ''));

if (
    $name === '' || $message === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    mb_strlen($name) > 200 || mb_strlen($email) > 200 || mb_strlen($message) > 5000
) {
    respond(false, $wantsJson, 422);
}

$subject = 'New website enquiry from ' . $name;
$body    = "Name: $name\r\nEmail: $email\r\n\r\nMessage:\r\n$message\r\n";

$headers = [
    'From: ' . SITE_NAME . ' <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = mail(
    TO_ADDRESS,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    implode("\r\n", $headers),
    '-f' . FROM_ADDRESS
);

respond($sent, $wantsJson, $sent ? 200 : 500);
