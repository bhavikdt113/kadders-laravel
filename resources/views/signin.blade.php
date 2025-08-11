<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SignIn</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @vite(['resources/js/app.jsx', 'resources/css/app.css'])
</head>

<body class="antialiased bg-gray-200 text-gray-900 font-sans">
    <div id="signin"></div>
</body>

</html>
