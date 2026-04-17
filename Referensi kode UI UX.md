### Kode Login CBT
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Cognitive Sanctuary | Login</title>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-container": "#005e3f",
                        "error": "#ba1a1a",
                        "on-secondary-fixed": "#002109",
                        "surface-container-low": "#f2f4f6",
                        "on-secondary": "#ffffff",
                        "primary-container": "#1b5e20",
                        "tertiary": "#00442d",
                        "primary": "#00450d",
                        "on-tertiary-fixed-variant": "#005236",
                        "primary-fixed": "#acf4a4",
                        "tertiary-fixed": "#6ffbbe",
                        "outline": "#717a6d",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#eff1f3",
                        "surface-bright": "#f7f9fb",
                        "tertiary-fixed-dim": "#4edea3",
                        "on-tertiary": "#ffffff",
                        "secondary-fixed": "#6bff8f",
                        "on-error": "#ffffff",
                        "inverse-surface": "#2d3133",
                        "secondary-fixed-dim": "#4ae176",
                        "outline-variant": "#c0c9bb",
                        "surface-variant": "#e0e3e5",
                        "surface-container-high": "#e6e8ea",
                        "on-tertiary-fixed": "#002113",
                        "on-primary-container": "#90d689",
                        "secondary-container": "#6bff8f",
                        "surface-dim": "#d8dadc",
                        "on-surface-variant": "#41493e",
                        "surface-container": "#eceef0",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#006e2f",
                        "surface": "#f7f9fb",
                        "background": "#f7f9fb",
                        "on-background": "#191c1e",
                        "on-secondary-container": "#007432",
                        "on-surface": "#191c1e",
                        "surface-tint": "#2a6b2c",
                        "error-container": "#ffdad6",
                        "primary-fixed-dim": "#91d78a",
                        "on-secondary-fixed-variant": "#005321",
                        "surface-container-highest": "#e0e3e5",
                        "on-primary-fixed-variant": "#0c5216",
                        "on-tertiary-container": "#4ddda2",
                        "on-primary-fixed": "#002203",
                        "on-primary": "#ffffff",
                        "inverse-primary": "#91d78a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "1rem",
                        "xl": "1.25rem",
                        "full": "9999px"
                    },
                    "fontFamily": {
                        "headline": ["Manrope"],
                        "body": ["Inter"],
                        "label": ["Inter"]
                    }
                },
            },
        }
    </script>
<style>
        .glassmorphism {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }
        .atmospheric-wash {
            background: radial-gradient(circle at center, #f7f9fb 0%, #eceef0 100%);
        }
        .signature-cta {
            background: linear-gradient(135deg, #00450d 0%, #1b5e20 100%);
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
</head>
<body class="bg-surface font-body text-on-surface antialiased overflow-hidden">
<!-- Suppressed Shell: BottomNavBar and SideNavBar are omitted for transactional login screen -->
<main class="min-h-screen relative flex items-center justify-center p-6 atmospheric-wash">
<!-- Background Decorative Elements -->
<div class="absolute inset-0 overflow-hidden pointer-events-none">
<div class="absolute -top-[10%] -left-[5%] w-[40rem] h-[40rem] rounded-full bg-secondary-fixed/10 blur-[120px]"></div>
<div class="absolute -bottom-[15%] -right-[5%] w-[50rem] h-[50rem] rounded-full bg-primary-fixed/20 blur-[150px]"></div>
</div>
<!-- Glassmorphism Login Card -->
<div class="glassmorphism w-full max-w-[480px] rounded-lg shadow-[0_12px_40px_rgba(25,28,30,0.06)] relative z-10 flex flex-col p-10 md:p-12">
<!-- Branding -->
<div class="mb-10 text-center">
<div class="inline-flex items-center justify-center w-16 h-16 bg-primary-container rounded-xl mb-6 shadow-sm">
<span class="material-symbols-outlined text-on-primary-container text-4xl" data-icon="auto_stories">auto_stories</span>
</div>
<h1 class="font-headline text-3xl font-extrabold text-primary tracking-tight mb-2">Cognitive Sanctuary</h1>
<p class="text-on-surface-variant font-label text-sm tracking-wide">Enter your credentials to begin your evaluation</p>
</div>
<!-- Form -->
<form action="#" class="space-y-8" method="POST">
<!-- Full Name Field -->
<div class="space-y-2">
<label class="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant px-1" for="full_name">Full Name</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline-variant group-focus-within:text-primary transition-colors" data-icon="person">person</span>
</div>
<input class="w-full h-14 pl-12 pr-4 bg-surface-container-low border-none rounded-md text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary transition-all duration-300" id="full_name" name="full_name" placeholder="e.g. Alexander Pierce" required="" type="text"/>
</div>
</div>
<!-- School Name Field -->
<div class="space-y-2">
<label class="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant px-1" for="school_name">School Name</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline-variant group-focus-within:text-primary transition-colors" data-icon="account_balance">account_balance</span>
</div>
<input class="w-full h-14 pl-12 pr-4 bg-surface-container-low border-none rounded-md text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary transition-all duration-300" id="school_name" name="school_name" placeholder="e.g. Royal Academy of Sciences" required="" type="text"/>
</div>
</div>
<!-- Information Notice -->
<div class="flex items-start gap-3 p-4 rounded-xl bg-surface-container-high/50">
<span class="material-symbols-outlined text-primary-container shrink-0" data-icon="info" style="font-variation-settings: 'FILL' 1;">info</span>
<p class="text-xs leading-relaxed text-on-surface-variant">
                        Ensure your details match your institutional records. Session integrity is monitored through secure proctoring protocols.
                    </p>
</div>
<!-- CTA Button -->
<button class="signature-cta w-full h-16 rounded-md flex items-center justify-center gap-3 text-on-primary font-headline font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-primary/20" type="submit">
<span>Start Exam</span>
<span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</form>
<!-- Footer Links -->
<div class="mt-10 flex flex-col items-center gap-4">
<a class="text-xs font-semibold text-primary hover:text-primary-container transition-colors tracking-wide" href="#">Technical Support</a>
<div class="w-12 h-[2px] bg-outline-variant/30 rounded-full"></div>
<p class="text-[10px] text-outline text-center uppercase tracking-[0.2em] font-medium opacity-60">
                    Managed by the Department of Digital Assessment
                </p>
</div>
</div>
<!-- System Status Floating Pill -->
<div class="fixed bottom-8 right-8 glassmorphism px-4 py-2 rounded-full shadow-sm flex items-center gap-2">
<div class="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></div>
<span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Server Secure</span>
</div>
</main>
<!-- Visual Asset Prompts -->
<!-- Background Image Replacement Not Applicable due to pure CSS/Gradient approach, but for context: -->
<!-- 
        <img src="placeholder.jpg" data-alt="high-end editorial background with soft green blurred circular gradients and abstract light leaks on a clean white surface">
    -->
</body></html>



### Kode Ongoing Exam

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Cognitive Sanctuary | Exam Session</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "tertiary-container": "#005e3f",
                    "error": "#ba1a1a",
                    "on-secondary-fixed": "#002109",
                    "surface-container-low": "#f2f4f6",
                    "on-secondary": "#ffffff",
                    "primary-container": "#1b5e20",
                    "tertiary": "#00442d",
                    "primary": "#00450d",
                    "on-tertiary-fixed-variant": "#005236",
                    "primary-fixed": "#acf4a4",
                    "tertiary-fixed": "#6ffbbe",
                    "outline": "#717a6d",
                    "on-error-container": "#93000a",
                    "inverse-on-surface": "#eff1f3",
                    "surface-bright": "#f7f9fb",
                    "tertiary-fixed-dim": "#4edea3",
                    "on-tertiary": "#ffffff",
                    "secondary-fixed": "#6bff8f",
                    "on-error": "#ffffff",
                    "inverse-surface": "#2d3133",
                    "secondary-fixed-dim": "#4ae176",
                    "outline-variant": "#c0c9bb",
                    "surface-variant": "#e0e3e5",
                    "surface-container-high": "#e6e8ea",
                    "on-tertiary-fixed": "#002113",
                    "on-primary-container": "#90d689",
                    "secondary-container": "#6bff8f",
                    "surface-dim": "#d8dadc",
                    "on-surface-variant": "#41493e",
                    "surface-container": "#eceef0",
                    "surface-container-lowest": "#ffffff",
                    "secondary": "#006e2f",
                    "surface": "#f7f9fb",
                    "background": "#f7f9fb",
                    "on-background": "#191c1e",
                    "on-secondary-container": "#007432",
                    "on-surface": "#191c1e",
                    "surface-tint": "#2a6b2c",
                    "error-container": "#ffdad6",
                    "primary-fixed-dim": "#91d78a",
                    "on-secondary-fixed-variant": "#005321",
                    "surface-container-highest": "#e0e3e5",
                    "on-primary-fixed-variant": "#0c5216",
                    "on-tertiary-container": "#4ddda2",
                    "on-primary-fixed": "#002203",
                    "on-primary": "#ffffff",
                    "inverse-primary": "#91d78a"
            },
            "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "1rem",
                    "xl": "1.25rem",
                    "full": "9999px"
            },
            "fontFamily": {
                    "headline": ["Manrope"],
                    "body": ["Inter"],
                    "label": ["Inter"]
            }
          },
        },
      }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .tonal-shift-no-borders {
            border: none !important;
        }
        .glass-header {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(20px);
        }
    </style>
</head>
<body class="bg-surface font-body text-on-surface antialiased overflow-hidden">
<!-- Top Navigation Bar (Shared Component Anchor) -->
<header class="fixed top-0 w-full z-50 glass-header shadow-[0_12px_40px_rgba(25,28,30,0.06)]">
<div class="flex justify-between items-center h-16 px-8 max-w-[1440px] mx-auto">
<div class="flex items-center gap-4">
<span class="text-xl font-bold text-emerald-900 font-headline tracking-tight">Cognitive Sanctuary</span>
<div class="h-6 w-[1px] bg-outline-variant/30 mx-2"></div>
<div class="flex flex-col">
<span class="text-xs font-headline font-semibold text-on-surface-variant uppercase tracking-widest">Medical Sciences</span>
<span class="text-sm font-bold text-on-surface">Unit 4: Neurobiology Fundamentals</span>
</div>
</div>
<div class="flex items-center gap-8">
<div class="flex items-center gap-3 px-4 py-2 bg-surface-container-low rounded-full">
<span class="material-symbols-outlined text-primary text-xl">timer</span>
<span class="font-headline font-bold text-lg tabular-nums tracking-tight">42:18</span>
</div>
<div class="flex items-center gap-4">
<button class="p-2 hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined text-slate-500" data-icon="help_outline">help_outline</span>
</button>
<button class="p-2 hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined text-slate-500" data-icon="notifications">notifications</span>
</button>
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden">
<img alt="Administrator Profile" class="w-full h-full object-cover" data-alt="professional portrait of a young male medical administrator in a bright office setting with soft focus background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSYCXSAdQplc93YAosu0zkbCFhxNbponmBfQgP_myfAPA-60J6DLy4xXNHTHjJZC07WjaQ8pqoEh-P8NGbFKqJAwLtyZN-GbQ5BMSVwiAS3y1fWAXKIVDfYuBqhTu7kR26k-uPVmLbf1fbxIuPggYX2b8Rt_9ohjSMTLe8W736YaZWUkIC5Nl45c1xnfIQL2CclNT0HZcOpzNU2JaizpXgGf3RJyYZKs3i1nUfxhqZLDGDz1KX25U12PV8eFpaqUPQvX7vyzAe9vo"/>
</div>
</div>
</div>
</div>
<!-- Progress Bar (The "Smooth Animated" requirement) -->
<div class="w-full h-1 bg-surface-container">
<div class="h-full bg-gradient-to-r from-primary to-primary-container w-[12.5%] transition-all duration-700 ease-in-out"></div>
</div>
</header>
<main class="pt-16 h-screen flex">
<!-- Left Sidebar: Progress Navigator (Asymmetric Sidebar) -->
<aside class="w-72 h-full bg-surface-container-low border-r border-transparent p-6 overflow-y-auto flex flex-col gap-6">
<div class="flex flex-col gap-1">
<h3 class="font-headline font-bold text-on-surface tracking-tight">Question Navigator</h3>
<p class="text-xs text-on-surface-variant">5 of 40 questions answered</p>
</div>
<!-- Question Grid -->
<div class="grid grid-cols-5 gap-2">
<!-- Answered (Green) -->
<button class="aspect-square flex items-center justify-center rounded-md bg-secondary-container text-on-secondary-container font-headline font-bold text-sm transition-all hover:scale-105">1</button>
<button class="aspect-square flex items-center justify-center rounded-md bg-secondary-container text-on-secondary-container font-headline font-bold text-sm transition-all hover:scale-105">2</button>
<button class="aspect-square flex items-center justify-center rounded-md bg-secondary-container text-on-secondary-container font-headline font-bold text-sm transition-all hover:scale-105">3</button>
<button class="aspect-square flex items-center justify-center rounded-md bg-secondary-container text-on-secondary-container font-headline font-bold text-sm transition-all hover:scale-105">4</button>
<!-- Active (Highlighted Primary) -->
<button class="aspect-square flex items-center justify-center rounded-md bg-primary text-on-primary font-headline font-bold text-sm ring-4 ring-primary-fixed/30 transition-all hover:scale-105">5</button>
<!-- Unanswered (Gray) -->
<script>
                    for(let i=6; i<=40; i++) {
                        document.write(`<button class="aspect-square flex items-center justify-center rounded-md bg-surface-container-high text-on-surface-variant font-headline font-semibold text-sm transition-all hover:bg-surface-variant hover:scale-105">${i}</button>`);
                    }
                </script>
</div>
<!-- Legend -->
<div class="mt-auto pt-6 flex flex-col gap-3">
<div class="flex items-center gap-3 text-xs font-semibold text-on-surface-variant">
<div class="w-3 h-3 rounded-sm bg-secondary-container"></div>
<span>Answered</span>
</div>
<div class="flex items-center gap-3 text-xs font-semibold text-on-surface-variant">
<div class="w-3 h-3 rounded-sm bg-primary"></div>
<span>Active Question</span>
</div>
<div class="flex items-center gap-3 text-xs font-semibold text-on-surface-variant">
<div class="w-3 h-3 rounded-sm bg-surface-container-high"></div>
<span>Unanswered</span>
</div>
</div>
</aside>
<!-- Center Area: Question Card -->
<section class="flex-1 overflow-y-auto bg-surface p-12">
<div class="max-w-3xl mx-auto flex flex-col gap-10">
<!-- Question Header -->
<div class="flex items-start justify-between">
<div class="flex flex-col gap-2">
<span class="font-headline text-primary font-extrabold uppercase tracking-widest text-xs">Question 05</span>
<h2 class="font-headline text-3xl font-bold text-on-surface leading-tight tracking-tight">Which neurotransmitter is primarily responsible for the rapid excitatory transmission in the mammalian central nervous system?</h2>
</div>
<button class="flex items-center gap-2 px-4 py-2 text-on-surface-variant font-semibold hover:bg-surface-container-low rounded-lg transition-all">
<span class="material-symbols-outlined text-xl" data-icon="flag">flag</span>
<span class="text-sm">Flag for Review</span>
</button>
</div>
<!-- Media/Context (Optional Editorial Layout) -->
<div class="w-full h-64 rounded-xl overflow-hidden shadow-sm bg-surface-container-low group">
<img alt="Neuroscience illustration" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="highly detailed digital illustration of human brain neural pathways with glowing synapses and complex network connections in emerald tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl-VXm4-Tv-YYX1BAyHpxo0pft56lJGbRQQpoL_sIJoCJsHjp8OGG4PlCNxWGg8eMWzp28OTRg8-3lmPxaWSpqdQIrnzG4Z9T2NQoJjscZ22OO9Q3imEPZVbaZgDslLYKrhvXrm75bnan4-AQfNt0GKKCwS6tv-ssgK-DIVA1hSWOk8wyM0JioeaKnZ75nlcGezNz9SizjRIzTJH_hAd-PBPpibaTFMPvFZfY1ffcvmxGkWMm7Grolif7Ljv2-YJ8HtsbZmhh56Q8"/>
</div>
<!-- Answer Options -->
<div class="flex flex-col gap-4">
<!-- Option A -->
<label class="group relative flex items-center p-6 bg-surface-container-lowest rounded-lg cursor-pointer transition-all hover:bg-surface-bright hover:shadow-md ring-1 ring-outline-variant/10">
<input class="hidden" name="exam_choice" type="radio"/>
<div class="flex items-center gap-6 w-full">
<span class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-md border-2 border-outline-variant text-on-surface-variant font-headline font-bold group-hover:border-primary group-hover:text-primary transition-all">A</span>
<span class="text-lg font-medium text-on-surface">Gamma-aminobutyric acid (GABA)</span>
</div>
</label>
<!-- Option B (Selected State) -->
<label class="group relative flex items-center p-6 bg-primary-fixed/20 rounded-lg cursor-pointer ring-2 ring-primary shadow-sm transition-all">
<input checked="" class="hidden" name="exam_choice" type="radio"/>
<div class="flex items-center gap-6 w-full">
<span class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-md bg-primary text-on-primary font-headline font-bold">B</span>
<span class="text-lg font-bold text-on-surface">L-Glutamate</span>
</div>
<span class="material-symbols-outlined text-primary ml-auto" data-icon="check_circle" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</label>
<!-- Option C -->
<label class="group relative flex items-center p-6 bg-surface-container-lowest rounded-lg cursor-pointer transition-all hover:bg-surface-bright hover:shadow-md ring-1 ring-outline-variant/10">
<input class="hidden" name="exam_choice" type="radio"/>
<div class="flex items-center gap-6 w-full">
<span class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-md border-2 border-outline-variant text-on-surface-variant font-headline font-bold group-hover:border-primary group-hover:text-primary transition-all">C</span>
<span class="text-lg font-medium text-on-surface">Dopamine</span>
</div>
</label>
<!-- Option D -->
<label class="group relative flex items-center p-6 bg-surface-container-lowest rounded-lg cursor-pointer transition-all hover:bg-surface-bright hover:shadow-md ring-1 ring-outline-variant/10">
<input class="hidden" name="exam_choice" type="radio"/>
<div class="flex items-center gap-6 w-full">
<span class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-md border-2 border-outline-variant text-on-surface-variant font-headline font-bold group-hover:border-primary group-hover:text-primary transition-all">D</span>
<span class="text-lg font-medium text-on-surface">Serotonin (5-HT)</span>
</div>
</label>
</div>
</div>
</section>
</main>
<!-- Bottom Action Bar (Transactional Suppression Check: Active) -->
<footer class="fixed bottom-0 left-72 right-0 h-20 bg-surface-container-lowest glass-header shadow-[0_-12px_40px_rgba(25,28,30,0.04)] flex items-center justify-between px-12">
<button class="flex items-center gap-2 px-6 py-3 bg-surface-container-highest text-on-surface font-headline font-bold rounded-md transition-all hover:bg-surface-variant hover:scale-[1.02]">
<span class="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
            Previous
        </button>
<div class="flex items-center gap-6">
<button class="px-6 py-2 text-primary font-bold hover:bg-primary-fixed/20 rounded-md transition-all">
                Save &amp; Pause
            </button>
<button class="flex items-center gap-3 px-8 py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold rounded-md shadow-lg shadow-primary/20 transition-all hover:scale-[1.05] active:scale-[0.98]">
                Next Question
                <span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</footer>
</body></html>



### Kode Exam Result

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Exam Results | Cognitive Sanctuary</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-container": "#005e3f",
                        "error": "#ba1a1a",
                        "on-secondary-fixed": "#002109",
                        "surface-container-low": "#f2f4f6",
                        "on-secondary": "#ffffff",
                        "primary-container": "#1b5e20",
                        "tertiary": "#00442d",
                        "primary": "#00450d",
                        "on-tertiary-fixed-variant": "#005236",
                        "primary-fixed": "#acf4a4",
                        "tertiary-fixed": "#6ffbbe",
                        "outline": "#717a6d",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#eff1f3",
                        "surface-bright": "#f7f9fb",
                        "tertiary-fixed-dim": "#4edea3",
                        "on-tertiary": "#ffffff",
                        "secondary-fixed": "#6bff8f",
                        "on-error": "#ffffff",
                        "inverse-surface": "#2d3133",
                        "secondary-fixed-dim": "#4ae176",
                        "outline-variant": "#c0c9bb",
                        "surface-variant": "#e0e3e5",
                        "surface-container-high": "#e6e8ea",
                        "on-tertiary-fixed": "#002113",
                        "on-primary-container": "#90d689",
                        "secondary-container": "#6bff8f",
                        "surface-dim": "#d8dadc",
                        "on-surface-variant": "#41493e",
                        "surface-container": "#eceef0",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#006e2f",
                        "surface": "#f7f9fb",
                        "background": "#f7f9fb",
                        "on-background": "#191c1e",
                        "on-secondary-container": "#007432",
                        "on-surface": "#191c1e",
                        "surface-tint": "#2a6b2c",
                        "error-container": "#ffdad6",
                        "primary-fixed-dim": "#91d78a",
                        "on-secondary-fixed-variant": "#005321",
                        "surface-container-highest": "#e0e3e5",
                        "on-primary-fixed-variant": "#0c5216",
                        "on-tertiary-container": "#4ddda2",
                        "on-primary-fixed": "#002203",
                        "on-primary": "#ffffff",
                        "inverse-primary": "#91d78a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "1rem",
                        "xl": "1.25rem",
                        "full": "9999px"
                    },
                    "fontFamily": {
                        "headline": ["Manrope"],
                        "body": ["Inter"],
                        "label": ["Inter"]
                    }
                },
            },
        }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        .font-headline { font-family: 'Manrope', sans-serif; }
        .tonal-shift-no-borders { border: none ! from ; }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .signature-gradient {
            background: linear-gradient(135deg, #00450d 0%, #1b5e20 100%);
        }
    </style>
</head>
<body class="bg-surface text-on-surface min-h-screen">
<!-- TopNavBar -->
<header class="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(25,28,30,0.06)]">
<div class="flex justify-between items-center h-16 px-8 max-w-[1440px] mx-auto">
<div class="flex items-center gap-8">
<span class="text-xl font-bold text-emerald-900 font-headline">Cognitive Sanctuary</span>
<nav class="hidden md:flex gap-6">
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Dashboard</a>
<a class="text-emerald-800 border-b-2 border-emerald-800 pb-1 font-headline font-semibold tracking-tight" href="#">Exams</a>
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Reports</a>
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Settings</a>
</nav>
</div>
<div class="flex items-center gap-4">
<button class="p-2 text-on-surface-variant hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="p-2 text-on-surface-variant hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined">help_outline</span>
</button>
<div class="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/20">
<img alt="Administrator Profile" class="w-full h-full object-cover" data-alt="professional headshot of a mature academic administrator with spectacles in a bright library setting with soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClAWXk4Akz4AqRvjg9iVHGObq2oPd8bhDeRAIBm7Iw0YmHOdp_tVaGBVvSdW-lSkwYXKkaRFoBc_1ww6rEVTWC4WsI9zPaj4fgXJsB-UoFv9Axyct2bsqAxiq2XVb8s49d5ZBN2wuPmDcErgrV7Q4yVRZG8ZBLfIN-XJnZb74RilqCAzWmsO8EurpH0mH45Fb7XTnBUoHMMuGIz8GnrQ4WwMwnVN-ePCe5BTbIRwTmHN6XHweb-E9TfbOiEZ3QlBgg-sKJERfhr-I"/>
</div>
</div>
</div>
</header>
<main class="pt-24 pb-16 px-6 max-w-6xl mx-auto">
<!-- Hero Celebration Section -->
<div class="relative overflow-hidden rounded-xl bg-surface-container mb-12 p-12 flex flex-col md:flex-row items-center gap-12">
<div class="absolute top-0 right-0 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
<div class="relative z-10 text-center md:text-left flex-1">
<span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold mb-6">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">stars</span>
                    EXAMINATION COMPLETED
                </span>
<h1 class="text-4xl md:text-5xl font-extrabold font-headline text-on-surface tracking-tight mb-4">
                    Excellent work, <br/>Dr. Harrison.
                </h1>
<p class="text-on-surface-variant text-lg max-w-md leading-relaxed mb-8">
                    Your assessment in <span class="font-semibold text-primary">Advanced Cognitive Neuroscience</span> has been successfully processed and verified.
                </p>
<div class="flex flex-wrap gap-4">
<button class="signature-gradient text-on-primary px-8 py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-all flex items-center gap-2">
                        Download Full Report
                        <span class="material-symbols-outlined text-[18px]">file_download</span>
</button>
<button class="bg-surface-container-lowest text-on-surface px-8 py-3 rounded-md font-semibold text-sm shadow-sm hover:bg-surface transition-all">
                        Review Answers
                    </button>
</div>
</div>
<!-- Prominent Score Display -->
<div class="relative z-10">
<div class="w-64 h-64 rounded-full bg-surface-container-lowest flex flex-col items-center justify-center border-[12px] border-secondary-container shadow-xl">
<span class="text-6xl font-black font-headline text-primary">94<span class="text-2xl text-on-surface-variant/60 font-medium">%</span></span>
<span class="text-on-surface-variant font-medium tracking-widest text-xs uppercase mt-2">Final Score</span>
</div>
<div class="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary px-6 py-2 rounded-full shadow-lg">
<span class="text-on-primary font-bold text-sm">TOP 5% IN CLASS</span>
</div>
</div>
</div>
<!-- Bento Grid Performance Summary -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Stat Card: Time -->
<div class="bg-surface-container-lowest p-8 rounded-lg">
<div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-6 text-primary">
<span class="material-symbols-outlined">timer</span>
</div>
<div class="text-3xl font-bold font-headline text-on-surface mb-1">42:15</div>
<div class="text-on-surface-variant text-sm font-medium">Total Duration</div>
<div class="mt-4 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-secondary w-[70%]"></div>
</div>
<div class="text-[11px] text-on-surface-variant mt-2">17m remaining of 60m total</div>
</div>
<!-- Stat Card: Accuracy -->
<div class="bg-surface-container-lowest p-8 rounded-lg">
<div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-6 text-primary">
<span class="material-symbols-outlined">target</span>
</div>
<div class="text-3xl font-bold font-headline text-on-surface mb-1">47 / 50</div>
<div class="text-on-surface-variant text-sm font-medium">Questions Correct</div>
<div class="mt-4 flex gap-1">
<div class="h-1.5 flex-1 bg-secondary rounded-full"></div>
<div class="h-1.5 flex-1 bg-secondary rounded-full"></div>
<div class="h-1.5 flex-1 bg-secondary rounded-full"></div>
<div class="h-1.5 flex-1 bg-secondary rounded-full"></div>
<div class="h-1.5 flex-1 bg-error/20 rounded-full"></div>
</div>
<div class="text-[11px] text-on-surface-variant mt-2">3 Incorrect • 0 Unanswered</div>
</div>
<!-- Stat Card: Proficiency -->
<div class="bg-surface-container-lowest p-8 rounded-lg">
<div class="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-6 text-primary">
<span class="material-symbols-outlined">psychology</span>
</div>
<div class="text-3xl font-bold font-headline text-on-surface mb-1">Advanced</div>
<div class="text-on-surface-variant text-sm font-medium">Skill Proficiency</div>
<div class="mt-6 flex -space-x-2">
<div class="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center border-2 border-surface-container-lowest">
<span class="material-symbols-outlined text-xs">verified</span>
</div>
<div class="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center border-2 border-surface-container-lowest">
<span class="material-symbols-outlined text-xs">local_library</span>
</div>
<div class="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center border-2 border-surface-container-lowest">
<span class="material-symbols-outlined text-xs">workspace_premium</span>
</div>
</div>
</div>
</div>
<!-- Section Analysis -->
<div class="mt-12">
<h3 class="text-xl font-bold font-headline text-on-surface mb-8">Section Breakdown</h3>
<div class="space-y-4">
<div class="bg-surface-container-low p-6 rounded-lg flex items-center justify-between">
<div class="flex items-center gap-6">
<div class="w-16 h-16 rounded-lg overflow-hidden shrink-0">
<img alt="Laboratory Close-up" class="w-full h-full object-cover" data-alt="abstract close-up of blue and green biological samples under a microscope in a high-tech clean laboratory" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTsUeka4xyc4UxW-ButR3aO8FnTQ7slsMqwSHiwgOewvPY0zbzexyzP11Lcil138jb38D1ivwkhUUgJnEIRy-gPaipypaTmD3GYxAgmSHbvVdCfWn5QJhuQ_RtPr7M3KN--4mW7tdQYWQuEZwS0PGRIbRQAjzY7tjTmJ28Ebvamm7f_7T8N1RKgmqQAdioMaSWocgXC8ckxfwxj5tUhU3isSYubfYvSPTJIuji-jSVeIt56xG23pzQq0MA2tGym2S-n-HTo3pbUlU"/>
</div>
<div>
<div class="text-on-surface font-bold font-headline">Part A: Neural Architecture</div>
<div class="text-on-surface-variant text-sm">Fundamental concepts of synaptic connections</div>
</div>
</div>
<div class="text-right">
<div class="text-primary font-bold">100%</div>
<div class="text-xs text-on-surface-variant uppercase tracking-tighter">Perfect Score</div>
</div>
</div>
<div class="bg-surface-container-low p-6 rounded-lg flex items-center justify-between">
<div class="flex items-center gap-6">
<div class="w-16 h-16 rounded-lg overflow-hidden shrink-0">
<img alt="Medical Scan" class="w-full h-full object-cover" data-alt="high contrast digital brain scan visualization with glowing emerald and white neural pathways on a dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnWYXB4G85RpO6maBovqSx6bjc1HB8kVuRJr1r41Ayqj4-ktHZEhphBVqpKbzjKUByVcs34ovgOmRTPEWlkaC_CpQLYAoUliFVoZpsHGg82CrO8pEVlrYLef8PdaP5WZss4sDxrn4sB5UGf1Lfv4ajdCw-6yMXTw3q7zXSqr0imZG9omIQnSe7T7OYw1uZq13Ho8oDvHmzTdoc3wpHET8_ncDJScx9yELgW8vXvnBpXJBWdRYEg99heTWX0K21w4ldFrNHE3eENAw"/>
</div>
<div>
<div class="text-on-surface font-bold font-headline">Part B: Cognitive Pathologies</div>
<div class="text-on-surface-variant text-sm">Diagnosis and treatment of neurodegenerative states</div>
</div>
</div>
<div class="text-right">
<div class="text-primary font-bold">88%</div>
<div class="text-xs text-on-surface-variant uppercase tracking-tighter">Above Average</div>
</div>
</div>
<div class="bg-surface-container-low p-6 rounded-lg flex items-center justify-between">
<div class="flex items-center gap-6">
<div class="w-16 h-16 rounded-lg overflow-hidden shrink-0">
<img alt="Analytical Workspace" class="w-full h-full object-cover" data-alt="modern minimal workspace with a digital tablet showing complex data charts and a clean desk surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPifYTtFo8ZekdR7cQDbqso0c78ClT9AMZT-dyYTPE7UDuJg9oQfN0l3u2vxEgn7ggLl9k3SE8F0JUx_IRRnPB6MfQxPvPPU180EpR-G0q17kXC9PKDJDP_dQ-O5MIn6tI1nkLO0bCW9llmdmfIrotHVyuzCHcJSGQbiJ84t_g6IVl-_gr9h8K8V_Frb7Pp2WTbs6I5k6auQcqD69oVnN2VCzXzUrgce_2MccowNSzGremheVqq_mzA7RtuLULmueFEStH7d-m584"/>
</div>
<div>
<div class="text-on-surface font-bold font-headline">Part C: Clinical Methodology</div>
<div class="text-on-surface-variant text-sm">Ethics and protocols in modern clinical research</div>
</div>
</div>
<div class="text-right">
<div class="text-primary font-bold">95%</div>
<div class="text-xs text-on-surface-variant uppercase tracking-tighter">Exceptional</div>
</div>
</div>
</div>
</div>
<!-- Footer Action -->
<div class="mt-16 border-t border-outline-variant/10 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
<div>
<h4 class="text-on-surface font-bold font-headline mb-1">What's next?</h4>
<p class="text-on-surface-variant text-sm">Your certification badge has been added to your profile.</p>
</div>
<div class="flex items-center gap-4">
<a class="text-primary font-semibold text-sm hover:underline" href="#">View Certificate</a>
<span class="w-1 h-1 bg-outline-variant/50 rounded-full"></span>
<a class="text-primary font-semibold text-sm hover:underline" href="#">Share to LinkedIn</a>
<span class="w-1 h-1 bg-outline-variant/50 rounded-full"></span>
<a class="text-primary font-semibold text-sm hover:underline" href="#">Take New Exam</a>
</div>
</div>
</main>
</body></html>


### Kode Admin dashboard

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Cognitive Sanctuary | Admin Dashboard</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "tertiary-container": "#005e3f",
                        "error": "#ba1a1a",
                        "on-secondary-fixed": "#002109",
                        "surface-container-low": "#f2f4f6",
                        "on-secondary": "#ffffff",
                        "primary-container": "#1b5e20",
                        "tertiary": "#00442d",
                        "primary": "#00450d",
                        "on-tertiary-fixed-variant": "#005236",
                        "primary-fixed": "#acf4a4",
                        "tertiary-fixed": "#6ffbbe",
                        "outline": "#717a6d",
                        "on-error-container": "#93000a",
                        "inverse-on-surface": "#eff1f3",
                        "surface-bright": "#f7f9fb",
                        "tertiary-fixed-dim": "#4edea3",
                        "on-tertiary": "#ffffff",
                        "secondary-fixed": "#6bff8f",
                        "on-error": "#ffffff",
                        "inverse-surface": "#2d3133",
                        "secondary-fixed-dim": "#4ae176",
                        "outline-variant": "#c0c9bb",
                        "surface-variant": "#e0e3e5",
                        "surface-container-high": "#e6e8ea",
                        "on-tertiary-fixed": "#002113",
                        "on-primary-container": "#90d689",
                        "secondary-container": "#6bff8f",
                        "surface-dim": "#d8dadc",
                        "on-surface-variant": "#41493e",
                        "surface-container": "#eceef0",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#006e2f",
                        "surface": "#f7f9fb",
                        "background": "#f7f9fb",
                        "on-background": "#191c1e",
                        "on-secondary-container": "#007432",
                        "on-surface": "#191c1e",
                        "surface-tint": "#2a6b2c",
                        "error-container": "#ffdad6",
                        "primary-fixed-dim": "#91d78a",
                        "on-secondary-fixed-variant": "#005321",
                        "surface-container-highest": "#e0e3e5",
                        "on-primary-fixed-variant": "#0c5216",
                        "on-tertiary-container": "#4ddda2",
                        "on-primary-fixed": "#002203",
                        "on-primary": "#ffffff",
                        "inverse-primary": "#91d78a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "1rem",
                        "xl": "1.25rem",
                        "full": "9999px"
                    },
                    "fontFamily": {
                        "headline": ["Manrope", "sans-serif"],
                        "body": ["Inter", "sans-serif"],
                        "label": ["Inter", "sans-serif"]
                    }
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .tonal-shift-no-borders {
            border: none !important;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(12px);
        }
        .primary-gradient {
            background: linear-gradient(135deg, #00450d 0%, #1b5e20 100%);
        }
    </style>
</head>
<body class="bg-surface font-body text-on-surface antialiased">
<!-- TopNavBar (Shared Component) -->
<header class="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-[0_12px_40px_rgba(25,28,30,0.06)] h-16 transition-all duration-300 ease-in-out">
<div class="flex justify-between items-center h-16 px-8 max-w-[1440px] mx-auto">
<div class="flex items-center gap-4">
<span class="text-xl font-bold text-emerald-900 font-headline">Cognitive Sanctuary</span>
</div>
<nav class="hidden md:flex items-center space-x-8">
<a class="text-emerald-800 border-b-2 border-emerald-800 pb-1 font-headline font-semibold tracking-tight" href="#">Dashboard</a>
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Exams</a>
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Reports</a>
<a class="text-slate-500 hover:text-emerald-700 transition-colors font-headline font-semibold tracking-tight" href="#">Settings</a>
</nav>
<div class="flex items-center gap-6">
<div class="flex items-center gap-2">
<button class="p-2 text-slate-500 hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="p-2 text-slate-500 hover:bg-emerald-50/50 rounded-lg transition-all duration-300">
<span class="material-symbols-outlined">help_outline</span>
</button>
</div>
<div class="flex items-center gap-3">
<img alt="Administrator Profile" class="w-8 h-8 rounded-full object-cover" data-alt="professional portrait of a male administrator in a clean white office setting with soft natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlPcQBFz5xbH4m14aeBhX0bezcuP4OZRE-FmLHn8sBubQwX6gIQpkNzmSkos1QXOamZdTjRBvN1Q8qfLGIReyMN7hrkmdyYyebEsaPKZF_ObVEMrBo6g3l2gQuCMWZFnKXUORKiFhRZTezjl9eiqKP6cfXQQBvkjLEPqyCjukMe7X1c1-R_ILpzQWA6v64jNNGP9TfUZlbxg-WM40NcTDishZQ48Vg0lIWUCNgNwAMuR3AU-uUoZoqfLrG6sKgCBZkDRzITiPaU2k"/>
</div>
</div>
</div>
</header>
<!-- SideNavBar (Shared Component) -->
<aside class="h-screen w-64 fixed left-0 top-0 bg-slate-50 flex flex-col py-6 px-4 gap-2 pt-20 border-r border-slate-200/10 hidden lg:flex">
<div class="mb-8 px-2">
<h2 class="text-lg font-black text-emerald-900 font-headline uppercase tracking-tighter">Admin Portal</h2>
<p class="text-xs text-on-surface-variant font-label">Institutional Access</p>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-3 py-3 px-4 bg-emerald-100/50 text-emerald-900 font-bold rounded-xl duration-200 ease-out" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-headline text-sm tracking-wide">Overview</span>
</a>
<a class="flex items-center gap-3 py-3 px-4 text-slate-600 hover:bg-slate-200/50 hover:translate-x-1 rounded-xl transition-all duration-200 ease-out" href="#">
<span class="material-symbols-outlined">play_circle</span>
<span class="font-headline text-sm tracking-wide">Live Sessions</span>
</a>
<a class="flex items-center gap-3 py-3 px-4 text-slate-600 hover:bg-slate-200/50 hover:translate-x-1 rounded-xl transition-all duration-200 ease-out" href="#">
<span class="material-symbols-outlined">library_books</span>
<span class="font-headline text-sm tracking-wide">Question Bank</span>
</a>
<a class="flex items-center gap-3 py-3 px-4 text-slate-600 hover:bg-slate-200/50 hover:translate-x-1 rounded-xl transition-all duration-200 ease-out" href="#">
<span class="material-symbols-outlined">analytics</span>
<span class="font-headline text-sm tracking-wide">Student Analytics</span>
</a>
<a class="flex items-center gap-3 py-3 px-4 text-slate-600 hover:bg-slate-200/50 hover:translate-x-1 rounded-xl transition-all duration-200 ease-out" href="#">
<span class="material-symbols-outlined">security</span>
<span class="font-headline text-sm tracking-wide">Proctoring</span>
</a>
</nav>
<div class="mt-auto space-y-4">
<button class="w-full py-3 px-4 primary-gradient text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add</span>
                New Examination
            </button>
<div class="pt-4 border-t border-slate-200/50 space-y-1">
<a class="flex items-center gap-3 py-2 px-4 text-slate-600 hover:bg-slate-200/50 rounded-xl transition-colors" href="#">
<span class="material-symbols-outlined">contact_support</span>
<span class="text-sm">Support</span>
</a>
<a class="flex items-center gap-3 py-2 px-4 text-error hover:bg-error-container/20 rounded-xl transition-colors" href="#">
<span class="material-symbols-outlined">logout</span>
<span class="text-sm">Sign Out</span>
</a>
</div>
</div>
</aside>
<!-- Main Content Canvas -->
<main class="lg:ml-64 pt-24 px-8 pb-12 max-w-[1440px]">
<div class="mb-10">
<h1 class="text-3xl font-extrabold text-on-surface font-headline tracking-tight mb-2">Examination Performance Dashboard</h1>
<p class="text-on-surface-variant max-w-2xl">Real-time insights from the "Cognitive Science &amp; Linguistics" Final. Last updated 4 minutes ago.</p>
</div>
<!-- Stats Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
<div class="bg-surface-container-lowest p-6 rounded-xl border border-transparent shadow-sm relative overflow-hidden group">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
<div class="flex flex-col gap-1 relative z-10">
<span class="text-on-surface-variant font-medium text-sm">Total Participants</span>
<span class="text-4xl font-bold text-on-surface font-headline">1,284</span>
<div class="flex items-center gap-1 text-secondary mt-2 text-xs font-bold">
<span class="material-symbols-outlined text-xs">trending_up</span>
<span>12% increase from previous batch</span>
</div>
</div>
</div>
<div class="bg-surface-container-lowest p-6 rounded-xl shadow-sm relative overflow-hidden group">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-fixed/10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
<div class="flex flex-col gap-1 relative z-10">
<span class="text-on-surface-variant font-medium text-sm">Average Score</span>
<span class="text-4xl font-bold text-on-surface font-headline">74.2<span class="text-lg font-medium text-on-surface-variant ml-1">%</span></span>
<div class="w-full bg-surface-container-low h-1.5 rounded-full mt-4">
<div class="bg-primary h-full rounded-full" style="width: 74%"></div>
</div>
</div>
</div>
<div class="bg-surface-container-lowest p-6 rounded-xl shadow-sm relative overflow-hidden group">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-secondary-fixed/20 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
<div class="flex flex-col gap-1 relative z-10">
<span class="text-on-surface-variant font-medium text-sm">Highest Score</span>
<span class="text-4xl font-bold text-on-surface font-headline">99.8<span class="text-lg font-medium text-on-surface-variant ml-1">%</span></span>
<div class="flex items-center gap-2 mt-3">
<div class="flex -space-x-2">
<img alt="Top Student 1" class="w-6 h-6 rounded-full border-2 border-white" data-alt="close up headshot of a smiling female student" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzDROqmRXUf0m2HDjToG9PJJwngnfI-MYKk243D9ZN0zTzPzNA_t3HuOagz3ANi4i-uW4M2uWUDDfIGgWiQNPTgEO7r_x3l38tjAdN6_E8LcJ4eg2Zn_yNXP8DrnwsrauwKUjZalOWtKuEvffcHA00q6VE53GQmRLjosojSglB9mh-fH97e8aCJrXXtigkv0ae1aEabOUeyMmmqOx5Of2IKE9IS5xbxbSHFwpFVQIy2DDXj5JGyPUbX_J3A_xhXEXCBr5EB8PHl8M"/>
<img alt="Top Student 2" class="w-6 h-6 rounded-full border-2 border-white" data-alt="close up headshot of a smiling male student" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2cWksTc5fcnJIt3MDZ2_UcgRQAPMoivx3Z67YECeWF-E5NeS7Ov3jhnpKEF4fnEo6lj5qfZ7x8Vb6mJddOPT7ZqgmZvxPe36ceJql5q3ZWqgmP3jXEj_RN6BwyiLGIZ6a4UewsT9ietc3e8uEXLgnIAPbKIlzUVSnh8VqgS0df32Ulmuq2bsrC7jzqm1xrsFeqpy4hhHZBvgX33f2d-_z0IO7hqjfb0s4gK9KFaQXMewPcbsOyXhJ-YEnuPClHFv_Kq6oNhn-3z8"/>
</div>
<span class="text-xs text-on-surface-variant">Top Performers</span>
</div>
</div>
</div>
</div>
<!-- Main Bento Grid Layout -->
<div class="grid grid-cols-12 gap-8">
<!-- Visualization: Score Distribution -->
<div class="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl shadow-sm">
<div class="flex justify-between items-center mb-8">
<div>
<h3 class="text-xl font-bold text-on-surface font-headline">Score Distribution</h3>
<p class="text-sm text-on-surface-variant">Bell curve analysis of results</p>
</div>
<div class="flex items-center gap-2 bg-surface-container-low p-1 rounded-md">
<button class="px-3 py-1 text-xs font-bold bg-white text-primary rounded-sm shadow-sm">By Count</button>
<button class="px-3 py-1 text-xs font-medium text-on-surface-variant">By %</button>
</div>
</div>
<!-- Mock Bar Chart -->
<div class="h-64 flex items-end gap-2 md:gap-4 relative">
<div class="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
<div class="border-b border-outline w-full"></div>
<div class="border-b border-outline w-full"></div>
<div class="border-b border-outline w-full"></div>
<div class="border-b border-outline w-full"></div>
<div class="border-b border-outline w-full"></div>
</div>
<div class="flex-1 bg-primary/10 rounded-t-lg transition-all hover:bg-primary/20 relative group" style="height: 20%;">
<div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">0-20</div>
</div>
<div class="flex-1 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30" style="height: 35%;"></div>
<div class="flex-1 bg-primary/40 rounded-t-lg transition-all hover:bg-primary/50" style="height: 60%;"></div>
<div class="flex-1 bg-primary rounded-t-lg transition-all hover:opacity-80" style="height: 90%;"></div>
<div class="flex-1 bg-primary/70 rounded-t-lg transition-all hover:bg-primary/80" style="height: 75%;"></div>
<div class="flex-1 bg-primary/30 rounded-t-lg transition-all hover:bg-primary/40" style="height: 45%;"></div>
<div class="flex-1 bg-primary/10 rounded-t-lg transition-all hover:bg-primary/20" style="height: 15%;"></div>
</div>
<div class="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-widest px-2">
<span>Fail</span>
<span>Below Avg</span>
<span>Average</span>
<span>Superior</span>
<span>Expert</span>
</div>
</div>
<!-- Leaderboard: Top 3 -->
<div class="col-span-12 lg:col-span-4 bg-surface-container-lowest p-8 rounded-xl shadow-sm">
<h3 class="text-xl font-bold text-on-surface font-headline mb-6">Elite Performers</h3>
<div class="space-y-6">
<!-- 1st Place -->
<div class="flex items-center gap-4 p-4 rounded-xl bg-primary-fixed/30 border border-primary/5 relative">
<div class="text-3xl">🥇</div>
<img alt="Sarah J." class="w-12 h-12 rounded-full object-cover border-2 border-primary" data-alt="headshot of a focused young woman looking directly at the camera" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8AcMOy9iwqd89jJbLtdLXNN9Rm0ZwQ1_wnShx39qshcaqZEe8N7QFqSNwbT5BBR03KjqaNMha9eFRHDhGgL26O1nlXD9xZl_8hMpIl9oE4UaQ1RPE22_ltQy8SU9YF-4KPwfGdsW880-JhRfOsTo6Tk3dP3FVmMpWe0VdARk8d2w-doUk5N3g36sGzwty1vyXSU7cRqHNQUycVHw4SljVvpmiMizlYyH1-mLFnNFJV2hsCRtBgt602-CJK80skInokduQI11IOqw"/>
<div class="flex-1">
<h4 class="font-bold text-on-surface text-sm">Sarah Jenkins</h4>
<p class="text-xs text-on-surface-variant">Score: 99.8%</p>
</div>
<div class="text-primary font-black text-xs">TOP 1</div>
</div>
<!-- 2nd Place -->
<div class="flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group">
<div class="text-2xl opacity-80">🥈</div>
<img alt="David L." class="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-outline-variant" data-alt="portrait of a male student with glasses in a library setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOHfIImcpFidp8CvFfIwLNwfYggWLaobafJtc0aH9l-KIlT_oe-C1S69YryL1FMUkw2GwRvVENVBT37AQA4N6FcGPTjtBbtX5eqb92b9v7MBmg3ZmNR5W8yi1LUm5rYUTK_Ey8IKxl30RhIaSuZ8TNwpJaANjn43vwVNqD0zC_PR9EbMzEMvfWNcmGjhBblCR6lMyEOdKj8JRfw2uXJFvRZ-YBg6XZ9tgjb8h5AP3G8NtzrVN5kzMxDl9HBmZCn4QOB-wN44QtZIg"/>
<div class="flex-1">
<h4 class="font-bold text-on-surface text-sm">David Linwood</h4>
<p class="text-xs text-on-surface-variant">Score: 98.4%</p>
</div>
</div>
<!-- 3rd Place -->
<div class="flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-colors group">
<div class="text-2xl opacity-80">🥉</div>
<img alt="Amara K." class="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-outline-variant" data-alt="portrait of a professional looking female student in a business casual outfit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYqo6enpCf45hIf6nmZVjyBy9UM84xapRriieIqFyQpae6q6FVjsRNMoAZn2aMtP6z2eqCadLXjaKRoBYCLAc-KNUiQufa-RuEF-APYVCPEIopurlQbG2xIrEviwQQ7WOg1QdTZyez0gITlHZc5v_Mxr-KySANSw9SiKq8Up2nHOtAspkN5sRMRTFoim_gwjOxFot9Z6ROSLJXXB09NknhIMpFJR9v6qp6YLpDiGTpGC7NBLcrd8N7D5jZRkob46oSSY6tGpnSPSQ"/>
<div class="flex-1">
<h4 class="font-bold text-on-surface text-sm">Amara Kalu</h4>
<p class="text-xs text-on-surface-variant">Score: 97.9%</p>
</div>
</div>
</div>
<button class="w-full mt-8 py-3 text-sm font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors border border-primary/10">
                    View Full Leaderboard
                </button>
</div>
<!-- Detailed Ranking Table -->
<div class="col-span-12 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div class="px-8 py-6 border-b border-surface-container-low flex justify-between items-center bg-white/50 backdrop-blur">
<h3 class="text-xl font-bold text-on-surface font-headline">Participant Ranking</h3>
<div class="flex gap-4">
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
<input class="pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-md text-xs focus:ring-2 focus:ring-primary w-64" placeholder="Search students..." type="text"/>
</div>
<button class="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-md text-xs font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined text-sm">filter_list</span>
                            Filter
                        </button>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-surface-container-low/30">
<tr>
<th class="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Rank</th>
<th class="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Student</th>
<th class="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Completion</th>
<th class="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Time Taken</th>
<th class="px-8 py-4 text-[10px] font-black text-on-surface-variant uppercase tracking-widest text-right">Score</th>
</tr>
</thead>
<tbody class="divide-y divide-surface-container-low">
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-8 py-5">
<span class="text-sm font-bold text-on-surface-variant">04</span>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-tertiary-fixed-dim/20 flex items-center justify-center text-tertiary font-bold text-[10px]">RW</div>
<div>
<div class="text-sm font-bold">Robert White</div>
<div class="text-[10px] text-on-surface-variant">robert.w@university.edu</div>
</div>
</div>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-2">
<div class="w-16 bg-surface-container-high h-1 rounded-full overflow-hidden">
<div class="bg-secondary h-full" style="width: 100%"></div>
</div>
<span class="text-[10px] font-bold text-on-surface-variant">100%</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">42m 12s</td>
<td class="px-8 py-5 text-right font-headline font-black text-primary">96.5%</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-8 py-5">
<span class="text-sm font-bold text-on-surface-variant">05</span>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-secondary-fixed/30 flex items-center justify-center text-secondary font-bold text-[10px]">EH</div>
<div>
<div class="text-sm font-bold">Elena Hristova</div>
<div class="text-[10px] text-on-surface-variant">e.hristova@university.edu</div>
</div>
</div>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-2">
<div class="w-16 bg-surface-container-high h-1 rounded-full overflow-hidden">
<div class="bg-secondary h-full" style="width: 100%"></div>
</div>
<span class="text-[10px] font-bold text-on-surface-variant">100%</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">51m 45s</td>
<td class="px-8 py-5 text-right font-headline font-black text-primary">94.2%</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-8 py-5">
<span class="text-sm font-bold text-on-surface-variant">06</span>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-primary-fixed-dim/40 flex items-center justify-center text-primary font-bold text-[10px]">MT</div>
<div>
<div class="text-sm font-bold">Marcus Thorne</div>
<div class="text-[10px] text-on-surface-variant">m.thorne@university.edu</div>
</div>
</div>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-2">
<div class="w-16 bg-surface-container-high h-1 rounded-full overflow-hidden">
<div class="bg-secondary h-full" style="width: 98%"></div>
</div>
<span class="text-[10px] font-bold text-on-surface-variant">98%</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">38m 04s</td>
<td class="px-8 py-5 text-right font-headline font-black text-primary">93.8%</td>
</tr>
<tr class="hover:bg-slate-50 transition-colors">
<td class="px-8 py-5">
<span class="text-sm font-bold text-on-surface-variant">07</span>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-outline-variant/30 flex items-center justify-center text-on-surface-variant font-bold text-[10px]">JS</div>
<div>
<div class="text-sm font-bold">Julia Stone</div>
<div class="text-[10px] text-on-surface-variant">j.stone@university.edu</div>
</div>
</div>
</td>
<td class="px-8 py-5">
<div class="flex items-center gap-2">
<div class="w-16 bg-surface-container-high h-1 rounded-full overflow-hidden">
<div class="bg-secondary h-full" style="width: 100%"></div>
</div>
<span class="text-[10px] font-bold text-on-surface-variant">100%</span>
</div>
</td>
<td class="px-8 py-5 text-sm text-on-surface-variant">58m 22s</td>
<td class="px-8 py-5 text-right font-headline font-black text-primary">91.0%</td>
</tr>
</tbody>
</table>
</div>
<div class="px-8 py-6 bg-surface-container-low/20 flex justify-center">
<nav class="flex gap-2">
<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-surface-container-high text-on-surface-variant hover:bg-surface-container-high">
<span class="material-symbols-outlined text-sm">chevron_left</span>
</button>
<button class="w-8 h-8 flex items-center justify-center rounded-md bg-primary text-white font-bold text-xs shadow-md">1</button>
<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white text-on-surface-variant font-bold text-xs hover:bg-surface-container-low transition-colors">2</button>
<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white text-on-surface-variant font-bold text-xs hover:bg-surface-container-low transition-colors">3</button>
<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-surface-container-high text-on-surface-variant hover:bg-surface-container-high">
<span class="material-symbols-outlined text-sm">chevron_right</span>
</button>
</nav>
</div>
</div>
</div>
</main>
<!-- Contextual Floating Button -->
<button class="fixed bottom-8 right-8 w-14 h-14 primary-gradient text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">file_download</span>
</button>
</body></html>