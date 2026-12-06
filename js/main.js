// United Book Publisher - Main Interactive Script
// Includes: Dropdowns, Mobile Drawer, Counters, Pricing Tabs Switcher,
// Slide-Out Contact/Quote Drawer, Accordions & Form Handlers

// Pricing data for all 8 categories
const pricingData = {
  'illustration': {
    title: 'Professional Book Illustration',
    packages: [
      {
        name: 'Spot Illustration',
        price: '$65',
        oldPrice: '$130',
        features: [
          'Small, simple illustrations to liven up a page with text.',
          'Placed as chapter heading, corner decoration, or inside text.',
          'One character or object OR two simple objects.',
          'Full commercial rights & high-resolution print files.',
          'Up to 3 revision rounds included.'
        ]
      },
      {
        name: 'Half-Page Illustration',
        price: '$120',
        oldPrice: '$240',
        features: [
          'Medium-scale illustration capturing key story moments.',
          'Ideal for children books, poetry, and memoirs.',
          'Up to two detailed characters with simple background.',
          'Full-color, print-ready 300 DPI resolution.',
          'Dedicated illustrator communication & revisions.'
        ]
      },
      {
        name: 'Full-Page Illustration',
        price: '$200',
        oldPrice: '$400',
        features: [
          'Full-bleed double-page or single-page complete spread.',
          'Detailed complex scenes with multi-character interactions.',
          'Vibrant rich background detailing and lighting.',
          'Print & digital formats formatted for Kindle & print.',
          'Complete creative consultation from draft to final art.'
        ]
      }
    ]
  },
  'author-website': {
    title: 'Custom Author Website Platforms',
    packages: [
      {
        name: 'Author Starter Website',
        price: '$499',
        oldPrice: '$999',
        features: [
          'Custom responsive modern author portfolio site.',
          'Author bio, book cover showcase & direct purchase links.',
          'Contact & inquiry form with instant email alerts.',
          'Mobile & tablet friendly design optimized for speed.',
          'Social media links & basic on-page SEO setup.'
        ]
      },
      {
        name: 'Professional Author Platform',
        price: '$899',
        oldPrice: '$1,799',
        features: [
          'Up to 5 custom pages (Home, About, Books, Blog, Contact).',
          'Integrated email newsletter capture & lead generation.',
          'Reader reviews & media recognition press section.',
          'Blogging system for author news and reader engagement.',
          'Custom domain connection & SSL security certificate.'
        ]
      },
      {
        name: 'Ultimate Author E-Commerce',
        price: '$1,499',
        oldPrice: '$2,999',
        features: [
          'Complete author store with direct book & merchandise sales.',
          'Payment gateway integration (Stripe, PayPal, Apple Pay).',
          'Interactive book sample preview reader.',
          'Advanced SEO optimization & Google Search Console setup.',
          '1 Year free hosting & technical maintenance included.'
        ]
      }
    ]
  },
  'book-cover': {
    title: 'Custom Book Cover Design',
    packages: [
      {
        name: 'Standard eBook Cover',
        price: '$199',
        oldPrice: '$399',
        features: [
          'Bespoke digital eBook front cover design.',
          'Genre-specific typography & premium typography.',
          '3D digital mockup for website and marketing.',
          'High-resolution JPG & PNG files for Amazon KDP.',
          'Unlimited design concepts & revision rounds.'
        ]
      },
      {
        name: 'Paperback & Hardcover Wrap',
        price: '$349',
        oldPrice: '$699',
        features: [
          'Full print-ready jacket: Front, Back & Spine calculation.',
          'Barcode generation with ISBN integration.',
          'Print specifications tailored to Amazon KDP & IngramSpark.',
          '3D digital mockup bundle (eBook, paperback, tablet).',
          'Source files included (PSD / PDF / AI).'
        ]
      },
      {
        name: 'Premium Illustrated Cover',
        price: '$599',
        oldPrice: '$1,199',
        features: [
          'Original custom illustration by senior digital artist.',
          'Multi-format print wrap + eBook + audio cover.',
          'Promotional social media banners & marketing assets.',
          'Custom embossed/foil effect preview layers.',
          '100% exclusive copyright and full licensing rights.'
        ]
      }
    ]
  },
  'publishing': {
    title: 'Professional Book Publishing',
    packages: [
      {
        name: 'Basic Publishing Package',
        price: '$999',
        oldPrice: '$1,999',
        features: [
          'Complete eBook & Paperback formatting & conversion.',
          'Dedicated ISBN assignment & barcode generation.',
          'Worldwide distribution on Amazon, Barnes & Noble, Apple Books.',
          'Author retains 100% royalties and rights.',
          'Dedicated publishing project manager.'
        ]
      },
      {
        name: 'Standard Publishing Package',
        price: '$1,499',
        oldPrice: '$2,999',
        features: [
          'Everything in Basic + Hardcover edition creation.',
          'Custom creative interior typography & chapter headers.',
          'Copyright registration assistance & Library of Congress data.',
          'Amazon Author Central page setup & optimization.',
          '5 Complimentary author print copies delivered.'
        ]
      },
      {
        name: 'Extensive Publishing Package',
        price: '$2,499',
        oldPrice: '$4,999',
        features: [
          'Multi-format publishing: eBook, Paperback & Luxury Hardcover.',
          'Global distribution to 40,000+ libraries & retailers worldwide.',
          'Expedited publishing timeline (under 30 days).',
          'Press release creation and national media distribution.',
          '10 Complimentary author copies + ongoing royalty reporting.'
        ]
      }
    ]
  },
  'marketing': {
    title: 'Strategic Book Marketing',
    packages: [
      {
        name: 'Silver Marketing Package',
        price: '$3,499',
        oldPrice: '$6,999',
        features: [
          'Targeted Facebook & Instagram reader advertising campaign.',
          'Press release writing & distribution to 150+ news sites.',
          'Amazon category & keyword ranking optimization.',
          'Custom promotional graphics & social media banners.',
          'Bi-weekly campaign performance analytics report.'
        ]
      },
      {
        name: 'Gold Marketing Package',
        price: '$6,499',
        oldPrice: '$12,999',
        features: [
          'Everything in Silver + 60-day active Amazon Ads management.',
          'High-definition animated cinematic book video trailer.',
          'Influencer outreach & verified book review campaign.',
          'Author podcast interview placement.',
          'Dedicated book marketing strategist with weekly calls.'
        ]
      },
      {
        name: 'Platinum Marketing Plan',
        price: '$11,999',
        oldPrice: '$23,999',
        features: [
          'Comprehensive nationwide book promotion campaign.',
          'Times Square or major metro digital billboard display.',
          'Guaranteed national radio & podcast interview tours.',
          'Major media feature pitching (Forbes, HuffPost, etc.).',
          'Bestseller trajectory campaign management.'
        ]
      }
    ]
  },
  'editing': {
    title: 'Professional Editorial Services',
    packages: [
      {
        name: 'Proofreading',
        price: '$299',
        oldPrice: '$599',
        features: [
          'Meticulous spelling, grammar, syntax & punctuation check.',
          'Correction of typos, duplicate words & formatting quirks.',
          'Consistent US/UK English style guide adherence.',
          'Track Changes document provided for full transparency.',
          'Quick turnaround by native professional proofreaders.'
        ]
      },
      {
        name: 'Line & Copyediting',
        price: '$599',
        oldPrice: '$1,199',
        features: [
          'Comprehensive sentence structure, tone & flow refinement.',
          'Vocabulary enhancement while preserving author voice.',
          'Redundancy removal and clarity polishing.',
          'Editorial summary report highlighting narrative strengths.',
          'Two full editorial passes included.'
        ]
      },
      {
        name: 'Developmental Editing',
        price: '$999',
        oldPrice: '$1,999',
        features: [
          'Deep structural critique of plot, pacing, and character arcs.',
          'In-depth chapter-by-chapter editorial feedback letter.',
          'Constructive solutions for plot holes and dialogue improvements.',
          'One-on-one editorial strategy phone call.',
          'Follow-up review of revised draft included.'
        ]
      }
    ]
  },
  'ghostwriting': {
    title: 'Expert Ghostwriting Services',
    packages: [
      {
        name: 'Short Book / Memoir (25k Words)',
        price: '$2,999',
        oldPrice: '$5,999',
        features: [
          'Collaborative recorded interviews to capture your voice.',
          'Detailed chapter outline and structural blueprint.',
          'Dedicated genre-specialized ghostwriter.',
          'Regular chapter submissions for review and feedback.',
          '100% Copyright and author credit belongs solely to you.'
        ]
      },
      {
        name: 'Standard Manuscript (50k Words)',
        price: '$5,499',
        oldPrice: '$10,999',
        features: [
          'Ideal for full-length fiction, business books, and biographies.',
          'In-depth research and subject matter synthesis.',
          'Senior executive editor oversight and polish.',
          'Strict non-disclosure agreement (NDA) guarantee.',
          'Complete manuscript formatted and publication-ready.'
        ]
      },
      {
        name: 'Comprehensive Manuscript (80k Words)',
        price: '$8,999',
        oldPrice: '$17,999',
        features: [
          'Comprehensive epic novel, multi-volume or definitive authority book.',
          'Elite bestselling author assigned to your project.',
          'Full developmental editing, line editing & proofreading included.',
          'Includes custom book proposal and publishing roadmap.',
          'Unlimited revisions until your vision is 100% realized.'
        ]
      }
    ]
  },
  'combo-deals': {
    title: 'Value All-in-One Publishing Combos',
    packages: [
      {
        name: 'Author Kickstart Combo',
        price: '$1,899',
        oldPrice: '$3,799',
        features: [
          'Professional Copyediting (up to 40k words).',
          'Custom eBook & Paperback Cover Design.',
          'Basic Publishing Package with Global Distribution.',
          'ISBN Assignment & Barcode Integration.',
          'Save 50% compared to purchasing services separately!'
        ]
      },
      {
        name: 'Bestseller Launch Combo',
        price: '$3,999',
        oldPrice: '$7,999',
        features: [
          'Full Developmental Editing & Proofreading.',
          'Premium Print & eBook Cover Design + 3D Mockups.',
          'Standard Publishing Package (eBook, Paperback & Hardcover).',
          'Professional Author Website (up to 5 pages).',
          'Silver Marketing Campaign with Social Media Ads.'
        ]
      },
      {
        name: 'Complete Author Legacy Combo',
        price: '$7,499',
        oldPrice: '$14,999',
        features: [
          'Comprehensive Editorial Package (Developmental + Proofreading).',
          'Illustrated Cover + Interior Book Formatting.',
          'Extensive Publishing with Worldwide Distribution.',
          'Ultimate Author E-Commerce Platform.',
          'Gold Marketing Package with Book Video Trailer & PR Campaign.'
        ]
      }
    ]
  }
};


document.addEventListener('DOMContentLoaded', function () {
  // 1. Reveal scroll elements immediately and clear any translate offset
  document.querySelectorAll('[class*="motion-safe:"]').forEach(function(el) {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.translate = '0 0';
    el.style.scale = '1';
  });

  // 2. Animated Stats Counter
  var counterElements = document.querySelectorAll('.home-intro-stat .tabular-nums');
  if (counterElements.length > 0) {
    var targets = [12, 500, 50]; // Years of Experience, Books Published, Books Sold
    
    var animateCounter = function(el, target, duration) {
      var startTime = null;
      var step = function(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var current = Math.floor(progress * target);
        el.textContent = current;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      };
      window.requestAnimationFrame(step);
    };

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          counterElements.forEach(function(el, i) {
            var target = targets[i] || parseInt(el.textContent, 10) || 10;
            animateCounter(el, target, 1800);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    var container = document.querySelector('.home-intro-counters');
    if (container) {
      observer.observe(container);
    } else {
      counterElements.forEach(function(el, i) {
        animateCounter(el, targets[i] || 10, 1800);
      });
    }
  }

  // Helper: check if we are in a subfolder
  var isSubfolder = window.location.pathname.includes('/blogs/') || 
                    window.location.pathname.includes('/case-study/') || 
                    window.location.pathname.includes('/order-details/');
  var prefix = isSubfolder ? '../' : '';

  // 3. Desktop Dropdowns for Services & Resources
  var navButtons = document.querySelectorAll('header nav button[aria-haspopup="menu"]');
  
  var servicesLinks = [
    { text: 'Book Publishing', href: prefix + 'book-publishing' },
    { text: 'Book Printing', href: prefix + 'book-printing' },
    { text: 'eBook Publishing', href: prefix + 'ebook-publishing' },
    { text: 'Audiobook Production', href: prefix + 'audiobook-production' },
    { text: 'Book Marketing', href: prefix + 'book-marketing' },
    { text: 'Author Website', href: prefix + 'author-website' },
    { text: 'Book Illustration', href: prefix + 'book-illustration' },
    { text: 'Book Video Trailers', href: prefix + 'book-video-trailers' },
    { text: 'Ghostwriting', href: prefix + 'ghostwriting' },
    { text: 'Book Writing', href: prefix + 'book-writing' },
    { text: 'PR & Publicity', href: prefix + 'pr-and-publicity' },
    { text: 'Children Book Illustration', href: prefix + 'children-book-illustration' },
    { text: 'Screenplay Script Writing', href: prefix + 'screenplay-script-writing' }
  ];

  var resourcesLinks = [
    { text: 'Free Book Marketing Guide', href: prefix + 'free-book-marketing-guide' },
    { text: 'Free Book Publishing Guide', href: prefix + 'free-book-publishing-guide' },
    { text: 'Blogs', href: prefix + 'blogs' },
    { text: 'About Us', href: prefix + 'about-us' },
    { text: 'Contact Us', href: prefix + 'contact-us' }
  ];

  navButtons.forEach(function(btn) {
    var parent = btn.parentElement;
    var btnText = btn.textContent.trim().toLowerCase();
    var links = btnText.includes('service') ? servicesLinks : resourcesLinks;
    
    var menu = document.createElement('div');
    menu.className = 'ubp-dropdown-menu';
    menu.setAttribute('role', 'menu');
    
    links.forEach(function(l) {
      var a = document.createElement('a');
      a.className = 'ubp-dropdown-item';
      a.href = l.href;
      a.textContent = l.text;
      menu.appendChild(a);
    });
    
    parent.appendChild(menu);

    var timeout;
    var show = function() {
      clearTimeout(timeout);
      document.querySelectorAll('.ubp-dropdown-menu').forEach(function(m) {
        if (m !== menu) m.classList.remove('show');
      });
      menu.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
    };
    var hide = function() {
      timeout = setTimeout(function() {
        menu.classList.remove('show');
        btn.setAttribute('aria-expanded', 'false');
      }, 200);
    };

    parent.addEventListener('mouseenter', show);
    parent.addEventListener('mouseleave', hide);
    btn.addEventListener('focus', show);
    menu.addEventListener('mouseenter', show);
    menu.addEventListener('mouseleave', hide);
  });

  // 4. Mobile Navigation Drawer
  var mobileToggle = document.querySelector('header button[aria-controls="mobile-nav"]');
  if (mobileToggle) {
    var overlay = document.createElement('div');
    overlay.className = 'ubp-mobile-overlay';

    var drawer = document.createElement('div');
    drawer.className = 'ubp-mobile-menu';
    drawer.innerHTML = 
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #e5e7eb;">' +
        '<span style="font-weight:bold; font-size:18px; color:#29361a;">Menu</span>' +
        '<button type="button" id="ubp-close-mobile" style="background:none; border:none; font-size:24px; cursor:pointer; color:#4b5563; padding:4px 8px;">&times;</button>' +
      '</div>' +
      '<nav style="display:flex; flex-direction:column; gap:12px;">' +
        '<a href="' + prefix + 'index" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Home</a>' +
        '<a href="' + prefix + 'book-publishing" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Book Publishing</a>' +
        '<a href="' + prefix + 'book-printing" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Book Printing</a>' +
        '<a href="' + prefix + 'book-marketing" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Book Marketing</a>' +
        '<a href="' + prefix + 'pricing" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Pricing</a>' +
        '<a href="' + prefix + 'blogs" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Blogs</a>' +
        
        '<a href="' + prefix + 'about-us" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">About Us</a>' +
        '<a href="' + prefix + 'contact-us" style="font-size:15px; font-weight:600; color:#1f2937; text-decoration:none; padding:6px 0;">Contact Us</a>' +
      '</nav>' +
      '<div style="margin-top:24px; padding-top:16px; border-top:1px solid #e5e7eb;">' +
        '<a href="tel:+15552345678" style="display:block; text-align:center; font-weight:bold; color:#29361a; text-decoration:none; margin-bottom:12px;">+1 (555) 234-5678</a>' +
        '<button type="button" class="ubp-open-drawer-btn" style="display:block; width:100%; text-align:center; background:#b46c29; color:white; padding:10px 16px; border-radius:6px; font-weight:bold; border:none; cursor:pointer;">Contact Us</button>' +
      '</div>';

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    var openNavDrawer = function() {
      overlay.classList.add('show');
      drawer.classList.add('show');
      mobileToggle.setAttribute('aria-expanded', 'true');
    };

    var closeNavDrawer = function() {
      overlay.classList.remove('show');
      drawer.classList.remove('show');
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', openNavDrawer);
    overlay.addEventListener('click', closeNavDrawer);
    drawer.querySelector('#ubp-close-mobile').addEventListener('click', closeNavDrawer);
    drawer.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', closeNavDrawer);
    });
    var mobileContactBtn = drawer.querySelector('.ubp-open-drawer-btn');
    if (mobileContactBtn) {
      mobileContactBtn.addEventListener('click', function() {
        closeNavDrawer();
        openDrawer();
      });
    }
  }

  // 5. Slide-Out Contact & Quote Drawer Handler
  var backdrop = document.querySelector('.ubp-drawer-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'ubp-drawer-backdrop';
    document.body.appendChild(backdrop);
  }

  var getDrawer = function() {
    return document.querySelector('aside#_R_6adb_') || document.querySelector('aside[aria-label="Get started form"]');
  };

  var openDrawer = function(pkgName) {
    var modal = document.getElementById('ubp-clean-quote-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'ubp-clean-quote-modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,0.65);backdrop-filter:blur(4px);';
      modal.innerHTML =
        '<div style="position:relative;width:100%;max-width:440px;max-height:90vh;overflow-y:auto;background:#ffffff;border-radius:14px;padding:28px 24px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.35);">' +
          '<button type="button" id="ubp-clean-modal-close" aria-label="Close" style="position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:9999px;border:1px solid #e5e7eb;background:#f9fafb;color:#111827;font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;">&times;</button>' +
          '<h2 style="margin:0 0 16px 0;padding-right:32px;font-size:24px;font-weight:700;line-height:1.25;color:#b46c29;">Sign Up Now &amp;<br><span style="color:#29361a;">Let\'s Get Started</span></h2>' +
          '<form id="ubp-clean-modal-form" style="display:flex;flex-direction:column;gap:12px;">' +
            '<input type="text" name="fullName" placeholder="Enter your name *" required style="width:100%;padding:12px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;color:#29361a;outline:none;box-sizing:border-box;">' +
            '<input type="email" name="email" placeholder="Enter email here *" required style="width:100%;padding:12px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;color:#29361a;outline:none;box-sizing:border-box;">' +
            '<input type="tel" name="phone" placeholder="(999) 999 9999 *" required style="width:100%;padding:12px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;color:#29361a;outline:none;box-sizing:border-box;">' +
            '<textarea name="message" rows="3" placeholder="Talk about your project" style="width:100%;padding:12px 14px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;color:#29361a;outline:none;resize:vertical;box-sizing:border-box;"></textarea>' +
            '<button type="submit" style="width:100%;padding:13px 18px;border:none;border-radius:8px;background:#b46c29;color:#ffffff;font-size:15px;font-weight:700;cursor:pointer;">Submit</button>' +
          '</form>' +
        '</div>';
      document.body.appendChild(modal);

      var closeCleanModal = function() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      };
      modal.querySelector('#ubp-clean-modal-close').addEventListener('click', closeCleanModal);
      modal.addEventListener('click', function(e) {
        if (e.target === modal) closeCleanModal();
      });
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeCleanModal();
      });
      modal.querySelector('#ubp-clean-modal-form').addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = prefix + (window.location.protocol === 'file:' ? 'thank-you.html' : 'thank-you');
      });
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (pkgName) {
      var msgArea = modal.querySelector('textarea[name="message"]');
      if (msgArea) msgArea.value = 'Hello, I would like to inquire about the ' + pkgName + ' package.';
    }
    var firstInput = modal.querySelector('input[name="fullName"]');
    if (firstInput) setTimeout(function() { firstInput.focus(); }, 100);
  };

  var closeDrawer = function() {
    var drawer = getDrawer();
    if (drawer) {
      drawer.classList.add('invisible', 'translate-x-full');
      drawer.classList.remove('visible', 'translate-x-0', 'ubp-drawer-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    backdrop.classList.remove('show');
    document.body.style.overflow = '';
  };

  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // Drawer close button
  document.querySelectorAll('aside[aria-label="Get started form"] button[aria-label="Close form"], aside#_R_6adb_ button[aria-label="Close form"]').forEach(function(btn) {
    btn.addEventListener('click', closeDrawer);
  });

  // 6. Pricing Tabs System (for pricing.html and service pages)
  var renderPricingCards = function(categoryKey, container) {
    var normKey = categoryKey.toLowerCase();
    if (normKey === 'authors-website' || normKey === "author's-website") normKey = 'author-website';
    if (normKey === 'book-covers') normKey = 'book-cover';
    
    var catData = pricingData[normKey] || pricingData['illustration'];
    if (!catData || !container) return;

    var cardsHtml = catData.packages.map(function(pkg) {
      var featuresHtml = pkg.features.map(function(f) {
        return '<li class="flex items-start gap-2.5">' +
          '<span class="pricing-box-bullet mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#c97a21]">' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-3 w-3 text-white" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>' +
          '</span>' +
          '<span class="pricing-box-feature text-sm leading-relaxed text-[#29361a]">' + f + '</span>' +
        '</li>';
      }).join('');

      return '<div class="motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out motion-safe:will-change-transform">' +
        '<div class="pricing-box group flex h-full flex-col rounded-xl border border-[#34401f] bg-[#fdeee0] p-6 shadow-sm min-h-105">' +
          '<div>' +
            '<h3 class="pricing-box-title font-heading text-xl font-bold text-[#29361a] sm:text-[22px]">' + pkg.name + '</h3>' +
            '<p class="mt-4 font-heading text-4xl font-bold text-[#b46c29]">' + pkg.price + '</p>' +
            '<p class="pricing-box-price mt-1 text-sm text-[#29361a]/70"><span class="line-through">' + pkg.oldPrice + '</span> Only</p>' +
          '</div>' +
          '<div class="pricing-scroll mt-5 max-h-52 space-y-4 overflow-y-auto pr-2" data-lenis-prevent="true">' +
            '<ul class="space-y-3">' + featuresHtml + '</ul>' +
          '</div>' +
          '<div class="mt-auto pt-5">' +
            '<div class="pricing-box-footer grid grid-cols-2 gap-3 border-t border-gray-300/70 pt-4">' +
              '<button type="button" data-talkknock-open="true" data-package="' + pkg.name + '" class="flex flex-col gap-1.5 text-left text-xs text-[#29361a] transition hover:text-[#b46c29]">' +
                '<span class="font-semibold">Want To Discuss?</span>' +
                '<span class="flex items-center gap-2">' +
                  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle h-4 w-4 shrink-0" aria-hidden="true"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path></svg>Let\'s Chat Now' +
                '</span>' +
              '</button>' +
              '<div class="flex flex-col items-end justify-center">' +
                '<button type="button" data-quote-modal="true" data-package="' + pkg.name + '" class="ubp-cta-button ubp-cta-button-primary inline-flex items-center justify-center rounded-md border-2 border-[#b46c29] bg-[#b46c29] px-4 py-2 text-xs font-bold uppercase text-white shadow transition-colors hover:border-[#b46c29] hover:bg-white hover:text-[#b46c29]">Get Started</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    container.innerHTML = '<div class="grid pricing-tab-fade gap-5 sm:grid-cols-2 xl:grid-cols-3">' + cardsHtml + '</div>';
  };

  var tablist = document.querySelector('aside [role="tablist"]');
  if (tablist) {
    var tabs = tablist.querySelectorAll('button[role="tab"]');
    var panel = document.querySelector('[role="tabpanel"]');

    var switchTab = function(btn) {
      tabs.forEach(function(t) {
        t.setAttribute('aria-selected', 'false');
        t.tabIndex = -1;
        t.className = 'shrink-0 rounded-full px-4 py-2.5 text-left font-heading text-xs font-semibold uppercase tracking-wide transition-all duration-300 sm:text-sm lg:w-full lg:rounded-md bg-[#e8dcc8] text-[#29361a] hover:bg-[#dcc9ad]';
      });
      btn.setAttribute('aria-selected', 'true');
      btn.tabIndex = 0;
      btn.className = 'shrink-0 rounded-full px-4 py-2.5 text-left font-heading text-xs font-semibold uppercase tracking-wide transition-all duration-300 sm:text-sm lg:w-full lg:rounded-md bg-[#29361a] text-white';

      var tabId = btn.id || '';
      var catKey = tabId.replace(/.*-tab-/, '');
      if (!catKey) {
        catKey = btn.textContent.trim().toLowerCase().replace(/['\s]+/g, '-');
      }
      if (panel) {
        renderPricingCards(catKey, panel);
      }
    };

    tabs.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        switchTab(btn);
      });
    });
  }

  // 7. Portfolio Showcase Slider + All 5 Category Tabs + Counters + Process Sticky + Testimonials
  var portfolioCatalog = {
    'published books': [
      { alt: 'The Legend of Denali book cover', src: 'assets/images/the-legend-of-denali09d6.jpeg' },
      { alt: 'The Life and Times of Allen Court book cover', src: 'assets/images/allen-court-newa764.jpeg' },
      { alt: 'My New Life Leaving book cover', src: 'assets/images/new-life-leaving9022.jpeg' },
      { alt: 'The Hug book cover', src: 'assets/images/the-hug5d6d.jpeg' },
      { alt: 'Barnaby the One-Eared Bunny book cover', src: 'assets/images/barnaby-bunnya46d.jpeg' }
    ],
    'author websites': [
      { alt: 'Author Website Showcase 1', src: 'assets/images/author-web104a0.jpeg' },
      { alt: 'Author Website Showcase 2', src: 'assets/images/author-web25413.jpeg' },
      { alt: 'Author Platform Design', src: 'assets/images/author-web304a6.jpeg' },
      { alt: 'Author Landing Page', src: 'assets/images/author-web43666.jpeg' },
      { alt: 'Responsive Author Website', src: 'assets/images/author-web63818.jpeg' }
    ],
    'book illustrations': [
      { alt: 'Children Book Illustration - Barnaby', src: 'assets/images/barnaby-bunny2253.jpeg' },
      { alt: 'Children Book Illustration - Siya', src: 'assets/images/siya-and-the-coral1162.jpeg' },
      { alt: 'Custom Book Illustration', src: 'assets/images/Book-Illustration09d4.jpeg' },
      { alt: 'Book Cover Illustration', src: 'assets/images/book-cover-design1ef6.png' },
      { alt: 'Storybook Art', src: 'assets/images/book-barnaby0329.jpeg' }
    ],
    'video trailers': [
      { alt: 'Alexander Deutsch Book Trailer', src: 'assets/images/alexander-deutsch-book-trailer0c3e.jpeg' },
      { alt: 'Barbara Book Trailer', src: 'assets/images/barbara-book-trailer1331.jpeg' },
      { alt: 'Idres Hafiz Book Trailer', src: 'assets/images/idres-hafiz-book-trailer33c0.jpeg' },
      { alt: 'Jerry Sofer Book Trailer', src: 'assets/images/jerry-sofer-book-trailer0ab1.jpeg' },
      { alt: 'Cinematic Book Video Trailer', src: 'assets/images/book-video-trailers5ce8.png' }
    ],
    'book marketing': [
      { alt: 'Book Marketing Strategy', src: 'assets/images/why-marketing58e8.jpeg' },
      { alt: 'Book Marketing Tactics', src: 'assets/images/marketing-tactics-sellbook3f09.jpeg' },
      { alt: 'PR and Publicity Campaign', src: 'assets/images/pr-and-publicity02103c.png' },
      { alt: 'Book Publicity & Media Outreach', src: 'assets/images/blog-19-book-publicity-vs-book-marketing-knowing-the-difference-and-why-you-need-both0672.jpeg' },
      { alt: 'Author Launch & Promotion', src: 'assets/images/book-marketingb19d.jpeg' }
    ]
  };

  var initInfiniteSlider = function(region) {
    var track = region.querySelector('.will-change-transform');
    if (!track) return;
    var firstGroup = track.querySelector('.flex.shrink-0');
    if (!firstGroup) return;

    // Clone once for seamless infinite loop
    if (track.children.length < 2) {
      var clone = firstGroup.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }

    // Add Prev / Next buttons if not already present
    if (!region.querySelector('.ubp-slider-btn--prev')) {
      var prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'ubp-slider-btn ubp-slider-btn--prev';
      prevBtn.setAttribute('aria-label', 'Previous slide');
      prevBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'ubp-slider-btn ubp-slider-btn--next';
      nextBtn.setAttribute('aria-label', 'Next slide');
      nextBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

      region.appendChild(prevBtn);
      region.appendChild(nextBtn);

      prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        state.offset += 310;
      });
      nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        state.offset -= 310;
      });
    }

    var state = region._ubpSliderState || { offset: 0, paused: false, dragging: false, startX: 0, startOffset: 0, rafId: null };
    region._ubpSliderState = state;
    state.offset = 0;

    if (!region._ubpSliderBound) {
      region._ubpSliderBound = true;

      region.addEventListener('mouseenter', function() { state.paused = true; });
      region.addEventListener('mouseleave', function() { if (!state.dragging) state.paused = false; });

      region.addEventListener('pointerdown', function(e) {
        if (e.target.closest('.ubp-slider-btn')) return;
        state.dragging = true;
        state.paused = true;
        state.startX = e.clientX;
        state.startOffset = state.offset;
        region.classList.add('is-dragging');
        if (region.setPointerCapture) {
          try { region.setPointerCapture(e.pointerId); } catch(err) {}
        }
      });

      region.addEventListener('pointermove', function(e) {
        if (!state.dragging) return;
        state.offset = state.startOffset + (e.clientX - state.startX);
      });

      var endDrag = function() {
        if (!state.dragging) return;
        state.dragging = false;
        state.paused = false;
        region.classList.remove('is-dragging');
      };
      region.addEventListener('pointerup', endDrag);
      region.addEventListener('pointercancel', endDrag);

      var lastTime = null;
      var tick = function(now) {
        if (lastTime === null) lastTime = now;
        var dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        var groupEl = track.querySelector('.flex.shrink-0');
        var loopWidth = groupEl ? groupEl.scrollWidth + 16 : 0;

        if (!state.paused && !state.dragging && loopWidth > 0) {
          state.offset -= 36 * dt;
        }
        if (loopWidth > 0) {
          while (state.offset <= -loopWidth) state.offset += loopWidth;
          while (state.offset > 0) state.offset -= loopWidth;
        }
        track.style.transform = 'translate3d(' + state.offset.toFixed(2) + 'px, 0, 0)';
        state.rafId = window.requestAnimationFrame(tick);
      };
      state.rafId = window.requestAnimationFrame(tick);
    }
  };

  document.querySelectorAll('[aria-label*="slider"]').forEach(initInfiniteSlider);

  // Portfolio Category Tabs -> Update Slider Content
  var portfolioTabs = document.querySelectorAll('button[role="tab"]');
  portfolioTabs.forEach(function(btn) {
    var parentTablist = btn.closest('[role="tablist"]');
    var text = btn.textContent.trim().toLowerCase();
    if (portfolioCatalog[text]) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (parentTablist) {
          parentTablist.querySelectorAll('button[role="tab"]').forEach(function(t) {
            t.setAttribute('aria-selected', 'false');
            t.className = 'px-3 py-1 font-heading text-sm font-semibold transition-colors sm:text-base text-white hover:text-[#f1d0ae]';
          });
        }
        btn.setAttribute('aria-selected', 'true');
        btn.className = 'px-3 py-1 font-heading text-sm font-semibold transition-colors sm:text-base text-[#f1d0ae]';

        var section = btn.closest('section');
        if (!section) return;
        var tabpanel = section.querySelector('[role="tabpanel"]');
        var region = section.querySelector('[aria-label*="slider"]');
        if (tabpanel) tabpanel.setAttribute('aria-label', btn.textContent.trim());
        if (!region) return;
        var track = region.querySelector('.will-change-transform');
        if (!track) return;

        var items = portfolioCatalog[text];
        var slidesHtml = items.map(function(item, idx) {
          return '<div data-slide-index="' + idx + '" class="group relative shrink-0 overflow-hidden rounded-2xl bg-[#1f2914] shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out hover:-translate-y-1 h-[352px] w-[220px] sm:h-[416px] sm:w-[260px] lg:h-[464px] lg:w-[290px]">' +
            '<img alt="' + item.alt + '" draggable="false" loading="lazy" decoding="async" class="transition-transform duration-700 ease-out group-hover:scale-[1.02] object-cover object-center" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;" src="' + prefix + item.src + '" onerror="this.onerror=null;this.src=\'' + prefix + 'assets/images/banner-bg078b.jpeg\'"/>' +
            '<div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25"></div>' +
          '</div>';
        }).join('');

        track.innerHTML = '<div class="flex shrink-0 gap-4">' + slidesHtml + '</div>';
        initInfiniteSlider(region);
      });
    }
  });

  // 7b. Fix All Zero Counters in <dl> across Service Pages
  var dlCounters = document.querySelectorAll('dl dd span');
  if (dlCounters.length > 0) {
    var getCounterTarget = function(label) {
      var l = label.toLowerCase();
      if (l.includes('acx') || l.includes('precision')) return 100;
      if (l.includes('hd audio')) return 192;
      if (l.includes('chapter') || l.includes('books sold') || l.includes('retailer')) return 50;
      if (l.includes('years')) return 12;
      if (l.includes('books published')) return 500;
      if (l.includes('links')) return 100;
      return 100;
    };

    dlCounters.forEach(function(span) {
      var dlItem = span.closest('div');
      var dt = dlItem ? dlItem.querySelector('dt') : null;
      var label = dt ? dt.textContent.trim() : '';
      var target = getCounterTarget(label);
      var bEl = span.querySelector('b');
      var suffixHtml = bEl ? bEl.outerHTML : '';
      var hasZero = span.firstChild && span.firstChild.nodeType === 3 && span.firstChild.nodeValue.trim() === '0';
      if (hasZero) {
        var started = false;
        var runAnim = function() {
          if (started) return;
          started = true;
          var startT = null;
          var step = function(ts) {
            if (!startT) startT = ts;
            var prog = Math.min((ts - startT) / 1400, 1);
            var val = Math.floor(prog * target);
            span.innerHTML = val + suffixHtml;
            if (prog < 1) window.requestAnimationFrame(step);
            else span.innerHTML = target + suffixHtml;
          };
          window.requestAnimationFrame(step);
        };
        if ('IntersectionObserver' in window) {
          var obs = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
              if (entry.isIntersecting) { runAnim(); obs.disconnect(); }
            });
          }, { threshold: 0.2 });
          obs.observe(span);
        } else {
          span.innerHTML = target + suffixHtml;
        }
      }
    });
  }

  // 7c. Publishing Process Sticky Image Switcher
  var processSection = document.querySelector('section[aria-label="Publishing process"]');
  if (processSection) {
    var stickyImgs = processSection.querySelectorAll('.process-sticky-image');
    var stepCards = [];
    processSection.querySelectorAll('p').forEach(function(p) {
      if (/^Steps+d+s+ofs+d+/i.test(p.textContent.trim())) {
        stepCards.push(p.parentElement);
      }
    });
    if (stickyImgs.length > 0 && stepCards.length > 0) {
      var setActiveProcessImg = function(stepIdx) {
        var imgIdx = Math.min(Math.floor((stepIdx / stepCards.length) * stickyImgs.length), stickyImgs.length - 1);
        stickyImgs.forEach(function(img, i) {
          if (i === imgIdx) {
            img.classList.add('is-active', 'z-10');
            img.classList.remove('is-inactive', 'pointer-events-none', 'z-0');
          } else {
            img.classList.remove('is-active', 'z-10');
            img.classList.add('is-inactive', 'pointer-events-none', 'z-0');
          }
        });
      };
      if ('IntersectionObserver' in window) {
        var procObs = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              var idx = stepCards.indexOf(entry.target);
              if (idx !== -1) setActiveProcessImg(idx);
            }
          });
        }, { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 });
        stepCards.forEach(function(card) { procObs.observe(card); });
      }
    }
  }

  // 7d. Testimonials "Continue reading full review" Button
  document.querySelectorAll('button[aria-label="Continue reading full review"]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var p = btn.closest('p');
      if (!p) return;
      btn.style.display = 'none';
      var extra = document.createElement('span');
      extra.textContent = ' bring every detail of my manuscript to life exceeded every expectation. Their editorial precision, transparent communication, and dedication from draft to final launch made the entire publishing journey seamless and rewarding.';
      p.insertBefore(extra, btn);
    });
  });

  
  // 7e. Interactive Platform Distribution Carousel ("Publish Directly to: ...")
  var platformButtons = document.querySelectorAll('button[aria-label^="Show "]');
  if (platformButtons.length > 0) {
    var platformList = Array.prototype.slice.call(platformButtons);
    var container = platformList[0].parentElement;
    var labelEl = container && container.previousElementSibling ? container.previousElementSibling.querySelector('span[aria-live]') : null;

    var updatePlatformPositions = function(activeIndex) {
      var n = platformList.length;
      platformList.forEach(function(btn, idx) {
        var offset = idx - activeIndex;
        if (offset > n / 2) offset -= n;
        if (offset < -n / 2) offset += n;
        var isActive = offset === 0;
        var scale = isActive ? 1 : (Math.abs(offset) === 1 ? 0.8 : 0.6);
        var op = isActive ? 1 : (Math.abs(offset) === 1 ? 0.7 : 0.45);
        btn.style.setProperty('--offset', offset);
        btn.style.transform = 'translateX(calc(-50% + ' + offset + ' * var(--slot-gap))) scale(' + scale + ')';
        btn.style.opacity = String(op);
        btn.style.zIndex = isActive ? '10' : String(5 - Math.abs(offset));
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      if (labelEl) {
        var name = platformList[activeIndex].getAttribute('aria-label').replace(/^Show\s+/i, '');
        labelEl.textContent = name;
      }
    };

    platformList.forEach(function(btn, idx) {
      btn.addEventListener('click', function() {
        updatePlatformPositions(idx);
      });
    });
  }

  // 8. FAQ Accordion Toggle
  document.querySelectorAll('button').forEach(function(btn) {
    var nextElem = btn.nextElementSibling;
    if (nextElem && (nextElem.classList.contains('grid-rows-[0fr]') || nextElem.classList.contains('grid-rows-[1fr]') || nextElem.className.includes('grid-rows-['))) {
      btn.classList.add('ubp-accordion-btn');
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        var icon = btn.querySelector('svg');
        if (isExpanded) {
          btn.setAttribute('aria-expanded', 'false');
          nextElem.classList.remove('ubp-accordion-active');
          nextElem.classList.remove('grid-rows-[1fr]', 'opacity-100');
          nextElem.classList.add('grid-rows-[0fr]', 'opacity-0');
          if (icon) {
            icon.outerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus size-4" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';
          }
        } else {
          btn.setAttribute('aria-expanded', 'true');
          nextElem.classList.add('ubp-accordion-active');
          nextElem.classList.remove('grid-rows-[0fr]', 'opacity-0');
          nextElem.classList.add('grid-rows-[1fr]', 'opacity-100');
          if (icon) {
            icon.outerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus size-4" aria-hidden="true"><path d="M5 12h14"></path></svg>';
          }
        }
      });
    }
  });

  // 9. Global Click Handler for Action Buttons & Links
  document.addEventListener('click', function(e) {
    var target = e.target.closest('button, a');
    if (!target) return;

    // Allow form submit buttons to trigger their form submit event
    if (target.type === 'submit' && target.closest('form')) return;

    // Handle side tab "Let's Get Started" link
    if (target.getAttribute('aria-controls') === '_R_6adb_') {
      e.preventDefault();
      openDrawer();
      return;
    }

    // Normal anchor links
    if (target.tagName === 'A') {
      var href = target.getAttribute('href') || '';
      if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('#')) return;

      // Local file resolution if browsing from disk
      if (window.location.protocol === 'file:' && !href.startsWith('http')) {
        if (!href.includes('.html') && !href.includes('.png') && !href.includes('.jpg') && !href.includes('.css')) {
          e.preventDefault();
          var fileHref = (href === '' || href === '/') ? prefix + 'index.html' : href + '.html';
          window.location.href = fileHref;
        }
      }
      return;
    }

    // Buttons: Skip special non-CTA buttons
    if (target.getAttribute('role') === 'tab') return;
    if (target.classList.contains('ubp-accordion-btn') || (target.nextElementSibling && target.nextElementSibling.className.includes('grid-rows-['))) return;
    if (target.getAttribute('aria-label') === 'Close form') return;
    if (target.getAttribute('aria-controls') === 'mobile-nav') return;
    if (target.getAttribute('aria-haspopup') === 'menu') return;

    // Check for CTA actions
    var isTalkKnock = target.getAttribute('data-talkknock-open') !== null;
    var isQuoteModal = target.getAttribute('data-quote-modal') !== null;
    var text = (target.textContent || '').trim().toLowerCase();

    var isActionText = 
      text.includes('chat with us') ||
      text.includes('talk to an agent') ||
      text.includes('talk to a senior consultant') ||
      text.includes('let\'s chat now') ||
      text.includes('get a free quote') ||
      text.includes('begin your publishing journey') ||
      text.includes('get started') ||
      text.includes('let\'s get started') ||
      text.includes('book free consultation') ||
      text.includes('schedule your free consultation') ||
      text.includes('request quote') ||
      text.includes('get an instant quote') ||
      text.includes('begin recording') ||
      text.includes('begin publishing') ||
      text.includes('start project') ||
      text.includes('start your publishing journey');

    if (isTalkKnock || isQuoteModal || isActionText) {
      e.preventDefault();
      var pkg = target.getAttribute('data-package') || '';
      if (!pkg) {
        var box = target.closest('.pricing-box');
        if (box) {
          var title = box.querySelector('.pricing-box-title');
          if (title) pkg = title.textContent.trim();
        }
      }
      openDrawer(pkg);
    }
  });

  // 10. Form Submission Handlers
  document.querySelectorAll('form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting...</span>';
      }

      setTimeout(function() {
        var successBox = document.createElement('div');
        successBox.className = 'ubp-form-success';
        successBox.innerHTML = 
          '<svg style="width:36px; height:36px; margin:0 auto 8px; color:#16a34a;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' +
          '<div style="font-weight:bold; font-size:16px;">Thank You!</div>' +
          '<div style="font-size:13px; margin-top:4px;">Your inquiry has been received. Our publishing specialist will contact you shortly.</div>';

        form.innerHTML = '';
        form.appendChild(successBox);

        if (form.closest('aside')) {
          setTimeout(function() {
            closeDrawer();
          }, 3500);
        }
      }, 600);
    });
  });
});


// =========================================================================
// 7f. Universal .cursor-grab Horizontal Card Carousels (with Dots & Drag)
// =========================================================================
(function initCursorGrabCarousels() {
  const containers = document.querySelectorAll('.cursor-grab');
  containers.forEach((container) => {
    const track = container.querySelector('.flex[style*="translate3d"]');
    if (!track || track.dataset.ubpCarouselInit) return;
    track.dataset.ubpCarouselInit = '1';

    const slides = Array.from(track.children);
    if (slides.length <= 1) return;

    const wrapper = container.parentElement;
    const dotButtons = wrapper
      ? Array.from(wrapper.querySelectorAll('button')).filter((btn) =>
          btn.className.includes('rounded-full')
        )
      : [];

    let current = 0;

    function getStepPx() {
      const first = slides[0];
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.gap || style.columnGap || '16') || 16;
      return (first ? first.getBoundingClientRect().width : 300) + gap;
    }

    function update(idx) {
      const maxIdx = Math.max(0, slides.length - 1);
      current = ((idx % (maxIdx + 1)) + (maxIdx + 1)) % (maxIdx + 1);
      const offset = current * getStepPx();
      track.style.transform = `translate3d(-${offset}px, 0, 0)`;

      dotButtons.forEach((btn, i) => {
        if (i === current) {
          btn.style.backgroundColor = '#29361a';
          btn.style.width = '24px';
        } else {
          btn.style.backgroundColor = '#d1d5db';
          btn.style.width = '';
        }
      });
    }

    dotButtons.forEach((btn, i) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        update(i);
      });
    });

    // Touch / pointer swipe support
    let startX = 0;
    let dragging = false;
    container.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      dragging = true;
    });
    container.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      const diff = e.clientX - startX;
      if (Math.abs(diff) > 40) {
        update(diff < 0 ? current + 1 : current - 1);
      }
    });
    container.addEventListener('pointerleave', () => {
      dragging = false;
    });

    // Auto-advance every 4.5s
    setInterval(() => {
      update(current + 1);
    }, 4500);
  });
})();
