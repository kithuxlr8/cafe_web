// ============================================
// BREW BLISS CAFE - INTERACTIVE JAVASCRIPT
// ============================================

// Set default language
let currentLanguage = localStorage.getItem('brewBlissLanguage') || 'en';

// ============================================
// LANGUAGE DATA - ALL UI STRINGS & MENU ITEMS
// ============================================

const languageData = {
    en: {
        // Navigation & Header
        about: 'About',
        menu: 'Menu',
        contact: 'Contact',
        
        // Hero Section
        heroTitle: 'Welcome to Brew Bliss Cafe',
        heroSubtitle: 'Experience Premium Coffee in the Heart of Batticaloa',
        heroBtn: 'Explore Our Menu',
        
        // About Section
        aboutTitle: 'About Us',
        aboutDesc1: 'Welcome to Brew Bliss Cafe, your favorite destination for premium coffee and pastries in Batticaloa.',
        aboutDesc2: 'We pride ourselves on serving freshly brewed, ethically sourced coffee that brings joy to every cup.',
        locationLabel: 'Location',
        locationValue: 'Batticaloa, Sri Lanka',
        hoursLabel: 'Hours',
        hoursValue: 'Mon-Sun: 7:00 AM - 7:00 PM',
        phoneLabel: 'Phone',
        phoneValue: '+94 (0) 67 222 2222',
        
        // Menu Section
        menuTitle: 'Our Menu',
        menuSubtitle: 'Handcrafted beverages made with love and premium beans',
        addToCart: 'Add to Cart',
        
        // Contact Section
        contactTitle: 'Get In Touch',
        contactSubtitle: 'Send us a message and we\'ll respond as soon as possible',
        nameLabel: 'Your Name',
        emailLabel: 'Email Address',
        messageLabel: 'Message',
        submitBtn: 'Send Message',
        
        // Modals
        modalTitle: 'Thank You!',
        modalMessage: 'Your message has been received. We\'ll get back to you soon!',
        orderThanks: 'Thank you for your order! We\'ll prepare your ',
        orderThanksEnd: ' soon.',
        errorTitle: 'Validation Error',
        errorMessage: 'Please fill in all fields correctly.',
        
        // Footer
        footerAbout: 'Premium coffee experience in Batticaloa',
        followLabel: 'Follow Us',
        contactLabel: 'Contact',
        footerPhone: '+94 (0) 67 222 2222',
        footerLocation: 'Batticaloa, Sri Lanka',
        footerCopyright: '© 2026 Brew Bliss Cafe. All rights reserved.',
        
        // Menu Items Data
        menuItems: [
            {
                name: 'Espresso',
                description: 'Strong, rich single shot of pure espresso perfection',
                price: 'LKR 150'
            },
            {
                name: 'Cappuccino',
                description: 'Silky espresso with steamed milk and velvety foam',
                price: 'LKR 250'
            },
            {
                name: 'Latte',
                description: 'Smooth espresso blended with creamy steamed milk',
                price: 'LKR 280'
            },
            {
                name: 'Iced Coffee',
                description: 'Refreshing cold brew served over ice with a chill',
                price: 'LKR 220'
            },
            {
                name: 'Specialty Blend',
                description: 'Our unique seasonal roast with hints of caramel and chocolate',
                price: 'LKR 300'
            },
            {
                name: 'Cold Brew',
                description: 'Smooth and creamy cold brew concentrate perfection',
                price: 'LKR 240'
            },
            {
                name: 'Affogato',
                description: 'Warm espresso poured over creamy vanilla ice cream',
                price: 'LKR 320'
            },
            {
                name: 'Mocha',
                description: 'Rich espresso with chocolate and steamed milk blend',
                price: 'LKR 290'
            }
        ]
    },
    
    ta: {
        // Navigation & Header
        about: 'எங்களைப் பற்றி',
        menu: 'உணவுப் பட்டியல்',
        contact: 'தொடர்பு',
        
        // Hero Section
        heroTitle: 'Brew Bliss Cafe-க்கு வரவேற்கிறோம்',
        heroSubtitle: 'பட்டிக்கலோவின் இதயத்தில் பிரিமியம் காபியைக் அனுபவிக்கவும்',
        heroBtn: 'எங்கள் மெனுவை ஆராயுங்கள்',
        
        // About Section
        aboutTitle: 'எங்களைப் பற்றி',
        aboutDesc1: 'Brew Bliss Cafe-க்கு வரவேற்கிறோம், பட்டிக்கலோவில் பிரிமியம் காபி மற்றும் பேஸ்ட்ரிக்கான உங்கள் பிரিய இலக்கு.',
        aboutDesc2: 'எங்கள் புதிதாக வேறியாக்கப்பட்ட, நெறிமுறையாக பெறப்பட்ட காபி ஒவ்வொரு கப்பிற்கும் மகிழ்ச்சি கொண்டு வருவதாக நாங்கள் பெருமை கொள்கிறோம்.',
        locationLabel: 'இருப்பிடம்',
        locationValue: 'பட்டிக்கலோ, இலங்கை',
        hoursLabel: 'நேரம்',
        hoursValue: 'திங்-ஞாயிறு: 7:00 AM - 7:00 PM',
        phoneLabel: 'தொலைபேசி',
        phoneValue: '+94 (0) 67 222 2222',
        
        // Menu Section
        menuTitle: 'எங்கள் உணவுப் பட்டியல்',
        menuSubtitle: 'அன்பு மற்றும் பிரிமியம் பீன்களால் செய்யப்பட்ட கைவினை பானங்கள்',
        addToCart: 'வாழைக்கு சேர்க்கவும்',
        
        // Contact Section
        contactTitle: 'எங்களைத் தொடர்பு கொள்ளுங்கள்',
        contactSubtitle: 'எங்களுக்கு ஒரு செய்தி அனுப்புங்கள், நாங்கள் விரைவில் பதிலளிப்போம்',
        nameLabel: 'உங்கள் பெயர்',
        emailLabel: 'ईमेल முகவரி',
        messageLabel: 'செய்தி',
        submitBtn: 'செய்தி அனுப்பவும்',
        
        // Modals
        modalTitle: 'நன்றி!',
        modalMessage: 'உங்கள் செய்தி பெறப்பட்டுவிட்டது. நாங்கள் விரைவில் தொடர்பு கொள்வோம்!',
        orderThanks: 'உங்கள் ஆர்டருக்கு நன்றி! நாங்கள் உங்களின் ',
        orderThanksEnd: ' விரைவில் தயாரிக்கிறோம்.',
        errorTitle: 'சரிபார்ப்பு பிழை',
        errorMessage: 'தயவுசெய்து அனைத்து புலங்களையும் சரியாக பூரணம் செய்யவும்.',
        
        // Footer
        footerAbout: 'பட்டிக்கலோவில் பிரிமியம் காபி அனுபவம்',
        followLabel: 'எங்களைப் பின்தொடருங்கள்',
        contactLabel: 'தொடர்பு',
        footerPhone: '+94 (0) 67 222 2222',
        footerLocation: 'பட்டிக்கலோ, இலங்கை',
        footerCopyright: '© 2026 Brew Bliss Cafe. அனைத்து உரிமைகளும் সংரক்ষிக்கப்பட்டுள்ளன.',
        
        // Menu Items Data
        menuItems: [
            {
                name: 'எஸ்பிரेசோ',
                description: 'வலிமையான, பணக்கார ஒற்றை கைப்பட முழு எஸ்பிரেசோ சரியாக',
                price: 'LKR 150'
            },
            {
                name: 'கபுச்சினோ',
                description: 'எஸ்பிரேசோ மூலம் ஆவிரவாய் செய்யப்பட்ட பால் மற்றும் மணிக்குஞ்சு நுரை',
                price: 'LKR 250'
            },
            {
                name: 'லேட்',
                description: 'மென்மையான எஸ்பிரேசோ ஆவிரவாய் செய்யப்பட்ட பாலுடன் கலந்தது',
                price: 'LKR 280'
            },
            {
                name: 'பனிக்கட்டி காபி',
                description: 'பனிக்கட்டியின் மீது பரிவாரணம் செய்யப்பட்ட புத்துணர்வுடன் கூடிய ஆறு வேறு வேறு',
                price: 'LKR 220'
            },
            {
                name: 'சிறப்பு கலவை',
                description: 'ஆரஞ்சு மற்றும் சாக்லேட் குறிப்புகளுடன் எங்கள் தனிப்பட்ட பருவ வறுவல்',
                price: 'LKR 300'
            },
            {
                name: 'குளிர் ஐ',
                description: 'வசன மற்றும் ஆறுதலான ஐ பதிவு செயற்பிடு சரியாக',
                price: 'LKR 240'
            },
            {
                name: 'அஃபோகாடோ',
                description: 'வெயிட் எஸ்பிரேசோ ஆறு மணை வனிள வெண்ணெய் மீது எடுத்து',
                price: 'LKR 320'
            },
            {
                name: 'மோச்சா',
                description: 'ஆவிரவாய் செய்யப்பட்ட பாலு மற்றும் சாக்லேட் கலவை உடன் பணக்கார எஸ்பிரேசோ',
                price: 'LKR 290'
            }
        ]
    },
    
    si: {
        // Navigation & Header
        about: 'ගැන',
        menu: 'මෙනුව',
        contact: 'සම්බන්ධතා',
        
        // Hero Section
        heroTitle: 'Brew Bliss Cafe වෙත සාදරයෙන් පිළිගනිමු',
        heroSubtitle: 'බත්තිකලෝවේ හදවතින් ප්‍රිමිუම් කෝපි අनුభව කරන්න',
        heroBtn: 'අපගේ මෙනුව ගවේෂණ කරන්න',
        
        // About Section
        aboutTitle: 'ගැන',
        aboutDesc1: 'Brew Bliss Cafe වෙත සාදරයෙන් පිළිගනිමු, බත්තිකලෝවේ ප්‍රිමිුම් කෝපි සහ පේස්ට්‍රි සඳහා ඔබගේ ප්‍රිය ගතිපත්ම ස්ථානය।',
        aboutDesc2: 'අපි ताજად බ්‍රිউ කරන, සදාචාරිකව සෝතින් ගත් කෝපි ඉදිරිපත් කිරීමට ගරිමා දරමු එය සෑම කෝප්පයකින්ම සුවඩුවක් ගේ ගේ ගේ සිටින්න.',
        locationLabel: 'ස්ථානය',
        locationValue: 'බත්තිකලෝ, ශ්‍රී ලංකා',
        hoursLabel: 'පැය',
        hoursValue: 'සඳු-ඉරිදා: 7:00 AM - 7:00 PM',
        phoneLabel: 'දුරකතන',
        phoneValue: '+94 (0) 67 222 2222',
        
        // Menu Section
        menuTitle: 'අපගේ මෙනුව',
        menuSubtitle: 'පරිස්සමින් සාදන ලද පිනුසුවක් ඉඩ ගුණවත් බීජ සමඟ তৈরි',
        addToCart: 'කර්තවට එක් කරන්න',
        
        // Contact Section
        contactTitle: 'අපට සම්බන්ධ වන්න',
        contactSubtitle: 'අපට පණිවුඩයක් යවන්න සහ අපි ඉක්මණින් ප්‍රතිචාර දෙන්නෙමු',
        nameLabel: 'ඔබගේ නම',
        emailLabel: 'ඊ-තැපෝල ඉතිහාසය',
        messageLabel: 'පණිවුඩය',
        submitBtn: 'පණිවුඩය එවන්න',
        
        // Modals
        modalTitle: 'ස්තුතියි!',
        modalMessage: 'ඔබගේ පණිවුඩය ලැබී ඇත. අපි ඉක්මණින් ඔබ අමතන්නෙමු!',
        orderThanks: 'ඔබගේ ඇණ සඳහා ස්තුතියි! අපි ඔබගේ ',
        orderThanksEnd: ' ඉක්මණින් සූදානම් කිරීමට ඉඩ දෙමු.',
        errorTitle: 'වලංගු කිරීම දෝෂ',
        errorMessage: 'කරුණාකර සියලුම ක්ෂේත්‍ර නිවැරදිව පුරවන්න.',
        
        // Footer
        footerAbout: 'බත්තිකලෝවේ ප්‍රිමිුම් කෝපි අනුභවය',
        followLabel: 'අපගේ අනුගමනය කරන්න',
        contactLabel: 'සම්බන්ධතා',
        footerPhone: '+94 (0) 67 222 2222',
        footerLocation: 'බත්තිකලෝ, ශ්‍රී ලංකා',
        footerCopyright: '© 2026 Brew Bliss Cafe. සියලුම අයිතිවාසිකම් ඉතිරිව ඇත.',
        
        // Menu Items Data
        menuItems: [
            {
                name: 'එස්පිරෙසෝ',
                description: 'ශක්තිමත්, පොහොසත් තනි ෂෝට් පිරිසිදු එස්පිරෙසෝ පරිපූර්ණතාව',
                price: 'LKR 150'
            },
            {
                name: 'කපුචිනෝ',
                description: 'එස්පිරෙසෝ සමඟ වාෂ්පීකරණ කළ කිරි සහ හිස නුණු පෙණීයෙන්',
                price: 'LKR 250'
            },
            {
                name: 'ලාටේ',
                description: 'සුමට එස්පිරෙසෝ සුමට වාෂ්පීකරණ කළ කිරි සමඟ මිශ්‍ර',
                price: 'LKR 280'
            },
            {
                name: 'අයිස් කෝපි',
                description: 'ටිකෙල් සමඟ අයිස් ඉහළින් පිරිසිදුව ශීතල බ්‍රිউ අරුත',
                price: 'LKR 220'
            },
            {
                name: 'විශේෂ අගලයා',
                description: 'ගුණ හා චොකලට් ඉඟි සහිත අපගේ අනන්‍ය වසංගත ඉරිමු',
                price: 'LKR 300'
            },
            {
                name: 'ශීතල බ්‍රිউ',
                description: 'සුමට සහ ක්‍රීමිය ශීතල බ්‍රිউ සාන්ද්‍ර පිරිසිදුව',
                price: 'LKR 240'
            },
            {
                name: 'අෆොගාටො',
                description: 'ගරම එස්පිරෙසෝ සුමට වනිල අයිස්-ක්‍රීම ඉහළින් වලින්න',
                price: 'LKR 320'
            },
            {
                name: 'මොකා',
                description: 'පොහොසත් එස්පිරෙසෝ චොකලට් සහ වාෂ්පීකරණ කළ කිරි සමඟ',
                price: 'LKR 290'
            }
        ]
    }
};

// ============================================
// INITIALIZE PAGE ON LOAD
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Set active language button
    updateLanguageUI();
    
    // Render menu items
    renderMenu();
    
    // Setup event listeners
    setupEventListeners();
});

// ============================================
// LANGUAGE SWITCHING
// ============================================

function setupEventListeners() {
    // Language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
    
    // Hero button scroll to menu
    document.getElementById('heroBtn').addEventListener('click', function() {
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Contact form submission
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
    
    // Modal close buttons
    document.getElementById('modalClose').addEventListener('click', closeThankYouModal);
    document.getElementById('errorClose').addEventListener('click', closeErrorModal);
    
    // Modal close on background click
    document.getElementById('thankYouModal').addEventListener('click', function(e) {
        if (e.target === this) closeThankYouModal();
    });
    
    document.getElementById('errorModal').addEventListener('click', function(e) {
        if (e.target === this) closeErrorModal();
    });
    
    // Hamburger menu toggle
    document.getElementById('hamburger').addEventListener('click', function() {
        this.classList.toggle('active');
        document.querySelector('.nav-main').classList.toggle('active');
    });
    
    // Close hamburger when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.getElementById('hamburger').classList.remove('active');
            document.querySelector('.nav-main').classList.remove('active');
        });
    });
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('brewBlissLanguage', lang);
    updateLanguageUI();
    renderMenu();
}

function updateLanguageUI() {
    // Update all text elements with IDs
    const data = languageData[currentLanguage];
    
    // Navigation
    if (document.querySelector('[href="#about"]')) {
        document.querySelector('[href="#about"]').textContent = data.about;
    }
    if (document.querySelector('[href="#menu"]')) {
        document.querySelector('[href="#menu"]').textContent = data.menu;
    }
    if (document.querySelector('[href="#contact"]')) {
        document.querySelector('[href="#contact"]').textContent = data.contact;
    }
    
    // Update all elements with data-key attribute
    updateElementsByKey('heroTitle', data.heroTitle);
    updateElementsByKey('heroSubtitle', data.heroSubtitle);
    updateElementsByKey('heroBtn', data.heroBtn);
    
    updateElementsByKey('aboutTitle', data.aboutTitle);
    updateElementsByKey('aboutDesc1', data.aboutDesc1);
    updateElementsByKey('aboutDesc2', data.aboutDesc2);
    updateElementsByKey('locationLabel', data.locationLabel);
    updateElementsByKey('locationValue', data.locationValue);
    updateElementsByKey('hoursLabel', data.hoursLabel);
    updateElementsByKey('hoursValue', data.hoursValue);
    updateElementsByKey('phoneLabel', data.phoneLabel);
    updateElementsByKey('phoneValue', data.phoneValue);
    
    updateElementsByKey('menuTitle', data.menuTitle);
    updateElementsByKey('menuSubtitle', data.menuSubtitle);
    
    updateElementsByKey('contactTitle', data.contactTitle);
    updateElementsByKey('contactSubtitle', data.contactSubtitle);
    updateElementsByKey('nameLabel', data.nameLabel);
    updateElementsByKey('emailLabel', data.emailLabel);
    updateElementsByKey('messageLabel', data.messageLabel);
    updateElementsByKey('submitBtn', data.submitBtn);
    
    updateElementsByKey('modalTitle', data.modalTitle);
    updateElementsByKey('modalMessage', data.modalMessage);
    updateElementsByKey('errorTitle', data.errorTitle);
    updateElementsByKey('errorMessage', data.errorMessage);
    
    updateElementsByKey('footerAbout', data.footerAbout);
    updateElementsByKey('followLabel', data.followLabel);
    updateElementsByKey('contactLabel', data.contactLabel);
    updateElementsByKey('footerPhone', data.footerPhone);
    updateElementsByKey('footerLocation', data.footerLocation);
    updateElementsByKey('footerCopyright', data.footerCopyright);
    
    // Update language button active state
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.lang-btn[data-lang="${currentLanguage}"]`).classList.add('active');
}

function updateElementsByKey(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text;
    }
}

// ============================================
// RENDER MENU ITEMS
// ============================================

function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const menuItems = languageData[currentLanguage].menuItems;
    
    menuGrid.innerHTML = '';
    
    menuItems.forEach((item, index) => {
        const menuItemDiv = document.createElement('div');
        menuItemDiv.className = 'menu-item';
        
        // Use alternating placeholder images
        const imageUrl = `https://images.unsplash.com/photo-${
            index % 2 === 0 
                ? '1509042239623-ea266f8d4d0f?w=400&h=300&fit=crop' 
                : '1461023058943-07fcbe16d735?w=400&h=300&fit=crop'
        }`;
        
        menuItemDiv.innerHTML = `
            <img src="${imageUrl}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <h3 class="menu-item-name">${item.name}</h3>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${item.price}</span>
                    <button class="btn-add-cart" data-item="${item.name}">
                        ${languageData[currentLanguage].addToCart}
                    </button>
                </div>
            </div>
        `;
        
        // Add click event to button
        menuItemDiv.querySelector('.btn-add-cart').addEventListener('click', function() {
            showOrderThankYou(item.name);
        });
        
        menuGrid.appendChild(menuItemDiv);
    });
}

// ============================================
// FORM HANDLING
// ============================================

function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !message) {
        showErrorModal(languageData[currentLanguage].errorMessage);
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showErrorModal(languageData[currentLanguage].errorMessage);
        return;
    }
    
    // Store form data in localStorage for future backend integration
    const formData = {
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toISOString(),
        language: currentLanguage
    };
    
    let savedForms = JSON.parse(localStorage.getItem('brewBlissMessages')) || [];
    savedForms.push(formData);
    localStorage.setItem('brewBlissMessages', JSON.stringify(savedForms));
    
    // Show thank you modal
    showThankYouModal();
    
    // Clear form
    document.getElementById('contactForm').reset();
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function showThankYouModal() {
    const modal = document.getElementById('thankYouModal');
    modal.classList.add('show');
    
    // Auto close after 5 seconds
    setTimeout(closeThankYouModal, 5000);
}

function closeThankYouModal() {
    document.getElementById('thankYouModal').classList.remove('show');
}

function showErrorModal(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    const modal = document.getElementById('errorModal');
    modal.classList.add('show');
    
    // Auto close after 4 seconds
    setTimeout(closeErrorModal, 4000);
}

function closeErrorModal() {
    document.getElementById('errorModal').classList.remove('show');
}

function showOrderThankYou(itemName) {
    const data = languageData[currentLanguage];
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    
    modalTitle.textContent = data.modalTitle;
    modalMessage.textContent = data.orderThanks + itemName + data.orderThanksEnd;
    
    const modal = document.getElementById('thankYouModal');
    modal.classList.add('show');
    
    // Auto close after 4 seconds
    setTimeout(closeThankYouModal, 4000);
}

// ============================================
// ACCESSIBILITY: ESC KEY TO CLOSE MODALS
// ============================================

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeThankYouModal();
        closeErrorModal();
    }
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
