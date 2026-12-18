<?php
$config = require __DIR__ . '/config.php';

$mail = strip_tags($_POST['mail']);
$checkRobot = strip_tags($_POST['checkRobot']);

// Text to send
$text = "Hi there,<br /><br />";
$text = $text . "Inscription from {$config['site_name']}.<br />";
$text = $text . "The elements entered in the form are as follows :<br />";
$text = $text . "Email :  $mail<br /><br />";
$text = $text . "This is an automatic message, do not reply to it.";

$text = stripslashes($text);

/// Recipient and subject of the message
$recipient = $config['recipient'];
$object = "Newsletter subscription from " . $config['site_name'];

//Headers
$headers = array(
    'Content-type' => 'text/html',
    'From' => $config['from'],
    'X-Mailer' => 'PHP/' . phpversion()
);

// Send the message then return data to current page with ajax
if ($checkRobot == 7) {
    if (!empty($config['smtp_host'])) {
        ini_set('SMTP', $config['smtp_host']);
    }
    $sending_ok = mail($recipient, $object, $text, $headers);
    if ($sending_ok) {
        echo "<p class=\"hardLight\">Thank you for your registration !</p>";
    } else {
        echo "<p class=\"hardLight\">There seems to be a problem ...</p>";
    }

} else {
    echo "<p class=\"hardLight\">There seems to be a problem with the anti robot control ...</p>";
}
