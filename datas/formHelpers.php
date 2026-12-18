<?php
/**
 * Shared helpers for the contact and newsletter form handlers.
 * Nothing to configure here: mail settings are in datas/config.php.
 */

// A human needs at least this many seconds between page load and submission.
const FORM_MIN_FILL_SECONDS = 3;

/**
 * Send an HTML fragment back to the page (read by js/mainFunctions.js) and stop.
 * $message must be trusted HTML: escape any user input with form_escape().
 */
function form_respond(int $status, string $message): void
{
    http_response_code($status);
    header('Content-Type: text/html; charset=UTF-8');
    echo '<p class="hardLight">' . $message . '</p>';
    exit;
}

/**
 * Read a POST field as a trimmed string ('' if missing or not a string).
 */
function form_field(string $name): string
{
    return isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
}

function form_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

/**
 * Escape user input before inserting it into the HTML email.
 */
function form_escape(string $value): string
{
    return nl2br(htmlspecialchars($value, ENT_QUOTES, 'UTF-8'));
}

function form_is_valid_email(string $email): bool
{
    // FILTER_VALIDATE_EMAIL also rejects line breaks, which prevents header injection.
    return form_length($email) <= 254 && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Reject anything that doesn't look like a real visitor using the form.
 */
function form_guard(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        form_respond(405, 'Method not allowed.');
    }

    $robotMessage = 'There seems to be a problem with the anti robot control ...';

    // Honeypot: a field hidden from humans, only bots fill it in.
    if (form_field('website') !== '') {
        form_respond(400, $robotMessage);
    }

    // Too fast to be human (also rejects requests that don't come from the page).
    if ((int) form_field('elapsed') < FORM_MIN_FILL_SECONDS) {
        form_respond(400, $robotMessage);
    }

    if (form_field('checkRobot') !== '7') {
        form_respond(400, $robotMessage);
    }
}

/**
 * Send an HTML email to the recipient set in datas/config.php.
 */
function form_send_mail(array $config, string $subject, string $html, string $replyTo = ''): bool
{
    if (!empty($config['smtp_host'])) {
        ini_set('SMTP', $config['smtp_host']);
    }

    $headers = [
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/html; charset=UTF-8',
        'From' => $config['from'],
    ];
    if ($replyTo !== '') {
        $headers['Reply-To'] = $replyTo;
    }

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    return mail($config['recipient'], $encodedSubject, $html, $headers);
}
