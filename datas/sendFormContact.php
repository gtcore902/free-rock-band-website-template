<?php
$config = require __DIR__ . '/config.php';

$name = strip_tags($_POST['name']);
$telephone = strip_tags($_POST['telephone']);
$mail = strip_tags($_POST['mail']);
$message = strip_tags($_POST['message']);
$checkRobot = strip_tags($_POST['checkRobot']);
$newsletter = strip_tags($_POST['newsletter']);

// text to send
$text = "Hi there,<br /><br />";
$text = $text . "Message from {$config['site_name']}.<br />";
$text = $text . "The elements entered in the form are as follows :<br />";
$text = $text . "Name : $name<br />";
$text = $text . "Phone number : $telephone<br />";
$text = $text . "Email :  $mail<br /><br />";
$text = $text . "Message : $message<br /><br />";
$text = $text . "Newsletter subscription : $newsletter<br /><br />";
$text = $text . "This is an automatic message, do not reply to it.";

$text = stripslashes($text);

// Recipient and subject of the message
$recipient = $config['recipient'];
$object = "Message from " . $config['site_name'];

// Headers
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
        echo "<p class=\"hardLight\">Thanks for your message !<br /><br />We will get back to you very soon.</p>";
    } else {
        echo "<p class=\"hardLight\">There seems to be a problem ...</p>";
    }

} else {
    echo "<p class=\"hardLight\">There seems to be a problem with the anti robot control ...</p>";
}
