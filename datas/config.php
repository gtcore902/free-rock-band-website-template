<?php
/**
 * ============================================================
 *  MAIL CONFIGURATION — used by the contact and newsletter forms
 * ============================================================
 *
 * This file stays on the server: these values are never sent to visitors.
 * Public values (band name, displayed email, social links...) are in config.js.
 */
return [
    // Your site name, used in the email body and subject
    'site_name' => 'yourbandname.com',

    // Email address that receives the form messages
    'recipient' => 'contact@yourbandname.com',

    // Sender address of the emails (should belong to your domain)
    'from' => 'form@yourbandname.com',

    // Optional SMTP host (Windows servers only). Leave empty to use the server default.
    'smtp_host' => '',
];
