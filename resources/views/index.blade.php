<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Space Blog</title>
<link rel="stylesheet" href="{{ asset('style.css') }}">
</head>
<body>
    <canvas id="spaceBackground"></canvas>
    
    <header>
        <nav>
            <div class="logo">Jultrix</div>
            <ul>
                <li><a href="#home" data-lang="en">Home</a></li>
                <li><a href="#articles" data-lang="en">Articles</a></li>
                <li><a href="#about" data-lang="en">About</a></li>
                <li><a href="#contact" data-lang="en">Contact</a></li>
            </ul>
            <div class="language-switcher">
                <button class="lang-btn active" data-lang="en">EN</button>
                <button class="lang-btn" data-lang="id">ID</button>
            </div>
        </nav>
    </header>

    <main>
        <section class="hero">
            <div class="hero-content">
                <h1>Welcome to Jultrix</h1>
                <p>Exploring the infinite wonders of the cosmos</p>
                <div class="planet-orbit">
                    <div class="planet"></div>
                </div>
            </div>
        </section>

        <section class="featured-posts">
            <div class="section-title">
                <h2>Featured Articles</h2>
                <div class="cosmic-line"></div>
            </div>
            <div class="posts-grid">
                <article class="post-card">
                    <div class="post-image">
                        <div class="post-overlay"></div>
                    </div>
                    <div class="post-content">
                        <div class="post-category">Black Holes</div>
                        <h3>The Mystery of Event Horizons</h3>
                        <p>Journey to the edge of space-time where light itself cannot escape...</p>
                        <div class="post-meta">
                            <span class="reading-time">5 min read</span>
                            <a href="#" class="read-more">Explore More <span class="star">★</span></a>
                        </div>
                    </div>
                </article>
                <article class="post-card">
                    <div class="post-image">
                        <div class="post-overlay"></div>
                    </div>
                    <div class="post-content">
                        <div class="post-category">Mars Exploration</div>
                        <h3>Colonizing the Red Planet</h3>
                        <p>The latest breakthroughs in making Mars our second home...</p>
                        <div class="post-meta">
                            <span class="reading-time">7 min read</span>
                            <a href="#" class="read-more">Explore More <span class="star">★</span></a>
                        </div>
                    </div>
                </article>
                <article class="post-card">
                    <div class="post-image">
                        <div class="post-overlay"></div>
                    </div>
                    <div class="post-content">
                        <div class="post-category">Deep Space</div>
                        <h3>Cosmic Nebulae Gallery</h3>
                        <p>A visual journey through the most stunning nebulae formations...</p>
                        <div class="post-meta">
                            <span class="reading-time">6 min read</span>
                            <a href="#" class="read-more">Explore More <span class="star">★</span></a>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2025 Space Blog. All rights reserved.</p>
    </footer>

   <script src="{{ asset('translations.js') }}"></script>
<script src="{{ asset('script.js') }}"></script>
</body>
</html>