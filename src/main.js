// ============================================
// JOHNNY SANTA — Main Entry Point
// ============================================

import './styles/index.css';
import './styles/components.css';
import './styles/animations.css';

import { CONFIG, shortenAddress } from './utils/config.js';
import { copyToClipboard } from './utils/clipboard.js';
import { ScrollObserver } from './utils/scrollObserver.js';
import { SnowEffect } from './utils/snow.js';

// ============================================
// Initialize App
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initializeLinks();
  initializeCopyButtons();
  initializeFAQ();
  initializeLightbox();
  initializeCopyPack();
  initializeNaughtyMode();
  new SnowEffect('snow-container');
  new ScrollObserver();
  initializeMobileMenu();
  loadMemes();
});

// ============================================
// Populate Links & Content from Config
// ============================================
function initializeLinks() {
  const fullMint = CONFIG.mintAddress;
  const shortMint = shortenAddress(fullMint, 6);
  
  // Mint addresses
  document.getElementById('mint-address-full').textContent = fullMint;
  document.getElementById('mint-address-short').textContent = shortMint;
  document.getElementById('htb-mint-address').textContent = fullMint;
  document.getElementById('footer-mint').textContent = fullMint;
  document.getElementById('verified-mint').textContent = shortMint;
  
  // Pump.fun links
  const pumpLinks = [
    'header-buy-btn', 'hero-buy-btn', 'mobile-buy-btn', 'htb-buy-btn',
    'chart-pump-link', 'footer-pump-link', 'verified-pump', 'faq-pump-link'
  ];
  pumpLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.pumpfunUrl;
  });
  
  // Solscan links
  const solscanLinks = ['solscan-link', 'footer-solscan-link', 'verified-solscan', 'footer-verify-solscan'];
  solscanLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.solscanUrl;
  });
  
  // X links
  const xLinks = ['hero-x-btn', 'community-x-link', 'footer-x-link', 'verified-x'];
  xLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.xProfileUrl;
  });
  
  // Optional Telegram
  if (CONFIG.telegramUrl) {
    const tgLink = document.getElementById('community-telegram-link');
    if (tgLink) {
      tgLink.href = CONFIG.telegramUrl;
      tgLink.style.display = 'flex';
    }
  }
  
  // Optional Discord
  if (CONFIG.discordUrl) {
    const dcLink = document.getElementById('community-discord-link');
    if (dcLink) {
      dcLink.href = CONFIG.discordUrl;
      dcLink.style.display = 'flex';
    }
  }
  
  // Birdeye link
  const birdeyeLink = document.getElementById('chart-birdeye-link');
  if (birdeyeLink) {
    birdeyeLink.href = `https://birdeye.so/token/${CONFIG.mintAddress}?chain=solana`;
  }
  
  // Verified links text
  document.getElementById('verified-pump').textContent = 'pump.fun/...';
  document.getElementById('verified-x').textContent = CONFIG.xProfileUrl.replace('https://x.com/', '@');
}

// ============================================
// Copy Buttons
// ============================================
function initializeCopyButtons() {
  const copyButtons = [
    { id: 'copy-mint-btn', text: CONFIG.mintAddress, msg: 'Mint copied. Go be festive. 🎅' },
    { id: 'htb-copy-btn', text: CONFIG.mintAddress, msg: 'Mint copied. Now verify on Pump.fun!' },
    { id: 'footer-copy-mint', text: CONFIG.mintAddress, msg: 'Mint copied!' }
  ];
  
  copyButtons.forEach(({ id, text, msg }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => copyToClipboard(text, msg));
    }
  });
}

// ============================================
// FAQ Accordion
// ============================================
function initializeFAQ() {
  const faqItems = document.querySelectorAll('.faq__item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq__item--open');
      
      // Close all others
      faqItems.forEach(i => i.classList.remove('faq__item--open'));
      
      // Toggle current
      if (!isOpen) {
        item.classList.add('faq__item--open');
      }
    });
  });
}

// ============================================
// Meme Gallery & Lightbox
// ============================================
let currentMemeUrl = '';

function loadMemes() {
  const grid = document.getElementById('meme-grid');
  const placeholder = document.getElementById('memes-placeholder');
  
  // Placeholder memes for demo
  const demoMemes = [
    { id: 1, placeholder: true },
    { id: 2, placeholder: true },
    { id: 3, placeholder: true },
    { id: 4, placeholder: true },
    { id: 5, placeholder: true },
    { id: 6, placeholder: true },
  ];
  
  // Check for actual meme files
  // In production, replace with actual meme URLs from /public/memes/
  grid.innerHTML = demoMemes.map(meme => `
    <div class="meme-item" data-meme-id="${meme.id}">
      <div style="background: var(--color-coal); aspect-ratio: 1; display: flex; align-items: center; justify-content: center; font-size: 3rem;">
        🎅
      </div>
      <div class="meme-item__overlay">
        <div class="meme-item__actions">
          <button class="btn btn--secondary btn--small meme-download" style="flex: 1;">📥</button>
          <button class="btn btn--secondary btn--small meme-share" style="flex: 1;">𝕏</button>
        </div>
      </div>
    </div>
  `).join('');
  
  placeholder.style.display = 'none';
}

function initializeLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const closeBtn = document.getElementById('lightbox-close');
  const downloadBtn = document.getElementById('lightbox-download');
  const shareBtn = document.getElementById('lightbox-share');
  
  // Open lightbox on meme click
  document.addEventListener('click', (e) => {
    const memeItem = e.target.closest('.meme-item');
    if (memeItem && !e.target.closest('button')) {
      // For now, show placeholder
      lightboxImage.src = '';
      lightboxImage.alt = 'Johnny Santa Meme';
      lightbox.classList.add('lightbox--visible');
    }
  });
  
  // Close lightbox
  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('lightbox--visible');
  });
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('lightbox--visible');
    }
  });
  
  // Download
  downloadBtn.addEventListener('click', () => {
    if (currentMemeUrl) {
      const a = document.createElement('a');
      a.href = currentMemeUrl;
      a.download = 'johnny-santa-meme.png';
      a.click();
    }
  });
  
  // Share to X
  shareBtn.addEventListener('click', () => {
    const tweetText = encodeURIComponent(`${CONFIG.shareText.tweet}\n${CONFIG.pumpfunUrl}\n\n${CONFIG.shareText.hashtags}`);
    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
  });
}

// ============================================
// Copy Pack Modal
// ============================================
function initializeCopyPack() {
  const modal = document.getElementById('copy-pack-modal');
  const content = document.getElementById('copy-pack-content');
  const openBtn = document.getElementById('open-copy-pack');
  const closeBtn = document.getElementById('close-copy-pack');
  const copyBtn = document.getElementById('copy-pack-btn');
  
  const copyPackText = `🎅 JOHNNY SANTA ($SINTA)

${CONFIG.shareText.tweet}

🔗 Official Pump.fun: ${CONFIG.pumpfunUrl}
📋 Mint Address: ${CONFIG.mintAddress}
🌐 Website: ${CONFIG.siteUrl}
𝕏 Follow: ${CONFIG.xProfileUrl}

${CONFIG.shareText.hashtags}`;
  
  content.textContent = copyPackText;
  
  openBtn.addEventListener('click', () => {
    modal.classList.add('copy-pack-modal--visible');
  });
  
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('copy-pack-modal--visible');
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('copy-pack-modal--visible');
    }
  });
  
  copyBtn.addEventListener('click', () => {
    copyToClipboard(copyPackText, 'Copy pack copied! Now go spread the word 🎅');
    modal.classList.remove('copy-pack-modal--visible');
  });
}

// ============================================
// Naughty List Mode (Easter Egg)
// ============================================
function initializeNaughtyMode() {
  const toggle = document.getElementById('naughty-mode-toggle');
  
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('naughty-mode');
    
    if (document.body.classList.contains('naughty-mode')) {
      toggle.textContent = '🖤';
      import('./utils/toast.js').then(({ showToast }) => {
        showToast("Ho ho ho... You're on the naughty list now.", 'success');
      });
    } else {
      toggle.textContent = '🎄';
    }
  });
}

// ============================================
// Snow Effect
// ============================================
// ============================================
// Snow Effect (Canvas)
// ============================================
// Logic moved to src/utils/snow.js for performance


// ============================================
// Mobile Menu
// ============================================
function initializeMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('mobile-nav--open');
      toggle.textContent = mobileNav.classList.contains('mobile-nav--open') ? '✕' : '☰';
    });
    
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('mobile-nav--open');
        toggle.textContent = '☰';
      });
    });
  }
}
