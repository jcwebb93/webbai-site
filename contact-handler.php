<?php
/**
 * Webb AI — contact form handler
 * Works on GoDaddy Linux / cPanel hosting with PHP enabled.
 *
 * SET THESE TWO VALUES BEFORE GOING LIVE
 * --------------------------------------
 *  $to    where enquiries land (any inbox you read)
 *  $from  MUST be an address on webbai.co.uk, or GoDaddy's mail server
 *         will drop the message as spoofed. Create it in cPanel > Email
 *         Accounts first (it never needs to receive anything).
 */

$to      = 'jack@webbai.co.uk';
$from    = 'website@webbai.co.uk';
$subject = 'New enquiry from webbai.co.uk';

/* ---------- Only accept POSTs ---------- */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: contact.html', true, 303);
    exit;
}

/* ---------- Helpers ---------- */
function field($key, $max = 2000) {
    $value = isset($_POST[$key]) ? trim((string) $_POST[$key]) : '';
    $value = str_replace(["\r", "\0"], '', $value);          // strip CR / NUL
    return mb_substr($value, 0, $max);
}
function bounce($ok) {
    header('Location: contact.html?sent=' . ($ok ? '1' : '0'), true, 303);
    exit;
}

/* ---------- Honeypot: silently accept and discard bot submissions ---------- */
if (field('website') !== '') {
    bounce(true);
}

/* ---------- Collect ---------- */
$name    = field('name', 120);
$company = field('company', 160);
$email   = field('email', 200);
$phone   = field('phone', 60);
$enquiry = field('enquiry', 40);
$size    = field('size', 20);
$message = field('message', 5000);
$consent = isset($_POST['consent']);

/* ---------- Validate ---------- */
if ($name === '' || $message === '' || !$consent || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    bounce(false);
}

/* ---------- Build the email ---------- */
$lines = [
    'New enquiry from webbai.co.uk',
    str_repeat('-', 40),
    'Name:      ' . $name,
    'Company:   ' . ($company !== '' ? $company : '—'),
    'Email:     ' . $email,
    'Phone:     ' . ($phone !== '' ? $phone : '—'),
    'Enquiry:   ' . ($enquiry !== '' ? $enquiry : '—'),
    'Team size: ' . ($size !== '' ? $size : '—'),
    '',
    'Message:',
    $message,
    '',
    str_repeat('-', 40),
    'Sent: ' . date('D, d M Y H:i:s') . ' (server time)',
    'IP:   ' . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown'),
];
$body = implode("\n", $lines);

/* Reply-To is safe because $email passed FILTER_VALIDATE_EMAIL and CRs were stripped. */
$headers = [
    'From: Webb AI Website <' . $from . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers), '-f' . $from);

bounce($sent);
