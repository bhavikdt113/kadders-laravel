<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Services - WooCommerce Development</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="recaptcha-key" content="{{ config('services.google.captcha.key') }}">

    @vite(['resources/js/app.jsx', 'resources/css/app.css'])
    <link
        href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet" />
</head>

<body>
    <header id="woocommerce-header"></header>
    <div id="services-woocommerce"></div>
    <footer id="footer"></footer>
</body>

</html>
