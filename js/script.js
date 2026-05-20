/* ============================================
   Backyard Chicken Guide - Shared JavaScript
   ============================================ */

// Mobile menu toggle
function toggleMenu() {
    document.querySelector('.main-nav').classList.toggle('open');
}

// Back to top button
(function() {
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
    }
})();

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   Google AdSense Configuration
   ============================================
   To enable real ads on your site:
   1. Sign up for Google AdSense: https://adsense.google.com
   2. Get your publisher ID (format: ca-pub-1234567890123456)
   3. Set ADSENSE_CONFIG.publisherId below
   4. (Optional) Create ad units in AdSense dashboard and
      add their IDs to adSlots for manual placement.
      Or just use Auto Ads — Google will place ads automatically.

   ⚙️ Auto Ads Configuration:
   Most Auto Ads settings (ad formats, density, blocked URLs)
   are controlled in the AdSense dashboard:
   https://adsense.google.com → Settings → Auto ads

   📍 Exclusion Zones (code-level):
   Elements with class "adsbygoogle-no-auto-ads" will be
   excluded from Auto Ad placements. See initAutoAdsZones().
   ============================================ */
const ADSENSE_CONFIG = {
    // Your AdSense publisher ID — set this to enable real ads
    publisherId: 'ca-pub-1251917968175893',

    // Manual ad slot IDs (create these in your AdSense dashboard)
    // Leave empty to use Auto Ads only
    adSlots: {
        banner:  'ca-app-pub-1251917968175893/5536536356',  // Ad unit ID for banner placement
        inline:  'ca-app-pub-1251917968175893/2718801322',  // Ad unit ID for in-content placement
        sidebar: 'ca-app-pub-1251917968175893/1626422956'   // Ad unit ID for sidebar placement
    }
};

/* ============================================
   Fallback Ad Placeholder Config
   (Shown when AdSense is not yet configured)
   ============================================ */
const AD_CONFIG = {
    banner: {
        label: 'Advertisement',
        text: '📢 Ad Space Available · Reach 50K+ Readers'
    },
    inline: {
        label: 'Advertisement',
        text: '📢 Ad Space Available · Premium Placement'
    },
    sidebar: {
        label: 'Advertisement',
        text: '📢 Ad Space Available'
    }
};

/**
 * Dynamically load the Google AdSense script.
 * Only loads once and only if publisherId is configured.
 * Also applies Auto Ads exclusion zones.
 */
function loadAdSenseScript() {
    if (window.__adsenseLoaded) return;
    if (!ADSENSE_CONFIG.publisherId) return;

    window.__adsenseLoaded = true;
    window.adsbygoogle = window.adsbygoogle || [];

    // Add Auto Ads exclusion zones before script loads
    initAutoAdsZones();

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' +
        ADSENSE_CONFIG.publisherId;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
}

/**
 * Apply adsbygoogle-no-auto-ads class to key UI elements
 * to prevent Auto Ads from appearing in awkward places.
 *
 * This tells Google's Auto Ads crawler to avoid placing
 * anchor, overlay, in-page, or vignette ads near these elements.
 */
function initAutoAdsZones() {
    // Protection classes to add to structural elements
    var excludeSelectors = [
        '.site-header',
        '.site-footer',
        '.footer-bottom',
        '.breadcrumb',
        '.main-nav',
        '.back-to-top',
        '.cookie-consent-banner',
        '.search-dropdown',
        '.related-articles',
        '.sidebar-section',
        '.hero',
        '.logo'
    ];

    for (var i = 0; i < excludeSelectors.length; i++) {
        var elements = document.querySelectorAll(excludeSelectors[i]);
        for (var j = 0; j < elements.length; j++) {
            // Don't add to ad slots themselves — we want ads there!
            if (!elements[j].classList.contains('ad-slot')) {
                elements[j].classList.add('adsbygoogle-no-auto-ads');
            }
        }
    }
}

/**
 * Initialize ad slots across the site.
 * - If AdSense is configured with slot IDs → renders real Google Ads
 * - If only publisherId is set (no slot IDs) → shows placeholder
 * - If nothing is set → shows placeholder
 */
function initAds() {
    // Load AdSense script if publisher ID is configured
    if (ADSENSE_CONFIG.publisherId) {
        loadAdSenseScript();
    }

    var hasAdSense = ADSENSE_CONFIG.publisherId && (
        ADSENSE_CONFIG.adSlots.banner ||
        ADSENSE_CONFIG.adSlots.inline ||
        ADSENSE_CONFIG.adSlots.sidebar
    );

    document.querySelectorAll('.ad-slot').forEach(function(slot) {
        var type = 'sidebar';
        if (slot.classList.contains('ad-slot-banner')) type = 'banner';
        else if (slot.classList.contains('ad-slot-inline')) type = 'inline';

        if (hasAdSense && ADSENSE_CONFIG.adSlots[type]) {
            // --- Render real Google AdSense ad unit ---
            slot.innerHTML = '';
            // Remove placeholder styling for real ads
            slot.classList.add('adsbygoogle-ready');
            slot.style.border = 'none';
            slot.style.background = 'transparent';
            slot.style.padding = '0';
            slot.style.minHeight = '0';

            var ins = document.createElement('ins');
            ins.className = 'adsbygoogle';
            ins.style.display = 'block';
            ins.setAttribute('data-ad-client', ADSENSE_CONFIG.publisherId);
            ins.setAttribute('data-ad-slot', ADSENSE_CONFIG.adSlots[type]);
            ins.setAttribute('data-ad-format', 'auto');
            ins.setAttribute('data-full-width-responsive', 'true');
            slot.appendChild(ins);

            // Push to AdSense queue
            try {
                (adsbygoogle = window.adsbygoogle || []).push({});
            } catch (e) {
                // Silently fail — AdSense may not be fully loaded yet
            }
        } else {
            // --- Show placeholder text ---
            var config = AD_CONFIG[type];
            if (config) {
                slot.innerHTML = '';
                var label = document.createElement('span');
                label.className = 'ad-label';
                label.textContent = config.label;
                var text = document.createElement('span');
                text.textContent = config.text;
                slot.appendChild(label);
                slot.appendChild(text);
            }
        }
    });
}

// Auto-initialize ads on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAds);
} else {
    initAds();
}


/* ============================================
   Cookie Consent Banner (GDPR Compliant)
   ============================================ */

var COOKIE_CONSENT_KEY = 'bcg_cookie_consent';

/**
 * Show the cookie consent banner.
 * If banner doesn't exist (e.g., consent was already stored), clear consent and reinitialize.
 */
function showCookieBanner() {
    var banner = document.getElementById('cookie-consent-banner');
    if (banner) {
        banner.classList.add('visible');
    } else {
        // Clear stored consent so the banner appears fresh
        localStorage.removeItem(COOKIE_CONSENT_KEY);
        initCookieConsent();
    }
}

/**
 * Hide the cookie consent banner.
 */
function hideCookieBanner() {
    var banner = document.getElementById('cookie-consent-banner');
    if (banner) {
        banner.classList.remove('visible');
    }
}

/**
 * Get stored consent preferences.
 */
function getCookieConsent() {
    try {
        var stored = localStorage.getItem(COOKIE_CONSENT_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch (e) {
        return null;
    }
}

/**
 * Save consent preferences and apply them.
 */
function setCookieConsent(preferences) {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(preferences));
    applyConsent(preferences);
    hideCookieBanner();
}

/**
 * Apply consent preferences to tracking and advertising.
 */
function applyConsent(preferences) {
    if (!preferences) return;

    // Store consent on the window for AdSense / Google tags to read
    window.__cookieConsent = preferences;

    // If user rejected analytics, disable Google Analytics tracking
    // Note: Uncomment and replace GA_MEASUREMENT_ID when Google Analytics is configured
    if (preferences.analytics === false) {
        // window['ga-disable-GA_MEASUREMENT_ID'] = true;
    }

    // If user rejected ads, AdSense should only show non-personalized ads
    if (preferences.ads === false) {
        // Tell AdSense to use non-personalized ads
        // https://support.google.com/adsense/answer/9007542
        window.google_sensitive_treatment = true;
        (adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 1;
    }
}

/**
 * Accept all cookies.
 */
function acceptAllCookies() {
    setCookieConsent({
        necessary: true,
        analytics: true,
        ads: true,
        functional: true,
        timestamp: new Date().toISOString()
    });
}

/**
 * Reject all non-necessary cookies.
 */
function rejectAllCookies() {
    setCookieConsent({
        necessary: true,
        analytics: false,
        ads: false,
        functional: false,
        timestamp: new Date().toISOString()
    });
}

/**
 * Save custom preferences from the detailed consent form.
 */
function saveCookiePreferences() {
    var prefs = {
        necessary: true, // Always required
        analytics: document.getElementById('consent-analytics') ? document.getElementById('consent-analytics').checked : false,
        ads: document.getElementById('consent-ads') ? document.getElementById('consent-ads').checked : false,
        functional: document.getElementById('consent-functional') ? document.getElementById('consent-functional').checked : false,
        timestamp: new Date().toISOString()
    };
    setCookieConsent(prefs);
}

/**
 * Initialize the cookie consent banner.
 */
function initCookieConsent() {
    // Check if we already have consent
    var existingConsent = getCookieConsent();
    if (existingConsent) {
        applyConsent(existingConsent);
        return;
    }

    // Inject the banner HTML if it doesn't exist
    if (document.getElementById('cookie-consent-banner')) return;

    var banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-consent-banner adsbygoogle-no-auto-ads';
    banner.innerHTML =
        '<div class="cookie-consent-inner">' +
            '<div class="cookie-consent-content">' +
                '<div class="cookie-consent-icon">🍪</div>' +
                '<div class="cookie-consent-text">' +
                    '<strong>We value your privacy</strong>' +
                    '<p>We use cookies to enhance your browsing experience, serve personalized ads, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies. <a href="privacy-policy.html" target="_blank">Learn more</a></p>' +
                '</div>' +
            '</div>' +
            '<div class="cookie-consent-actions">' +
                '<button class="btn btn-text" onclick="showConsentPreferences()" aria-label="Customize">Customize</button>' +
                '<button class="btn btn-secondary" onclick="rejectAllCookies()" aria-label="Reject all">Reject All</button>' +
                '<button class="btn btn-primary" onclick="acceptAllCookies()" aria-label="Accept all">Accept All</button>' +
            '</div>' +
            '<div class="cookie-consent-preferences" id="consent-preferences" style="display:none;">' +
                '<h4>Cookie Preferences</h4>' +
                '<label class="consent-toggle"><input type="checkbox" id="consent-necessary" checked disabled>' +
                    '<span><strong>Necessary</strong><br><small>Required for basic site functionality</small></span></label>' +
                '<label class="consent-toggle"><input type="checkbox" id="consent-analytics" checked>' +
                    '<span><strong>Analytics</strong><br><small>Help us improve with anonymous usage data</small></span></label>' +
                '<label class="consent-toggle"><input type="checkbox" id="consent-ads" checked>' +
                    '<span><strong>Advertising</strong><br><small>Enable personalized ads via Google AdSense</small></span></label>' +
                '<label class="consent-toggle"><input type="checkbox" id="consent-functional" checked>' +
                    '<span><strong>Functional</strong><br><small>Remember your preferences and settings</small></span></label>' +
                '<button class="btn btn-primary" onclick="saveCookiePreferences()" style="margin-top:0.8rem;">Save Preferences</button>' +
            '</div>' +
        '</div>';

    document.body.appendChild(banner);

    // Show banner with a slight delay for animation
    setTimeout(function() {
        banner.classList.add('visible');
    }, 300);
}

/**
 * Toggle the detailed cookie preferences panel.
 */
function showConsentPreferences() {
    var panel = document.getElementById('consent-preferences');
    if (panel) {
        var isVisible = panel.style.display !== 'none';
        panel.style.display = isVisible ? 'none' : 'block';
    }
}

// Initialize cookie consent on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCookieConsent);
} else {
    initCookieConsent();
}


/* ============================================
   Site-wide Search
   ============================================ */

var searchIndex = [];
var searchVisible = false;
var searchResults = [];
var selectedIndex = -1;
var pendingQuery = '';

function initSearch() {
    // Support both header patterns:
    //   Pattern A (older): <header class="site-header"><div class="wrapper">
    //   Pattern B (newer): <header><div class="container header-inner">
    var headerWrapper = document.querySelector('.site-header .wrapper') || document.querySelector('.header-inner');
    if (!headerWrapper) return;

    // Check if already injected
    if (headerWrapper.querySelector('.header-search')) return;

    var searchHTML = document.createElement('div');
    searchHTML.className = 'header-search';
    searchHTML.innerHTML = '<div class="search-inner">' +
        '<input type="text" class="search-input" placeholder="Search 63 articles..." aria-label="Search articles" autocomplete="off">' +
        '<span class="search-icon">🔍</span>' +
        '<button class="search-clear" aria-label="Clear search">✕</button>' +
        '</div>' +
        '<div class="search-dropdown"></div>';

    // Insert after the nav
    var nav = headerWrapper.querySelector('.main-nav');
    if (nav) {
        nav.parentNode.insertBefore(searchHTML, nav.nextSibling);
    } else {
        headerWrapper.appendChild(searchHTML);
    }

    var input = searchHTML.querySelector('.search-input');
    var dropdown = searchHTML.querySelector('.search-dropdown');
    var clearBtn = searchHTML.querySelector('.search-clear');

    // Load search index via XHR
    // Path detection: articles are in subdirectory → use ../js/
    var isArticle = window.location.pathname.indexOf('/articles/') !== -1;
    var prefix = isArticle ? '../' : '';
    var xhr = new XMLHttpRequest();
    xhr.open('GET', prefix + 'js/search-index.json', true);
    xhr.onload = function() {                    if (xhr.status === 200) {
            try {
                searchIndex = JSON.parse(xhr.responseText);
                // Re-run pending search if user typed before index loaded
                if (pendingQuery && dropdown) {
                    performSearch(pendingQuery, dropdown);
                }
                // Initialize related articles once index is loaded
                initRelatedArticles();
            } catch(e) {}
        }
    };
    xhr.send();

    input.addEventListener('input', function() {
        var query = input.value.trim().toLowerCase();
        pendingQuery = query;
        if (query.length < 1) {
            dropdown.classList.remove('active');
            searchVisible = false;
            return;
        }
        if (searchIndex.length === 0) return; // Wait for index to load
        performSearch(query, dropdown);
    });

    input.addEventListener('focus', function() {
        if (input.value.trim().length >= 1 && searchIndex.length > 0) {
            performSearch(input.value.trim().toLowerCase(), dropdown);
        }
    });

    input.addEventListener('keydown', function(e) {
        var items = dropdown.querySelectorAll('.search-result-item');
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
            updateSelection(items, dropdown);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSelection(items, dropdown);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && selectedIndex < searchResults.length) {
                navigateToResult(searchResults[selectedIndex]);
            } else if (items.length > 0) {
                navigateToResult(searchResults[0]);
            }
        } else if (e.key === 'Escape') {
            dropdown.classList.remove('active');
            input.blur();
            searchVisible = false;
        }
    });

    clearBtn.addEventListener('click', function() {
        input.value = '';
        dropdown.classList.remove('active');
        searchVisible = false;
        input.focus();
        selectedIndex = -1;
    });

    // Close on click outside
    document.addEventListener('click', function(e) {
        if (!searchHTML.contains(e.target)) {
            dropdown.classList.remove('active');
            searchVisible = false;
        }
    });
}

function performSearch(query, dropdown) {
    var results = [];
    var terms = query.split(/\s+/).filter(function(t) { return t.length > 0; });

    for (var i = 0; i < searchIndex.length; i++) {
        var item = searchIndex[i];
        var searchText = (item.title + ' ' + item.description + ' ' + item.category + ' ' + (item.keywords || []).join(' ')).toLowerCase();

        var matchCount = 0;
        for (var t = 0; t < terms.length; t++) {
            if (searchText.indexOf(terms[t]) !== -1) {
                matchCount++;
            }
        }

        if (matchCount === terms.length) {
            // Calculate relevance score
            var score = 0;
            var titleLower = item.title.toLowerCase();
            for (var tt = 0; tt < terms.length; tt++) {
                if (titleLower.indexOf(terms[tt]) !== -1) score += 5;
                if ((item.keywords || []).join(' ').toLowerCase().indexOf(terms[tt]) !== -1) score += 3;
                if (item.description.toLowerCase().indexOf(terms[tt]) !== -1) score += 1;
            }
            results.push({ item: item, score: score });
        }
    }

    // Sort by relevance
    results.sort(function(a, b) { return b.score - a.score; });

    searchResults = results.map(function(r) { return r.item; });
    selectedIndex = -1;
    renderResults(searchResults.slice(0, 12), dropdown);
}

function renderResults(results, dropdown) {
    dropdown.innerHTML = '';

    if (results.length === 0) {
        dropdown.innerHTML = '<div class="search-empty">No articles found. Try different keywords.</div>';
        dropdown.classList.add('active');
        searchVisible = true;
        return;
    }

    var categoryColors = {
        'Guide': '#7B8D6E',
        'Breeds': '#9B2C2C',
        'Coop': '#8B6914',
        'Feeding': '#4A7B5C',
        'Health': '#B8542A',
        'Eggs': '#8B6B4A',
        'Urban': '#5A7B8B',
        'Poultry': '#6B5A8B',
        'Home': '#6B5A4A'
    };

    var html = '';
    for (var i = 0; i < results.length; i++) {
        var r = results[i];
        var catColor = categoryColors[r.category] || '#6B5A4A';
        var desc = r.description.length > 120 ? r.description.substring(0, 120) + '...' : r.description;
        html += '<a href="' + r.url + '" class="search-result-item" data-index="' + i + '">' +
            '<div class="result-title">' + r.title + '</div>' +
            '<div class="result-meta"><span class="result-category" style="background:' + catColor + '">' + r.category + '</span></div>' +
            '<div class="result-desc">' + escHtml(desc) + '</div>' +
            '</a>';
    }

    dropdown.innerHTML = html;
    dropdown.classList.add('active');
    searchVisible = true;
}

function updateSelection(items, dropdown) {
    for (var i = 0; i < items.length; i++) {
        items[i].classList.remove('selected');
    }
    if (selectedIndex >= 0 && selectedIndex < items.length) {
        items[selectedIndex].classList.add('selected');
        items[selectedIndex].scrollIntoView({ block: 'nearest' });
    }
}

function navigateToResult(item) {
    window.location.href = item.url;
}

function escHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/* ============================================
   Related Articles
   ============================================ */

function getRelatedArticles() {
    if (searchIndex.length === 0) return [];

    var currentPath = window.location.pathname.replace(/\/$/, '') || '';

    // Normalize: /index.html -> empty, / -> empty
    if (currentPath === '/index' || currentPath === '/index.html' || currentPath.length === 0) {
        currentPath = '';
    }

    // Find current article in search index
    var currentEntry = null;
    for (var i = 0; i < searchIndex.length; i++) {
        var entry = searchIndex[i];
        if (entry.url === currentPath) {
            currentEntry = entry;
            break;
        }
    }
    // Try matching by removing .html extension
    if (!currentEntry) {
        var noExt = currentPath.replace(/\.html$/, '');
        for (var ii = 0; ii < searchIndex.length; ii++) {
            var ee = searchIndex[ii];
            if (ee.url.replace(/\.html$/, '') === noExt) {
                currentEntry = ee;
                break;
            }
        }
    }
    // Try matching by filename only
    if (!currentEntry) {
        var filename = currentPath.split('/').pop();
        for (var iii = 0; iii < searchIndex.length; iii++) {
            var eee = searchIndex[iii];
            if (eee.url.indexOf(filename) !== -1) {
                currentEntry = eee;
                break;
            }
        }
    }

    if (!currentEntry) return [];

    var currentCategory = currentEntry.category || '';
    var currentKeywords = currentEntry.keywords || [];

    // Score all other entries
    var scored = [];
    for (var j = 0; j < searchIndex.length; j++) {
        var candidate = searchIndex[j];
        if (candidate.url === currentEntry.url) continue; // Skip self
        if (candidate.url === '/' || candidate.url === '') continue; // Skip home

        var score = 0;

        // Same category = strong match
        if (candidate.category === currentCategory && currentCategory) {
            score += 10;
        }

        // Keyword overlap
        var candidateKeywords = candidate.keywords || [];
        for (var k = 0; k < currentKeywords.length; k++) {
            for (var l = 0; l < candidateKeywords.length; l++) {
                if (currentKeywords[k].toLowerCase() === candidateKeywords[l].toLowerCase()) {
                    score += 3;
                }
            }
        }

        // Title keyword match
        var titleLower = candidate.title.toLowerCase();
        for (var m = 0; m < currentKeywords.length; m++) {
            if (titleLower.indexOf(currentKeywords[m].toLowerCase()) !== -1) {
                score += 1;
            }
        }

        // Prefer articles over main category pages for deeper engagement
        if (candidate.url.indexOf('/articles/') !== -1) {
            score += 2;
        }

        if (score > 0) {
            scored.push({ item: candidate, score: score });
        }
    }

    // Sort by score descending, then alphabetically for ties
    scored.sort(function(a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.item.title.localeCompare(b.item.title);
    });

    return scored.slice(0, 4).map(function(s) { return s.item; });
}

function initRelatedArticles() {
    // Only run on content pages (articles and main category pages)
    var path = window.location.pathname;
    var isContentPage = path.indexOf('/articles/') !== -1 ||
        path.match(/^\/(guide|breeds|coop|feeding|health|eggs)\.html$/) !== null;
    if (!isContentPage) return;

    if (searchIndex.length === 0) return;

    var related = getRelatedArticles();
    if (related.length === 0) return;

    // Inject at end of main-content
    var mainContent = document.querySelector('.main-content');
    if (!mainContent) return;

    // Prevent double injection
    if (mainContent.querySelector('.related-articles')) return;

    var section = document.createElement('section');
    section.className = 'related-articles';

    var heading = document.createElement('h2');
    heading.textContent = '📖 Related Articles';
    section.appendChild(heading);

    var grid = document.createElement('div');
    grid.className = 'related-grid';

    var catEmojis = {
        'Guide': '📖', 'Breeds': '🐓', 'Coop': '🏠',
        'Feeding': '🌿', 'Health': '💊', 'Eggs': '🥚',
        'Urban': '🏙️', 'Poultry': '🦆', 'Home': '🏠'
    };

    for (var i = 0; i < related.length; i++) {
        var r = related[i];
        var card = document.createElement('a');
        card.href = r.url;
        card.className = 'related-card';

        var emoji = catEmojis[r.category] || '📄';
        var desc = r.description || '';
        desc = desc.length > 100 ? desc.substring(0, 100) + '...' : desc;

        card.innerHTML = '<div class="related-card-icon">' + emoji + '</div>' +
            '<div class="related-card-content">' +
            '<div class="related-card-category">' + escHtml(r.category) + '</div>' +
            '<div class="related-card-title">' + escHtml(r.title) + '</div>' +
            '<div class="related-card-desc">' + escHtml(desc) + '</div>' +
            '</div>';

        grid.appendChild(card);
    }

    section.appendChild(grid);
    mainContent.appendChild(section);
}

// Initialize search on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
} else {
    initSearch();
}
