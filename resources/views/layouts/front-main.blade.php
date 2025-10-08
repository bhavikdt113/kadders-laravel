<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">

    <title>@yield('title')</title>

    @if (app()->environment() === 'production')
        <meta name="title" content="Top Web Development Company USA | Kadders" />
        <meta name="description"
            content="Kadders is a trusted web development company delivering high-performing, secure, and scalable websites. Experience seamless web and mobile app development services." />
    @endif

    @hasSection('csrf')
        <meta name="csrf-token" content="{{ csrf_token() }}">
    @endif

    @hasSection('recaptcha')
        <meta name="recaptcha-key" content="{{ config('services.google.captcha.key') }}">
    @endif

    @vite(['resources/js/app.jsx', 'resources/css/app.css'])
    <link
        href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet" />

    @if (app()->environment() === 'production')
        <!-- Google Tag Manager -->
        <script>
            (function(w, d, s, l, i) {
                w[l] = w[l] || [];
                w[l].push({
                    'gtm.start':

                        new Date().getTime(),
                    event: 'gtm.js'
                });
                var f = d.getElementsByTagName(s)[0],

                    j = d.createElement(s),
                    dl = l != 'dataLayer' ? '&l=' + l : '';
                j.async = true;
                j.src =

                    'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
                f.parentNode.insertBefore(j, f);

            })(window, document, 'script', 'dataLayer', 'GTM-PR9BFHXX');
        </script>
        <!-- End Google Tag Manager -->
    @endif
</head>

<body>
    <!-- Google Tag Manager (noscript) -->
    <noscript>
        <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PR9BFHXX" height="0" width="0"
            style="display:none;visibility:hidden"></iframe>
    </noscript>
    <!-- End Google Tag Manager (noscript) -->

    @yield('body')
</body>

</html>
