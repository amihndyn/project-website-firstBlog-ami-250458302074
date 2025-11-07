<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel Inertia React</title>

    @routes
    @viteReactRefresh
    {{-- Vite JS --}}
    @vite('resources/js/app.jsx')
    

    {{-- Inertia Head --}}
    @inertiaHead
    
</head>
<body>
    {{-- Mounting point Inertia --}}
    @inertia
</body>
</html>
