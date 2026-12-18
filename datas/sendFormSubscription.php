<?php
$config = require __DIR__ . '/config.php';
require __DIR__ . '/formHelpers.php';

form_guard();

$mail = form_field('mail');
if (!form_is_valid_email($mail)) {
    form_respond(422, 'Incorrect email address');
}

// Text to send (every user value is escaped)
$text = "Hi there,<br /><br />"
    . "Inscription from " . form_escape($config['site_name']) . ".<br />"
    . "The elements entered in the form are as follows :<br />"
    . "Email : " . form_escape($mail) . "<br /><br />"
    . "This is an automatic message, do not reply to it.";

$sending_ok = form_send_mail($config, 'Newsletter subscription from ' . $config['site_name'], $text);

if ($sending_ok) {
    form_respond(200, 'Thank you for your registration !');
}
form_respond(500, 'There seems to be a problem ...');
