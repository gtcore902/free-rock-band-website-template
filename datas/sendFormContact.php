<?php
$config = require __DIR__ . '/config.php';
require __DIR__ . '/formHelpers.php';

form_guard();

$name = form_field('name');
$telephone = form_field('telephone');
$mail = form_field('mail');
$message = form_field('message');
$newsletter = form_field('newsletter') === 'oui' ? 'Yes' : 'No';

// Server side validation (same rules as js/mainFunctions.js)
$errors = [];
if ($name === '' || form_length($name) > 50) {
    $errors[] = 'Name required (50 characters max)';
}
if ($telephone !== '' && !preg_match('/^\+?[0-9 .()-]{6,20}$/', $telephone)) {
    $errors[] = 'Incorrect phone number';
}
if (!form_is_valid_email($mail)) {
    $errors[] = 'Incorrect email address';
}
if ($message === '' || form_length($message) > 3000) {
    $errors[] = 'Message required (3000 characters max)';
}
if ($errors) {
    form_respond(422, implode('<br />', $errors));
}

// Text to send (every user value is escaped)
$text = "Hi there,<br /><br />"
    . "Message from " . form_escape($config['site_name']) . ".<br />"
    . "The elements entered in the form are as follows :<br />"
    . "Name : " . form_escape($name) . "<br />"
    . "Phone number : " . form_escape($telephone) . "<br />"
    . "Email : " . form_escape($mail) . "<br /><br />"
    . "Message : " . form_escape($message) . "<br /><br />"
    . "Newsletter subscription : $newsletter<br /><br />"
    . "Reply to this email to answer " . form_escape($name) . " directly.";

$sending_ok = form_send_mail($config, 'Message from ' . $config['site_name'], $text, $mail);

if ($sending_ok) {
    form_respond(200, 'Thanks for your message !<br /><br />We will get back to you very soon.');
}
form_respond(500, 'There seems to be a problem ...');
