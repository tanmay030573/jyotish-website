/* ═══════════════════════════════════════════════════════════════
   JYOTISH VEDANT — SCRIPT.JS
   Moon Sign Zodiac Assistant — Complete JavaScript
   ═══════════════════════════════════════════════════════════════ */

// ─── 1. COSMIC BACKGROUND ──────────────────────────────────────
(function initCosmicBg() {
  const bg = document.getElementById('cosmicBg');
  if (!bg) return;

  // Stars
  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random()*100}%; left:${Math.random()*100}%;
      animation-delay:${Math.random()*3}s;
      animation-duration:${Math.random()*3+2}s;
    `;
    bg.appendChild(star);
  }

  // Mandala rings
  [300, 500, 700, 900].forEach((s, i) => {
    const ring = document.createElement('div');
    ring.className = 'mandala-ring';
    ring.style.cssText = `
      width:${s}px; height:${s}px;
      animation-duration:${100+i*40}s;
      animation-direction:${i%2 ? 'reverse' : 'normal'};
    `;
    bg.appendChild(ring);
  });
})();


// ─── 2. NAVIGATION ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function toggleMenu() {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
}

if (hamburger) {
  hamburger.addEventListener('click', toggleMenu);
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 100);
});


// ─── 3. SCROLL REVEAL ANIMATIONS ───────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});


// ─── 4. PANCHANG AUTO-UPDATE ────────────────────────────────────
(function updatePanchang() {
  const days = [
    'Ravivara (Sunday)', 'Somavara (Monday)', 'Mangalavara (Tuesday)',
    'Budhavara (Wednesday)', 'Guruvara (Thursday)', 
    'Shukravara (Friday)', 'Shanivara (Saturday)'
  ];
  const varaEl = document.getElementById('vara');
  if (varaEl) varaEl.textContent = days[new Date().getDay()];

  // Update date display
  const dateEl = document.getElementById('currentDate');
  if (dateEl) {
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('en-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }
})();


// ─── 5. QUARTERLY PREDICTION TABS ──────────────────────────────
function switchQuarter(btn) {
  document.querySelectorAll('.q-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  showToast(`📅 Viewing ${btn.textContent} Predictions`);
}


// ─── 6. PAYMENT GATEWAY ────────────────────────────────────────
let selectedPayMethod = null;

function selectPayment(method) {
  selectedPayMethod = method;
  const upiBox = document.getElementById('upiDetails');
  const bankBox = document.getElementById('bankDetails');
  const container = document.getElementById('paymentDetails');

  if (container) container.classList.add('show');

  // Highlight selected method
  document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
  event.currentTarget.classList.add('selected');

  if (method === 'bank') {
    if (upiBox) upiBox.style.display = 'none';
    if (bankBox) bankBox.style.display = 'block';
  } else {
    if (upiBox) upiBox.style.display = 'block';
    if (bankBox) bankBox.style.display = 'none';
  }
}

function submitBooking() {
  const name = document.getElementById('payName')?.value;
  const phone = document.getElementById('payPhone')?.value;
  const service = document.getElementById('payService')?.value;

  if (!name || !phone || !service) {
    showToast('🙏 Please fill Name, Phone & select Service', 'warning');
    return;
  }

  const serviceNames = {
    kundali: 'Janam Kundali',
    milan: 'Kundali Milan',
    career: 'Career Guidance',
    gemstone: 'Gemstone Recommendation',
    vastu: 'Vastu Consultation',
    remedies: 'Remedial Solutions'
  };

  showToast(`✅ Booking confirmed for ${serviceNames[service]}!`);
  
  // Simulate sending — in production, connect to backend
  console.log('Booking submitted:', { name, phone, service, method: selectedPayMethod });
}


// ─── 7. CONTACT FORM ───────────────────────────────────────────
function submitContact() {
  const name = document.getElementById('cName')?.value;
  const phone = document.getElementById('cPhone')?.value;

  if (!name || !phone) {
    showToast('🙏 Please provide Name and Phone Number', 'warning');
    return;
  }

  showToast('✅ Enquiry sent! We\'ll contact you shortly.');
  console.log('Contact submitted:', {
    name,
    phone,
    email: document.getElementById('cEmail')?.value,
    dob: document.getElementById('cDob')?.value,
    time: document.getElementById('cTime')?.value,
    place: document.getElementById('cPlace')?.value,
    message: document.getElementById('cMessage')?.value
  });
}


// ─── 8. BLOG SYSTEM ────────────────────────────────────────────
const BLOG_STORAGE_KEY = 'jyotishVedant_blogs';

// Load saved blogs
function loadBlogs() {
  try {
    return JSON.parse(localStorage.getItem(BLOG_STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

// Save blogs
function saveBlogs(blogs) {
  localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(blogs));
}

// Render blog posts into the grid
function renderBlogPosts() {
  const grid = document.getElementById('blogGrid');
  const list = document.getElementById('publishedList');
  if (!grid) return;

  const blogs = loadBlogs();
  
  // Default blogs if none exist
  const defaultBlogs = [
    {
      id: 'default-1',
      title: 'Understanding Your Moon Sign: The Key to Vedic Astrology',
      excerpt: 'In Vedic Astrology, your Moon Sign (Chandra Rashi) reveals your emotional nature, mind patterns, and destiny. Learn why it\'s more important than your Sun Sign...',
      category: 'Education',
      date: '2026-04-01',
      image: 'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f0?w=600&h=400&fit=crop'
    },
    {
      id: 'default-2',
      title: 'April 2026 Planetary Transit: Jupiter in Taurus — What It Means',
      excerpt: 'Jupiter\'s transit through Vrishabha Rashi brings expansion in finance and family matters. Discover how this 12-month transit affects each Moon Sign...',
      category: 'Transit',
      date: '2026-04-02',
      image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&h=400&fit=crop'
    },
    {
      id: 'default-3',
      title: 'Navaratna Gemstones: Which Stone Suits Your Kundali?',
      excerpt: 'The nine sacred gemstones correspond to nine planetary energies. Wearing the right Ratna can amplify beneficial planets and reduce malefic influences...',
      category: 'Remedies',
      date: '2026-03-28',
      image: 'https://images.unsplash.com/photo-1551122089-4e3e72477432?w=600&h=400&fit=crop'
    }
  ];

  const allBlogs = [...defaultBlogs, ...blogs];
  
  // Render cards
  grid.innerHTML = allBlogs.map(blog => `
    <article class="blog-card reveal visible">
      <img class="blog-card-image" src="${blog.image || 'https://images.unsplash.com/photo-1505506874110-6a7a69069a08?w=600&h=400&fit=crop'}" alt="${blog.title}" onerror="this.src='https://images.unsplash.com/photo-1505506874110-6a7a69069a08?w=600&h=400&fit=crop'">
      <div class="blog-card-body">
        <div class="blog-card-meta">
          <span>${formatDate(blog.date)}</span>
          <span class="blog-tag">${blog.category || 'General'}</span>
        </div>
        <h3 contenteditable="false">${blog.title}</h3>
        <p>${blog.excerpt}</p>
        <a href="#" class="blog-read-more" onclick="event.preventDefault()">Read Full Article</a>
      </div>
    </article>
  `).join('');

  // Render published list in editor
  if (list) {
    if (blogs.length === 0) {
      list.innerHTML = '<p style="color:var(--cream); opacity:0.5; text-align:center; padding:1rem;">No custom posts yet. Write your first blog above!</p>';
    } else {
      list.innerHTML = blogs.map((blog, i) => `
        <div class="published-post-item">
          <div>
            <h4>${blog.title}</h4>
            <span>${formatDate(blog.date)} · ${blog.category}</span>
          </div>
          <div class="post-actions">
            <button class="post-action-btn" onclick="editBlog(${i})">Edit</button>
            <button class="post-action-btn delete" onclick="deleteBlog(${i})">Delete</button>
          </div>
        </div>
      `).join('');
    }
  }
}

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  } catch (e) {
    return dateStr;
  }
}

function publishBlog() {
  const title = document.getElementById('blogTitle')?.value;
  const content = document.getElementById('blogContent')?.value;
  const category = document.getElementById('blogCategory')?.value;
  const imageUrl = document.getElementById('blogImage')?.value;

  if (!title || !content) {
    showToast('📝 Please add a title and content', 'warning');
    return;
  }

  const blogs = loadBlogs();
  const editIndex = document.getElementById('blogEditIndex')?.value;

  const blogPost = {
    id: 'user-' + Date.now(),
    title: title,
    excerpt: content.substring(0, 200) + (content.length > 200 ? '...' : ''),
    fullContent: content,
    category: category || 'General',
    date: new Date().toISOString().split('T')[0],
    image: imageUrl || ''
  };

  if (editIndex !== '' && editIndex !== undefined && editIndex !== null && !isNaN(editIndex)) {
    blogs[parseInt(editIndex)] = blogPost;
    showToast('✅ Blog post updated successfully!');
  } else {
    blogs.unshift(blogPost);
    showToast('✅ Blog post published successfully!');
  }

  saveBlogs(blogs);
  renderBlogPosts();
  clearBlogForm();
}

function editBlog(index) {
  const blogs = loadBlogs();
  const blog = blogs[index];
  if (!blog) return;

  document.getElementById('blogTitle').value = blog.title;
  document.getElementById('blogContent').value = blog.fullContent || blog.excerpt;
  document.getElementById('blogCategory').value = blog.category;
  document.getElementById('blogImage').value = blog.image || '';
  document.getElementById('blogEditIndex').value = index;

  document.getElementById('blogPublishBtn').textContent = '📝 Update Post';
  document.getElementById('blog').scrollIntoView({ behavior: 'smooth' });
  showToast('✏️ Editing: ' + blog.title);
}

function deleteBlog(index) {
  if (!confirm('Are you sure you want to delete this post?')) return;
  const blogs = loadBlogs();
  blogs.splice(index, 1);
  saveBlogs(blogs);
  renderBlogPosts();
  showToast('🗑️ Blog post deleted');
}

function clearBlogForm() {
  ['blogTitle', 'blogContent', 'blogImage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const catEl = document.getElementById('blogCategory');
  if (catEl) catEl.selectedIndex = 0;
  const idxEl = document.getElementById('blogEditIndex');
  if (idxEl) idxEl.value = '';
  const btn = document.getElementById('blogPublishBtn');
  if (btn) btn.textContent = '🚀 Publish Post';
}

// Blog toolbar formatting
function insertBlogText(before, after) {
  const textarea = document.getElementById('blogContent');
  if (!textarea) return;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const selected = textarea.value.substring(start, end);
  textarea.value = textarea.value.substring(0, start) + before + selected + after + textarea.value.substring(end);
  textarea.focus();
  textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
}


// ─── 9. EDIT MODE ───────────────────────────────────────────────
let editMode = false;
const CONTENT_STORAGE_KEY = 'jyotishVedant_content';

function toggleEditMode() {
  editMode = !editMode;
  document.body.classList.toggle('edit-mode-active', editMode);

  const btn = document.getElementById('editToggle');
  if (btn) btn.innerHTML = editMode ? '💾 Save & Exit Edit' : '✏️ Edit Mode';

  document.querySelectorAll('[contenteditable]').forEach(el => {
    el.contentEditable = editMode ? 'true' : 'false';
  });

  if (!editMode) {
    // Save all editable content
    const editables = document.querySelectorAll('[contenteditable]');
    const data = {};
    editables.forEach((el, i) => {
      data[`editable_${i}`] = el.innerHTML;
    });
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
    showToast('✅ All changes saved locally!');
  } else {
    showToast('✏️ Edit mode ON — click any text to edit');
  }
}

// Load saved content on page load
function loadSavedContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY));
    if (saved) {
      document.querySelectorAll('[contenteditable]').forEach((el, i) => {
        if (saved[`editable_${i}`]) el.innerHTML = saved[`editable_${i}`];
      });
    }
  } catch (e) {
    // Ignore errors
  }
}


// ─── 10. TOAST NOTIFICATIONS ────────────────────────────────────
function showToast(message, type = 'success') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  if (type === 'warning') {
    toast.style.background = 'var(--saffron-deep)';
  }

  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}


// ─── 11. SMOOTH SCROLL FOR RASHI ICONS ──────────────────────────
document.querySelectorAll('.rashi-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    const predictions = document.getElementById('predictions');
    if (predictions) predictions.scrollIntoView({ behavior: 'smooth' });
  });
});


// ─── 12. GALLERY LIGHTBOX (BASIC) ───────────────────────────────
document.querySelectorAll('.gallery-item:not(.video-item)').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:10000;
      background:rgba(0,0,0,0.92); display:flex;
      align-items:center; justify-content:center;
      cursor:pointer; animation: hero-fade-in 0.3s ease;
    `;
    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.style.cssText = 'max-width:90vw; max-height:90vh; border-radius:12px; border:2px solid #D4A843;';
    overlay.appendChild(bigImg);
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});


// ─── 13. INITIALIZE ON DOM READY ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadSavedContent();
  renderBlogPosts();
});
