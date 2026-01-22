<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Green Canvas | Cyber Earth Initiative</title>
    <!-- FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Three.js for 3D Background -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <style>
        /* --- CSS VARIABLES (Dark & Green Theme) --- */
        :root {
            --bg-color: #000000;
            --text-main: #e8f5e9;    /* Light Mint/White */
            --text-muted: #8fab96;   /* Muted Green/Grey */
            --accent-green: #2ecc71; /* Bright Emerald */
            --warning-yellow: #f1c40f;
            --danger-red: #e74c3c;
            
            /* Glassmorphism for Dark Theme */
            --glass-bg: rgba(20, 20, 20, 0.6);
            --glass-border: rgba(46, 204, 113, 0.3);
            --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.7);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background-color: var(--bg-color);
            color: var(--text-main);
            overflow-x: hidden;
            min-height: 100vh;
            position: relative;
        }

        /* --- BACKGROUND CONTAINER --- */
        #canvas-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            /* Dark Radial Gradient */
            background: radial-gradient(circle at center, #051005 0%, #000000 100%);
            overflow: hidden;
        }

        /* --- ANIMATIONS & EFFECTS --- */
        
        /* 1. Scroll Reveal */
        .reveal-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
        }
        
        .reveal-on-scroll.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* 2. Text Shimmer Effect */
        .shimmer-text {
            background: linear-gradient(to right, #e8f5e9 20%, #2ecc71 40%, #2ecc71 60%, #e8f5e9 80%);
            background-size: 200% auto;
            color: #e8f5e9;
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shine 3s linear infinite;
        }
        
        @keyframes shine {
            to { background-position: 200% center; }
        }

        /* 3. Floating Card Animation */
        @keyframes floatCard {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
        }

        /* 4. Button Pulse */
        @keyframes pulseGreen {
            0% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.4); }
            70% { box-shadow: 0 0 0 15px rgba(46, 204, 113, 0); }
            100% { box-shadow: 0 0 0 0 rgba(46, 204, 113, 0); }
        }

        /* --- GLASSMORPHIC UTILITIES --- */
        .glass-box {
            background: var(--glass-bg);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            box-shadow: var(--glass-shadow);
            transition: all 0.3s ease;
        }

        .glass-box:hover {
            border-color: var(--accent-green);
            transform: translateY(-5px) scale(1.02); /* Added subtle scale */
            box-shadow: 0 0 30px rgba(46, 204, 113, 0.3);
        }

        /* --- BUTTONS --- */
        .neon-btn {
            padding: 15px 40px;
            border-radius: 50px;
            border: 2px solid var(--accent-green);
            background: transparent;
            color: var(--accent-green);
            font-size: 1.1rem;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 0 15px rgba(46, 204, 113, 0.2);
            animation: pulseGreen 2s infinite;
        }

        .neon-btn:hover {
            background: var(--accent-green);
            color: black;
            box-shadow: 0 0 35px rgba(46, 204, 113, 0.8);
            animation: none; /* Stop pulse on hover */
        }

        /* NEW: Secondary Outline Button */
        .outline-btn {
            padding: 12px 35px;
            border-radius: 50px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            background: rgba(255, 255, 255, 0.05);
            color: var(--text-main);
            font-size: 0.9rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            transition: all 0.3s ease;
            backdrop-filter: blur(5px);
            margin-top: 10px;
            display: inline-block;
        }

        .outline-btn:hover {
            border-color: var(--accent-green);
            color: var(--accent-green);
            background: rgba(46, 204, 113, 0.1);
            box-shadow: 0 0 20px rgba(46, 204, 113, 0.2);
            transform: translateY(-2px);
        }

        .section-footer {
            text-align: center;
            width: 100%;
            margin-top: 3rem;
        }

        /* --- TYPOGRAPHY --- */
        .neon-text {
            color: var(--accent-green);
            font-weight: 800;
            text-shadow: 0 0 15px rgba(46, 204, 113, 0.5);
        }

        /* --- NAVIGATION --- */
        nav {
            width: 90%;
            max-width: 1000px;
            margin: 0 auto;
            padding: 1rem 2.5rem;
            
            display: flex;
            justify-content: flex-end; 
            align-items: center;
            
            position: fixed; 
            top: 25px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1000;
            
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(15px);
            border-radius: 50px; 
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: all 0.3s ease;
        }

        nav:hover {
            box-shadow: 0 15px 40px rgba(46, 204, 113, 0.15);
            border-color: rgba(46, 204, 113, 0.5);
            transform: translateX(-50%) translateY(-2px);
        }

        .logo {
            position: absolute; 
            left: 50%;
            transform: translateX(-50%);
            
            font-size: 1.5rem;
            font-weight: 900;
            letter-spacing: 1px;
            display: flex;
            align-items: center;
            gap: 10px;
            color: var(--text-main);
            white-space: nowrap;
        }

        .nav-links a {
            text-decoration: none;
            color: var(--text-main);
            margin-left: 20px;
            font-weight: 700;
            font-size: 0.85rem;
            transition: color 0.3s;
            text-transform: uppercase;
            letter-spacing: 1px;
            position: relative;
        }
        
        /* Underline animation for links */
        .nav-links a::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -5px;
            left: 0;
            background-color: var(--accent-green);
            transition: width 0.3s;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        .nav-links a:hover {
            color: var(--accent-green);
            text-shadow: 0 0 5px var(--accent-green);
        }
        
        @media (max-width: 900px) {
            nav {
                width: 95%;
                padding: 1rem;
                justify-content: center; 
            }
            .logo {
                position: relative;
                left: auto;
                transform: none;
            }
            .nav-links { display: none; }
        }

        /* --- HERO SECTION --- */
        header {
            min-height: 90vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 0 20px;
            position: relative;
        }

        header h1 {
            font-size: 5rem;
            line-height: 1.1;
            margin-bottom: 20px;
            text-transform: uppercase;
            color: var(--text-main);
            text-shadow: 0 0 20px rgba(46, 204, 113, 0.2);
        }
        
        .hero-span {
            display: block;
            /* Shimmer animation applied via class in HTML */
        }

        header p {
            font-size: 1.4rem;
            color: var(--text-muted);
            max-width: 600px;
            margin: 0 auto 40px auto;
            font-weight: 500;
        }

        /* --- AQI METER (NEW) --- */
        .aqi-container {
            margin-top: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            animation: fadeIn 2s ease-in;
        }

        .aqi-card {
            padding: 15px 25px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            gap: 20px;
            backdrop-filter: blur(20px);
            border: 1px solid rgba(46, 204, 113, 0.3);
            background: rgba(0,0,0,0.4);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .gauge-wrapper {
            position: relative;
            width: 100px;
            height: 50px; /* Semicircle */
            overflow: hidden;
        }

        .gauge-arc {
            width: 100px;
            height: 100px;
            background: conic-gradient(from 270deg, #2ecc71 0deg, #f1c40f 90deg, #e74c3c 180deg);
            border-radius: 50%;
            position: absolute;
            top: 0;
            left: 0;
            transform: rotate(-90deg);
        }

        .gauge-inner {
            width: 80px;
            height: 80px;
            background: #000; /* Matches dark background */
            border-radius: 50%;
            position: absolute;
            top: 10px;
            left: 10px;
            z-index: 2;
        }

        .gauge-needle {
            width: 50px;
            height: 2px;
            background: #fff;
            position: absolute;
            bottom: 0;
            left: 50px; /* Center horizontal */
            transform-origin: left center;
            transform: rotate(180deg); /* Start at 0 */
            z-index: 3;
            transition: transform 1.5s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 0 5px rgba(255,255,255,0.8);
        }
        
        .needle-pivot {
            width: 8px;
            height: 8px;
            background: #fff;
            border-radius: 50%;
            position: absolute;
            bottom: -4px;
            left: 46px;
            z-index: 4;
        }

        .aqi-info {
            text-align: left;
        }

        .aqi-label {
            font-size: 0.75rem;
            color: var(--text-muted);
            letter-spacing: 1px;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .live-dot {
            width: 8px;
            height: 8px;
            background: #e74c3c;
            border-radius: 50%;
            display: inline-block;
            animation: pulseRed 1.5s infinite;
        }

        .aqi-score {
            font-size: 2.2rem;
            font-weight: 800;
            color: #fff;
            line-height: 1;
            margin: 5px 0;
        }

        .aqi-status {
            font-size: 0.9rem;
            color: var(--warning-yellow);
            font-weight: 600;
        }
        
        @keyframes pulseRed {
            0% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0.4); }
            70% { box-shadow: 0 0 0 6px rgba(231, 76, 60, 0); }
            100% { box-shadow: 0 0 0 0 rgba(231, 76, 60, 0); }
        }

        /* --- TESTIMONIALS (MARQUEE) --- */
        .marquee-section {
            padding: 4rem 0;
            overflow: hidden;
            position: relative;
            background: rgba(0, 0, 0, 0.4);
            border-top: 1px solid rgba(255,255,255,0.05);
            border-bottom: 1px solid rgba(255,255,255,0.05);
            backdrop-filter: blur(5px);
        }

        .marquee-track {
            display: flex;
            gap: 40px;
            width: max-content;
            animation: scroll 25s linear infinite;
        }

        .marquee-track:hover {
            animation-play-state: paused;
        }

        .testimonial-card {
            width: 400px;
            padding: 25px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            gap: 20px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 15px;
            transition: transform 0.3s;
        }
        
        .testimonial-card:hover {
            background: rgba(255,255,255,0.1);
            transform: scale(1.05);
        }

        .avatar {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            border: 2px solid var(--accent-green);
            background-size: cover;
            background-position: center;
        }

        .quote-content h4 {
            color: var(--text-main);
            margin-bottom: 5px;
            font-weight: 700;
        }

        /* --- FACTS GRID --- */
        .section {
            padding: 6rem 5%;
        }

        .section-title {
            text-align: center;
            margin-bottom: 4rem;
            font-size: 3rem;
            color: var(--text-main);
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        
        .section-title span {
            color: var(--accent-green);
            text-shadow: 0 0 15px rgba(46, 204, 113, 0.4);
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
        }

        .card {
            padding: 3rem 2rem;
            text-align: center;
            background: var(--glass-bg);
            backdrop-filter: blur(12px);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            /* Floating Animation */
            animation: floatCard 6s ease-in-out infinite;
        }
        
        /* Staggered float animations */
        .grid .card:nth-child(1) { animation-delay: 0s; }
        .grid .card:nth-child(2) { animation-delay: 2s; }
        .grid .card:nth-child(3) { animation-delay: 4s; }

        .icon-box {
            font-size: 3rem;
            margin-bottom: 20px;
            color: var(--accent-green);
            filter: drop-shadow(0 0 10px rgba(46, 204, 113, 0.4));
            transition: transform 0.5s;
        }
        
        .card:hover .icon-box {
            transform: rotateY(180deg);
        }
        
        .card h3 {
            color: var(--text-main);
            margin-bottom: 10px;
        }
        
        .card p {
            color: var(--text-muted);
        }

        /* --- POLICIES SECTION (NEW) --- */
        .policy-card {
            display: flex;
            align-items: center;
            gap: 20px;
            text-align: left;
            position: relative;
            overflow: hidden;
        }
        
        .policy-badge {
            background: rgba(46, 204, 113, 0.15);
            color: var(--accent-green);
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: bold;
            margin-bottom: 10px;
            display: inline-block;
            border: 1px solid rgba(46, 204, 113, 0.3);
        }

        /* --- NEWS SECTION (NEW) --- */
        .news-card {
            text-align: left;
            position: relative;
        }
        
        .news-image {
            height: 150px;
            background-color: #222;
            border-radius: 10px;
            margin-bottom: 15px;
            background-size: cover;
            background-position: center;
            position: relative;
        }
        
        .news-tag {
            position: absolute;
            top: 10px;
            left: 10px;
            background: var(--accent-green);
            color: black;
            font-weight: bold;
            padding: 3px 10px;
            border-radius: 4px;
            font-size: 0.7rem;
        }
        
        .news-date {
            font-size: 0.8rem;
            color: var(--text-muted);
            display: flex;
            align-items: center;
            gap: 5px;
            margin-bottom: 5px;
        }

        /* --- CALCULATOR --- */
        .calc-wrapper {
            max-width: 700px;
            margin: 0 auto;
            padding: 3rem;
            text-align: center;
            background: var(--glass-bg);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            backdrop-filter: blur(10px);
        }

        .calc-input {
            width: 80%;
            padding: 20px;
            margin: 30px 0;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 10px;
            background: rgba(0,0,0,0.3);
            color: var(--text-main);
            font-size: 1.5rem;
            text-align: center;
            outline: none;
            transition: all 0.3s;
        }
        
        .calc-input:focus {
            border-color: var(--accent-green);
            box-shadow: 0 0 25px rgba(46, 204, 113, 0.3);
        }

        .result-box {
            margin-top: 30px;
            padding: 20px;
            display: none;
            border-top: 1px solid rgba(255,255,255,0.1);
            animation: slideDown 0.5s ease-out;
        }
        
        @keyframes slideDown {
            from { opacity:0; transform: translateY(-10px); }
            to { opacity:1; transform: translateY(0); }
        }

        /* --- FOOTER --- */
        footer {
            background: rgba(0, 0, 0, 0.9);
            border-top: 1px solid rgba(46, 204, 113, 0.2);
            padding: 4rem 5% 2rem;
            margin-top: 4rem;
            position: relative;
            z-index: 10;
        }

        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
            margin-bottom: 3rem;
        }

        .footer-col h3 {
            color: var(--text-main);
            font-size: 1.2rem;
            margin-bottom: 1.5rem;
            position: relative;
            display: inline-block;
        }

        .footer-col h3::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: -5px;
            width: 30px;
            height: 2px;
            background: var(--accent-green);
        }

        .footer-col p {
            color: var(--text-muted);
            font-size: 0.9rem;
            line-height: 1.6;
        }

        .footer-links {
            list-style: none;
        }

        .footer-links li {
            margin-bottom: 10px;
        }

        .footer-links a {
            color: var(--text-muted);
            text-decoration: none;
            transition: color 0.3s, padding 0.3s;
            font-size: 0.9rem;
        }

        .footer-links a:hover {
            color: var(--accent-green);
            padding-left: 5px;
        }

        .social-icons {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }

        .social-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.05);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-main);
            text-decoration: none;
            transition: all 0.3s;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .social-icon:hover {
            background: var(--accent-green);
            color: black;
            box-shadow: 0 0 15px rgba(46, 204, 113, 0.5);
            transform: translateY(-3px);
        }

        .footer-bottom {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            color: var(--text-muted);
            font-size: 0.8rem;
        }

        /* --- GLOBAL ANIMATIONS --- */
        @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-400px * 4 - 160px)); }
        }

        @media (max-width: 768px) {
            header h1 { font-size: 2.8rem; }
            .nav-links { display: none; }
        }
    </style>
</head>
<body>

    <!-- 3D BACKGROUND CONTAINER -->
    <div id="canvas-container"></div>

    <!-- NAV -->
    <nav>
        <div class="logo">
            <i class="fa-solid fa-leaf" style="color: var(--accent-green);"></i>
            <span>GREEN <span style="color:var(--accent-green)">CANVAS</span></span>
        </div>
        <div class="nav-links">
            <a href="#about">MISSION</a>
            <a href="#initiatives">POLICIES</a>
            <a href="#news">NEWS</a>
            <a href="#testimonials">VOICES</a>
            <a href="#calculator">IMPACT</a>
        </div>
    </nav>

    <!-- HERO -->
    <header>
        <h1 class="glass-box reveal-on-scroll" style="padding: 20px 40px; border:none; background: rgba(0,0,0,0.2);">
            POLLUTION ENDS<br>
            <span class="hero-span shimmer-text">WHEN ACTION BEGINS</span>
        </h1>
        <p class="reveal-on-scroll">National Pollution Control Day 2025. Restoring the planet, one byte at a time.</p>
        
        <div class="reveal-on-scroll" style="display: flex; gap: 20px; align-items: center;">
            <button onclick="document.getElementById('calculator').scrollIntoView({behavior: 'smooth'})" class="neon-btn">
                Initiate Protocol
            </button>
            <button onclick="document.getElementById('about').scrollIntoView({behavior: 'smooth'})" class="outline-btn" style="margin-top:0;">
                Learn More
            </button>
        </div>

        <!-- AQI METER WIDGET -->
        <div class="aqi-container reveal-on-scroll">
            <div class="aqi-card">
                <div class="gauge-wrapper">
                    <div class="gauge-arc"></div>
                    <div class="gauge-inner"></div>
                    <div class="gauge-needle" id="aqi-needle"></div>
                    <div class="needle-pivot"></div>
                </div>
                <div class="aqi-info">
                    <div class="aqi-label">
                        <span class="live-dot"></span> LIVE AQI • DELHI
                    </div>
                    <div class="aqi-score" id="aqi-text">0</div>
                    <div class="aqi-status" id="aqi-status">ANALYZING...</div>
                </div>
            </div>
        </div>
    </header>

    <!-- TESTIMONIALS -->
    <section id="testimonials" class="marquee-section reveal-on-scroll">
        <div class="marquee-track">
            <!-- Card 1 -->
            <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/David_Attenborough_at_the_Great_Barrier_Reef_%283086968037%29_crop.jpg/800px-David_Attenborough_at_the_Great_Barrier_Reef_%283086968037%29_crop.jpg');"></div>
                <div class="quote-content">
                    <h4>Sir David Attenborough</h4>
                    <p style="color: #bbb">"The natural world is changing. We are totally dependent on it."</p>
                </div>
            </div>
            <!-- Card 2 -->
            <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/c/c2/Greta_Thunberg_at_the_Parliament_%28cropped%29.jpg');"></div>
                <div class="quote-content">
                    <h4>Greta Thunberg</h4>
                    <p style="color: #bbb">"You are never too small to make a difference."</p>
                </div>
            </div>
            <!-- Card 3 -->
            <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/0/05/Jane_Goodall_2015.jpg');"></div>
                <div class="quote-content">
                    <h4>Dr. Jane Goodall</h4>
                    <p style="color: #bbb">"You have to decide what kind of difference you want to make."</p>
                </div>
            </div>
             <!-- Card 4 -->
             <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Wangari_Maathai_2001.jpg/640px-Wangari_Maathai_2001.jpg');"></div>
                <div class="quote-content">
                    <h4>Wangari Maathai</h4>
                    <p style="color: #bbb">"It's the little things citizens do. That's what will make the difference."</p>
                </div>
            </div>
            <!-- Duplicates -->
             <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/David_Attenborough_at_the_Great_Barrier_Reef_%283086968037%29_crop.jpg/800px-David_Attenborough_at_the_Great_Barrier_Reef_%283086968037%29_crop.jpg');"></div>
                <div class="quote-content">
                    <h4>Sir David Attenborough</h4>
                    <p style="color: #bbb">"The natural world is changing. We are totally dependent on it."</p>
                </div>
            </div>
            <div class="testimonial-card">
                <div class="avatar" style="background-image: url('https://upload.wikimedia.org/wikipedia/commons/c/c2/Greta_Thunberg_at_the_Parliament_%28cropped%29.jpg');"></div>
                <div class="quote-content">
                    <h4>Greta Thunberg</h4>
                    <p style="color: #bbb">"You are never too small to make a difference."</p>
                </div>
            </div>
        </div>
        
        <!-- NEW BUTTON -->
        <div class="section-footer">
            <button class="outline-btn">Join The Conversation</button>
        </div>
    </section>

    <!-- GRID -->
    <section id="about" class="section">
        <h2 class="section-title reveal-on-scroll">THE <span>THREAT</span></h2>
        <div class="grid">
            <div class="card glass-box reveal-on-scroll">
                <div class="icon-box"><i class="fa-solid fa-mask-ventilator"></i></div>
                <h3>TOXIC AIR</h3>
                <p>Pollution is the silent killer. Restore the air, restore the future.</p>
            </div>
            <div class="card glass-box reveal-on-scroll">
                <div class="icon-box"><i class="fa-solid fa-bottle-droplet"></i></div>
                <h3>PLASTIC OCEAN</h3>
                <p>Our oceans are drowning in synthetic waste. We must reverse the tide.</p>
            </div>
            <div class="card glass-box reveal-on-scroll">
                <div class="icon-box"><i class="fa-solid fa-temperature-high"></i></div>
                <h3>CRITICAL HEAT</h3>
                <p>Global temperatures are rising. The planet is feverish.</p>
            </div>
        </div>
        
        <!-- NEW BUTTON -->
        <div class="section-footer reveal-on-scroll">
            <button class="outline-btn">Read Full Report</button>
        </div>
    </section>

    <!-- GOVERNMENT INITIATIVES SECTION -->
    <section id="initiatives" class="section">
        <h2 class="section-title reveal-on-scroll">GOVERNMENT <span>ACTION</span></h2>
        <div class="grid">
            <!-- Policy 1 -->
            <div class="card glass-box reveal-on-scroll policy-card">
                <div style="flex:1;">
                    <span class="policy-badge">CLEAN AIR</span>
                    <h3>NCAP Mission</h3>
                    <p>National Clean Air Programme targets 20-30% reduction in particulate matter concentrations by 2024.</p>
                </div>
                <div style="font-size: 2rem; color: var(--accent-green);"><i class="fa-solid fa-wind"></i></div>
            </div>
            <!-- Policy 2 -->
            <div class="card glass-box reveal-on-scroll policy-card">
                <div style="flex:1;">
                    <span class="policy-badge">WASTE MGMT</span>
                    <h3>Swachh Bharat</h3>
                    <p>A massive nationwide campaign to eliminate open defecation and improve solid waste management.</p>
                </div>
                <div style="font-size: 2rem; color: var(--accent-green);"><i class="fa-solid fa-broom"></i></div>
            </div>
            <!-- Policy 3 -->
            <div class="card glass-box reveal-on-scroll policy-card">
                <div style="flex:1;">
                    <span class="policy-badge">ENERGY</span>
                    <h3>Green Hydrogen</h3>
                    <p>National Green Hydrogen Mission aims to make India a global hub for production and export.</p>
                </div>
                <div style="font-size: 2rem; color: var(--accent-green);"><i class="fa-solid fa-solar-panel"></i></div>
            </div>
        </div>
        
        <!-- NEW BUTTON -->
        <div class="section-footer reveal-on-scroll">
            <button class="outline-btn">Track Progress</button>
        </div>
    </section>

    <!-- ECO NEWS SECTION -->
    <section id="news" class="section">
        <h2 class="section-title reveal-on-scroll">ECO <span>HEADLINES</span></h2>
        <div class="grid">
            <!-- News 1 -->
            <div class="card glass-box reveal-on-scroll news-card">
                <div class="news-image" style="background-image: url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                    <span class="news-tag">LIVE</span>
                </div>
                <div class="news-date"><i class="fa-regular fa-clock"></i> 2 Hours Ago</div>
                <h3>Global Renewables Surge</h3>
                <p>Solar and wind energy production hit record highs this quarter, signaling a major shift.</p>
            </div>
            <!-- News 2 -->
            <div class="card glass-box reveal-on-scroll news-card">
                <div class="news-image" style="background-image: url('https://images.unsplash.com/photo-1611273426761-53c97385a6e1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                    <span class="news-tag">POLICY</span>
                </div>
                <div class="news-date"><i class="fa-regular fa-clock"></i> Yesterday</div>
                <h3>Plastic Ban Strictness</h3>
                <p>New regulations enforce stricter penalties for single-use plastics in metropolitan areas.</p>
            </div>
            <!-- News 3 -->
            <div class="card glass-box reveal-on-scroll news-card">
                <div class="news-image" style="background-image: url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60');">
                    <span class="news-tag">TECH</span>
                </div>
                <div class="news-date"><i class="fa-regular fa-clock"></i> 2 Days Ago</div>
                <h3>AI for Conservation</h3>
                <p>Scientists are using advanced AI to track deforestation and wildlife patterns in real-time.</p>
            </div>
        </div>
        
        <!-- NEW BUTTON -->
        <div class="section-footer reveal-on-scroll">
            <button class="outline-btn">Load More Stories</button>
        </div>
    </section>

    <!-- CALCULATOR -->
    <section id="calculator" class="section">
        <div class="calc-wrapper reveal-on-scroll">
            <h2 class="section-title" style="font-size: 2rem; margin-bottom: 0;">WASTE <span>CALCULATOR</span></h2>
            <p style="color: var(--text-muted)">Enter bottles used per week:</p>
            
            <input type="number" id="bottles" class="calc-input" placeholder="0">
            
            <div>
                <button class="neon-btn" onclick="calculateImpact()">COMPUTE DATA</button>
            </div>
            
            <div id="result" class="result-box"></div>
            
            <!-- NEW BUTTON -->
            <div style="margin-top: 20px;">
                <button class="outline-btn" style="font-size: 0.8rem; padding: 10px 25px;">Share Results</button>
            </div>
        </div>
    </section>

    <!-- FOOTER -->
    <footer>
        <div class="footer-content reveal-on-scroll">
            <!-- Col 1: Brand -->
            <div class="footer-col">
                <div class="logo" style="position:relative; left:0; transform:none; margin-bottom: 20px;">
                    <i class="fa-solid fa-leaf" style="color: var(--accent-green);"></i>
                    <span>GREEN <span style="color:var(--accent-green)">CANVAS</span></span>
                </div>
                <p>A digital initiative by the ISTE Students' Chapter to raise awareness about pollution control through technology and design innovation.</p>
                <div class="social-icons">
                    <a href="#" class="social-icon"><i class="fa-brands fa-instagram"></i></a>
                    <a href="#" class="social-icon"><i class="fa-brands fa-twitter"></i></a>
                    <a href="#" class="social-icon"><i class="fa-brands fa-linkedin-in"></i></a>
                    <a href="#" class="social-icon"><i class="fa-brands fa-github"></i></a>
                </div>
            </div>

            <!-- Col 2: Quick Links -->
            <div class="footer-col">
                <h3>Quick Links</h3>
                <ul class="footer-links">
                    <li><a href="#about">Mission & Vision</a></li>
                    <li><a href="#initiatives">Government Policies</a></li>
                    <li><a href="#news">Global Eco News</a></li>
                    <li><a href="#calculator">Impact Calculator</a></li>
                    <li><a href="#testimonials">Voices of Change</a></li>
                </ul>
            </div>

            <!-- Col 3: Resources -->
            <div class="footer-col">
                <h3>Resources</h3>
                <ul class="footer-links">
                    <li><a href="#">ISTE Membership</a></li>
                    <li><a href="#">Event Guidelines</a></li>
                    <li><a href="#">Report Pollution</a></li>
                    <li><a href="#">Volunteer Network</a></li>
                    <li><a href="#">Donate for Trees</a></li>
                </ul>
            </div>

            <!-- Col 4: Contact -->
            <div class="footer-col">
                <h3>Contact Us</h3>
                <ul class="footer-links">
                    <li><i class="fa-solid fa-phone" style="color:var(--accent-green); width:20px;"></i> +91 98719 52590</li>
                    <li><i class="fa-solid fa-envelope" style="color:var(--accent-green); width:20px;"></i> iste.chapter@college.edu</li>
                    <li><i class="fa-solid fa-location-dot" style="color:var(--accent-green); width:20px;"></i> Tech Campus, Block B</li>
                </ul>
                <button class="outline-btn" style="margin-top: 15px; font-size: 0.8rem;">Join WhatsApp Group</button>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; 2025 Green Canvas Initiative. Designed by Team Earth Defenders for ISTE.</p>
        </div>
    </footer>

    <!-- JS -->
    <script>
        /* --- HIGH FIDELITY REALISTIC EARTH --- */
        function initThreeJS() {
            const container = document.getElementById('canvas-container');
            
            // Scene & Camera
            const scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x000000, 0.003); // Black fog for depth
            
            const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 25;

            // Renderer
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.outputEncoding = THREE.sRGBEncoding;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.0;
            container.appendChild(renderer.domElement);

            // --- LIGHTING ---
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.2); 
            scene.add(ambientLight);

            const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
            sunLight.position.set(50, 20, 30);
            scene.add(sunLight);
            
            // Green Rim Light
            const rimLight = new THREE.SpotLight(0x2ecc71, 10, 50, Math.PI/4, 0.5, 1);
            rimLight.position.set(-10, 10, -10);
            rimLight.lookAt(0, 0, 0);
            scene.add(rimLight);

            // --- TEXTURES ---
            const textureLoader = new THREE.TextureLoader();
            const earthMap = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
            const earthBump = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-topology.png');
            const cloudMap = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png');

            // --- MAIN GROUP ---
            const earthSystem = new THREE.Group();
            scene.add(earthSystem);

            // 1. EARTH SPHERE
            const earthGeo = new THREE.SphereGeometry(10, 64, 64);
            const earthMat = new THREE.MeshPhongMaterial({
                map: earthMap,
                bumpMap: earthBump,
                bumpScale: 0.15,
                specular: new THREE.Color(0x333333),
                shininess: 5
            });
            const earth = new THREE.Mesh(earthGeo, earthMat);
            earthSystem.add(earth);

            // 2. CLOUD SPHERE
            const cloudGeo = new THREE.SphereGeometry(10.2, 64, 64);
            const cloudMat = new THREE.MeshPhongMaterial({
                map: cloudMap,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            const clouds = new THREE.Mesh(cloudGeo, cloudMat);
            earthSystem.add(clouds);

            // 3. ATMOSPHERE GLOW
            const vertexShader = `
                varying vec3 vNormal;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `;
            const fragmentShader = `
                varying vec3 vNormal;
                void main() {
                    float intensity = pow(0.7 - dot(vNormal, vec3(0, 0, 1.0)), 3.0);
                    gl_FragColor = vec4(0.18, 0.8, 0.44, 0.6) * intensity;
                }
            `;
            const atmosMat = new THREE.ShaderMaterial({
                vertexShader: vertexShader,
                fragmentShader: fragmentShader,
                blending: THREE.AdditiveBlending,
                side: THREE.BackSide,
                transparent: true
            });
            const atmos = new THREE.Mesh(new THREE.SphereGeometry(12, 64, 64), atmosMat);
            earthSystem.add(atmos);

            // 4. ORBITING SATELLITES
            const satGroup = new THREE.Group();
            earthSystem.add(satGroup);
            
            function createSatellite(color, distance, speed, size) {
                const satGeo = new THREE.SphereGeometry(size, 16, 16);
                const satMat = new THREE.MeshBasicMaterial({ color: color });
                const sat = new THREE.Mesh(satGeo, satMat);
                
                const pivot = new THREE.Group();
                pivot.userData = { speed: speed };
                sat.position.set(distance, 0, 0);
                pivot.add(sat);
                pivot.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
                return pivot;
            }

            const sat1 = createSatellite(0x2ecc71, 14, 0.02, 0.3);
            const sat2 = createSatellite(0xffffff, 16, 0.015, 0.2);
            satGroup.add(sat1);
            satGroup.add(sat2);

            // 5. BACKGROUND STARS
            const starGeo = new THREE.BufferGeometry();
            const starCount = 2000;
            const posArray = new Float32Array(starCount * 3);
            for(let i=0; i<starCount*3; i++) {
                posArray[i] = (Math.random() - 0.5) * 150;
            }
            starGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const starMat = new THREE.PointsMaterial({
                color: 0xffffff,
                size: 0.15,
                transparent: true,
                opacity: 0.8
            });
            const stars = new THREE.Points(starGeo, starMat);
            scene.add(stars);

            // --- ANIMATION LOOP ---
            let time = 0;
            
            const animate = function () {
                requestAnimationFrame(animate);
                time += 0.005;

                earth.rotation.y += 0.001;
                clouds.rotation.y += 0.0015;
                sat1.rotation.y += sat1.userData.speed;
                sat2.rotation.y += sat2.userData.speed;

                // Gentle Floating
                earthSystem.position.y = Math.sin(time) * 0.5;

                // Stars twinkle effect (rotate)
                stars.rotation.y -= 0.0002;

                renderer.render(scene, camera);
            };

            animate();

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }

        window.addEventListener('load', initThreeJS);

        /* --- SCROLL REVEAL ANIMATION --- */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

        /* --- AQI ANIMATION --- */
        function initAQIMeter() {
            const needle = document.getElementById('aqi-needle');
            const scoreText = document.getElementById('aqi-text');
            const statusText = document.getElementById('aqi-status');
            
            // Simulate reading data
            setTimeout(() => {
                const aqiValue = 156; // Mock value
                
                // Animate numbers
                animateValue("aqi-text", 0, aqiValue, 1500);
                
                // Rotate needle (Mapping 0-300 to -90deg to 90deg)
                // 0 = -90deg (left), 150 = 0deg (middle), 300 = 90deg (right)
                const degrees = (aqiValue / 300) * 180 - 90;
                // Clamp max rotation
                const finalRot = Math.min(Math.max(degrees, -90), 90);
                
                needle.style.transform = `rotate(${finalRot}deg)`;
                
                // Update Status Text after animation
                setTimeout(() => {
                    statusText.innerText = "UNHEALTHY";
                    statusText.style.color = "#e74c3c"; // Red
                }, 1500);
                
            }, 1000); // Start after 1s
        }
        
        window.addEventListener('load', initAQIMeter);

        /* --- NUMBER COUNTER ANIMATION --- */
        function animateValue(id, start, end, duration) {
            const obj = document.getElementById(id);
            if (!obj) return;
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        /* --- CALCULATOR LOGIC --- */
        function calculateImpact() {
            const bottles = document.getElementById('bottles').value;
            const resultDiv = document.getElementById('result');

            if (bottles === "" || bottles < 0) {
                alert("INPUT ERROR: Please enter a valid number.");
                return;
            }

            const yearly = bottles * 52;
            const years = yearly * 450; 
            
            resultDiv.style.display = "block";
            resultDiv.innerHTML = `
                <div style="text-align: center;">
                    <p style="color:var(--text-muted); font-size:0.9rem;">ANNUAL WASTE</p>
                    <h2 class="neon-text" style="font-size: 3rem;" id="count1">0</h2>
                    <p style="color: var(--text-main)">BOTTLES</p>
                    <hr style="margin: 20px 0; border: 0; border-top: 1px solid rgba(46, 204, 113, 0.2);">
                    <p style="color:var(--text-muted); font-size:0.9rem;">DECOMPOSITION TIME</p>
                    <h2 class="neon-text" style="font-size: 3rem;" id="count2">0</h2>
                    <p style="color: var(--text-main)">YEARS</p>
                </div>
            `;
            
            // Trigger number animation
            animateValue("count1", 0, yearly, 2000);
            animateValue("count2", 0, years, 2000);
        }
    </script>
</body>
</html>