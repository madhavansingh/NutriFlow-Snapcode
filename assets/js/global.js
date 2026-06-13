/* ============================================================
   GLOBAL PORTAL SYSTEM — NutriFlow Platform Cohesion
   ============================================================ */

// Mock Data Source for Search, Activity Layer, and Recommendations
const globalMockData = {
  meals: [
    { name: "Paneer Tikka Salad", url: "meal-discovery.html?search=paneer", category: "Low Carb", goal: "muscle-gain", macros: "390 kcal | P: 24g | C: 8g | F: 22g" },
    { name: "Egg White Toast", url: "meal-discovery.html?search=egg", category: "High Protein", goal: "weight-loss", macros: "320 kcal | P: 18g | C: 25g | F: 14g" },
    { name: "Mediterranean Chickpea Salad", url: "meal-discovery.html?search=chickpea", category: "Vegetarian", goal: "weight-loss", macros: "320 kcal | P: 12g | C: 40g | F: 8g" },
    { name: "Grilled Herb Chicken Quinoa", url: "meal-discovery.html?search=quinoa", category: "Balanced", goal: "athletic-performance", macros: "480 kcal | P: 45g | C: 30g | F: 12g" },
    { name: "Avocado Tofu Grain Bowl", url: "meal-discovery.html?search=tofu", category: "Vegan", goal: "healthy-living", macros: "410 kcal | P: 18g | C: 45g | F: 15g" },
    { name: "Zucchini Noodle Basil Pesto", url: "meal-discovery.html?search=zucchini", category: "Low Carb", goal: "weight-loss", macros: "280 kcal | P: 10g | C: 15g | F: 22g" }
  ],
  products: [
    { name: "NutriFlow Ultra Whey Isolate", url: "marketplace.html?id=1", category: "Protein", price: "₹2,499", score: "9.8" },
    { name: "NutriFlow Micronized Creatine", url: "marketplace.html?id=2", category: "Strength", price: "₹999", score: "9.6" },
    { name: "High Protein Almond Muesli", url: "marketplace.html?id=3", category: "Breakfast", price: "₹599", score: "9.2" },
    { name: "Omega-3 Wild Fish Oil", url: "marketplace.html?id=4", category: "Supplements", price: "₹899", score: "9.5" },
    { name: "Clean Organic Peanut Butter", url: "marketplace.html?id=5", category: "Nut Butter", price: "₹499", score: "9.4" },
    { name: "Keto Protein Fudge Bar", url: "marketplace.html?id=6", category: "Snacks", price: "₹180", score: "9.0" }
  ],
  actions: [
    { name: "Go to Dashboard", url: "dashboard.html", shortcut: "G D" },
    { name: "Discover Healthy Meals", url: "meal-discovery.html", shortcut: "G M" },
    { name: "AI Planner Wizard", url: "planner.html", shortcut: "G P" },
    { name: "Browse Smart Marketplace", url: "marketplace.html", shortcut: "G S" },
    { name: "View My Wellness Profile", url: "profile.html", shortcut: "G U" },
    { name: "AI Nutrition Intelligence", url: "nutrition-intelligence.html", shortcut: "G I" },
    { name: "Go to Landing Page", url: "index.html", shortcut: "G H" },
    { name: "Clear Local Storage (Reset Demo)", action: "reset", shortcut: "Ctrl+Shift+R" }
  ],
  liveActivities: [
    "<strong>Rohan from Pune</strong> logged a 3.2L water target 💧",
    "<strong>Priya from Bangalore</strong> achieved a 7-day consistency streak! 🔥",
    "<strong>Amit from Delhi</strong> saved Grilled Herb Chicken to his plan 🍗",
    "<strong>Sneha from Mumbai</strong> added Whey Isolate to comparison matrix ⇄",
    "<strong>Karan from Chennai</strong> unlocked achievement 'Goal Crusher' 🏆",
    "<strong>Ananya from Kolkata</strong> log-swapped Breakfast Oats for Avocado Bowl 🥑",
    "<strong>New AI recommendations</strong> updated for Weight Loss profiles 🤖",
    "<strong>NutriFlow Coach</strong> added a weekly hydration insight report 📈"
  ],
  rotatingInsights: [
    "Eating 35g of fiber daily reduces sugar cravings by up to 40% over two weeks.",
    "Consuming fast-digesting protein within 45 minutes of workouts boosts protein synthesis rates.",
    "Hydration directly impacts metabolism. 500ml of cold water can raise metabolic rate by 30% for 40 mins.",
    "Replacing refined oils with extra virgin olive oil decreases inflammatory marker CRP by 20%.",
    "Magnesium intake before sleep increases delta wave activity, improving overall deep sleep depth."
  ]
};

// Initial Notification Logs
const defaultNotifications = [
  { id: 1, icon: "🤖", title: "AI Supplements Calibrated", desc: "Based on your Muscle Gain goal, your custom stack (Whey + Creatine) has been added to recommendations.", time: "Just Now", unread: true },
  { id: 2, icon: "🔥", title: "7-Day Streak Achieved!", desc: "Consistency alert! You have logged all meals for 7 consecutive days. +150 Wellness Score points.", time: "1 hour ago", unread: true },
  { id: 3, icon: "💧", title: "Hydration Target Met", desc: "Fantastic! You tracked 3.5 Liters of water today. Body fluid balance is optimal.", time: "4 hours ago", unread: false },
  { id: 4, icon: "📈", title: "Weekly Progress Report", desc: "Your weekly body fat percent drops by 0.4% this week. Keep up the high protein splits!", time: "Yesterday", unread: false }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. INITIALIZE MEMORY & DEMO LAYER
  initMemory();

  // 2. INJECT DOM LAYOUTS (BACKDROP, SKELETON TRANSITIONS, COMMAND PALETTE, NOTIFICATIONS)
  injectGlobalDOM();

  // 3. ATTACH EVENTS & MECHANICS
  initTransitions();
  initCommandPalette();
  initNotificationCenter();
  initLiveToaster();
  initSkeletonReveal();
  initDynamicUpdates();
  initLandingPageAdapt();
});

// Landing Page Adaptive Returning-User Experience
function initLandingPageAdapt() {
  const isLandingPage = window.location.pathname.endsWith("index.html") || window.location.pathname === "/" || window.location.pathname.endsWith("Sagar-Gaire/") || window.location.pathname === "";
  if (isLandingPage) {
    const stored = localStorage.getItem("nutriflow_user");
    if (stored) {
      const user = JSON.parse(stored);
      if (user && user.name && user.name !== "Guest" && user.name !== "Madhavan Singh") {
        // Adapt onboarding CTAs
        const ctas = document.querySelectorAll('a[href="onboarding.html"]');
        ctas.forEach(cta => {
          cta.setAttribute("href", "dashboard.html");
          const text1 = cta.querySelector(".text-1");
          const text2 = cta.querySelector(".text-2");
          if (text1) text1.innerText = "Continue to Dashboard";
          if (text2) text2.innerText = "Continue to Dashboard";
        });
        
        // Greets returning user in the hero banner
        const heroText = document.querySelector(".hero-text");
        if (heroText) {
          heroText.innerHTML = `Welcome back, <strong>${user.name}</strong>! Your customized plan is active. Keep tracking your ${user.goal.split('-').join(' ')} goal on your dashboard.`;
        }
      }
    }
  }
}

// MEMORY LAYER
function initMemory() {
  if (!localStorage.getItem("nutriflow_user")) {
    // Demo Mode default pre-populated data
    const demoUser = {
      name: "Madhavan Singh",
      goal: "muscle-gain",
      lifestyle: "working-professional",
      focus: "nutrition"
    };
    localStorage.setItem("nutriflow_user", JSON.stringify(demoUser));
  }
  
  if (!localStorage.getItem("nutriflow_saved_meals")) {
    localStorage.setItem("nutriflow_saved_meals", JSON.stringify([2, 5])); // Pre-save Mediterranean Chickpea and Salmon Sweet Potato Mash
  }
  
  if (!localStorage.getItem("nutriflow_wishlist_products")) {
    localStorage.setItem("nutriflow_wishlist_products", JSON.stringify([1, 2])); // Pre-save Whey and Creatine
  }

  if (!localStorage.getItem("nutriflow_notifications")) {
    localStorage.setItem("nutriflow_notifications", JSON.stringify(defaultNotifications));
  }
}

// DYNAMIC INJECTION
function injectGlobalDOM() {
  // Append Transition Overlay
  const trans = document.createElement("div");
  trans.className = "page-trans-overlay";
  trans.id = "pageTrans";
  document.body.appendChild(trans);
  
  // Appends backdrop
  const back = document.createElement("div");
  back.className = "notif-backdrop";
  back.id = "notifBackdrop";
  document.body.appendChild(back);

  // Append Notification Drawer
  const drawer = document.createElement("div");
  drawer.className = "notif-drawer";
  drawer.id = "notifDrawer";
  drawer.innerHTML = `
    <div class="notif-hdr">
      <h3>Notifications</h3>
      <button class="notif-clear-btn" onclick="clearAllNotifications()">Clear All</button>
    </div>
    <div class="notif-list" id="notifList"></div>
  `;
  document.body.appendChild(drawer);

  // Append Command Palette Overlay
  const cmd = document.createElement("div");
  cmd.className = "cmd-overlay";
  cmd.id = "cmdPalette";
  cmd.innerHTML = `
    <div class="cmd-box">
      <div class="cmd-input-wrap">
        <span class="cmd-icon">⌘</span>
        <input type="text" class="cmd-input" id="cmdInput" placeholder="Search meals, supplements, actions or type command..." autocomplete="off">
      </div>
      <div class="cmd-results" id="cmdResults"></div>
      <div class="cmd-footer">
        <span><kbd>▲▼</kbd> Navigate</span>
        <span><kbd>Enter</kbd> Select</span>
        <span><kbd>ESC</kbd> Close</span>
      </div>
    </div>
  `;
  document.body.appendChild(cmd);

  // Append Toaster Wrap
  const toaster = document.createElement("div");
  toaster.className = "live-toaster-wrap";
  toaster.id = "liveToaster";
  document.body.appendChild(toaster);

  // Dynamic Bell Injector into Header Nav list
  const dur = document.querySelector(".dur");
  const dnav = document.querySelector(".dnav");
  const headerWrap = document.querySelector(".dh .wrap") || document.querySelector("header .container");
  
  if (headerWrap) {
    const bellBtn = document.createElement("button");
    bellBtn.className = "notif-bell-btn";
    bellBtn.id = "notifBellBtn";
    bellBtn.title = "View notifications";
    bellBtn.innerHTML = `🔔<span class="notif-badge" id="notifBadge" style="display:none">0</span>`;
    
    // Inject near profile initials/widgets
    if (dur) {
      dur.insertBefore(bellBtn, dur.firstChild);
    } else if (dnav) {
      dnav.appendChild(bellBtn);
    } else {
      // Index page / standard headers
      const target = headerWrap.querySelector(".navbar-list") || headerWrap;
      const li = document.createElement("li");
      li.className = "navbar-item";
      li.style.display = "flex";
      li.style.alignItems = "center";
      li.style.justifyContent = "center";
      li.appendChild(bellBtn);
      target.appendChild(li);
    }

    // Dynamic Hamburger Menu Injector for Mobile
    let ham = headerWrap.querySelector(".ham");
    if (!ham) {
      ham = document.createElement("button");
      ham.className = "ham";
      ham.setAttribute("aria-label", "Toggle navigation");
      ham.innerHTML = "<span></span><span></span><span></span>";
      if (dur) {
        dur.appendChild(ham);
      } else {
        headerWrap.appendChild(ham);
      }
    } else {
      // Clear page-specific inline click logic to prevent double bindings
      ham.removeAttribute("onclick");
    }

    // Click handler for mobile navigation
    ham.onclick = (e) => {
      e.stopPropagation();
      const activeNav = headerWrap.querySelector(".dnav");
      if (activeNav) {
        activeNav.classList.toggle("mobile-active");
        ham.classList.toggle("active");
      }
    };

    // Close menu when clicking outside or clicking any nav link
    document.addEventListener("click", (e) => {
      const activeNav = headerWrap.querySelector(".dnav");
      if (activeNav && activeNav.classList.contains("mobile-active")) {
        if (!activeNav.contains(e.target) && !ham.contains(e.target)) {
          activeNav.classList.remove("mobile-active");
          ham.classList.remove("active");
        }
      }
    });
  }
}

// PREMIUM SUCCESS DELIGHT TOASTER
function showSuccessToast(title, body) {
  const toaster = document.getElementById("liveToaster");
  if (!toaster) return;

  const toast = document.createElement("div");
  toast.className = "live-toast active";
  toast.style.borderColor = "rgba(16, 185, 129, 0.4)";
  toast.style.background = "rgba(10, 25, 18, 0.95)";
  toast.style.transform = "translateX(0)";
  toast.style.opacity = "1";
  toast.innerHTML = `
    <div style="width: 20px; height: 20px; border-radius: 50%; background: #10B981; display: flex; align-items: center; justify-content: center; color: #000; font-size: 1.1rem; font-weight: bold; flex-shrink: 0;">✓</div>
    <div class="live-toast-content">
      <strong>${title}</strong>
      <div style="font-size:1.15rem; color:rgba(255,255,255,0.7); margin-top:2px;">${body}</div>
    </div>
    <button class="live-toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  toaster.appendChild(toast);

  if (window.gsap) {
    gsap.fromTo(toast, 
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: "back.out(1.2)" }
    );
  }

  setTimeout(() => {
    if (window.gsap) {
      gsap.to(toast, {
        x: -50,
        opacity: 0,
        duration: 0.4,
        onComplete: () => toast.remove()
      });
    } else {
      toast.remove();
    }
  }, 5000);
}

// TRANSITIONS LAYER
function initTransitions() {
  const trans = document.getElementById("pageTrans");
  if (!trans) return;

  // Fade in on load
  setTimeout(() => {
    trans.classList.remove("active");
  }, 100);

  // Listen to links for smooth fade out
  document.addEventListener("click", e => {
    const link = e.target.closest("a");
    if (!link) return;
    
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:") || link.getAttribute("target") === "_blank") {
      return;
    }

    // Exclude links inside command palette to prevent double overrides
    if (link.closest(".cmd-box")) return;

    e.preventDefault();
    trans.classList.add("active");
    setTimeout(() => {
      window.location.href = href;
    }, 350);
  });
}

// SKELETON RENDER MECHANICS
function initSkeletonReveal() {
  const skeletons = document.querySelectorAll(".sk-loading");
  if (skeletons.length === 0) return;

  // Emulate loading sequence
  setTimeout(() => {
    // Use GSAP if available, otherwise CSS fallback
    if (window.gsap) {
      gsap.to(skeletons, {
        opacity: 0,
        duration: 0.25,
        stagger: 0.05,
        onComplete: () => {
          skeletons.forEach(el => {
            el.classList.remove("sk-loading");
            el.style.opacity = 1;
            // Trigger CountUp or sub animations on elements
            const countNode = el.querySelector(".count-up");
            if (countNode) runCountUp(countNode);
          });
          
          // Custom page load reveals
          gsap.from(".fu", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
          });
        }
      });
    } else {
      skeletons.forEach(el => el.classList.remove("sk-loading"));
    }
  }, 650);
}

// COUNTUP REUSABLE RUNNER
function runCountUp(node) {
  const target = parseFloat(node.getAttribute("data-target") || node.innerText);
  if (isNaN(target)) return;
  const isPercent = node.innerText.includes("%");
  const isDays = node.innerText.includes("days") || node.innerText.includes("Day");
  const isKcal = node.innerText.includes("kcal");

  const obj = { val: 0 };
  if (window.gsap) {
    gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: () => {
        if (isPercent) {
          node.innerText = Math.round(obj.val) + "%";
        } else if (isDays) {
          node.innerHTML = Math.round(obj.val) + " <em>days</em>";
        } else if (isKcal) {
          node.innerText = Math.round(obj.val).toLocaleString() + " kcal";
        } else {
          node.innerText = Math.round(obj.val);
        }
      }
    });
  }
}

// COMMAND PALETTE MECHANICS
let selectedCmdIndex = 0;
function initCommandPalette() {
  const cmd = document.getElementById("cmdPalette");
  const input = document.getElementById("cmdInput");
  
  if (!cmd || !input) return;

  // Shortcuts Listener
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleCommandPalette();
    }
    if (e.key === "Escape") {
      closeCommandPalette();
    }
  });

  input.addEventListener("input", () => {
    renderCommandResults(input.value);
  });

  // Navigate through results
  input.addEventListener("keydown", e => {
    const items = document.querySelectorAll(".cmd-item");
    if (items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
      updateCmdSelection(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
      updateCmdSelection(items);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const active = items[selectedCmdIndex];
      if (active) active.click();
    }
  });
  
  // Close on backdrop click
  cmd.addEventListener("click", e => {
    if (e.target === cmd) closeCommandPalette();
  });

  // Hotkey navigation sequence
  let keysPressed = {};
  document.addEventListener("keydown", e => {
    keysPressed[e.key.toUpperCase()] = true;
    if (keysPressed["G"] && keysPressed["D"]) { e.preventDefault(); navigateTo("dashboard.html"); }
    if (keysPressed["G"] && keysPressed["M"]) { e.preventDefault(); navigateTo("meal-discovery.html"); }
    if (keysPressed["G"] && keysPressed["P"]) { e.preventDefault(); navigateTo("planner.html"); }
    if (keysPressed["G"] && keysPressed["S"]) { e.preventDefault(); navigateTo("marketplace.html"); }
    if (keysPressed["G"] && keysPressed["U"]) { e.preventDefault(); navigateTo("profile.html"); }
    if (keysPressed["G"] && keysPressed["I"]) { e.preventDefault(); navigateTo("nutrition-intelligence.html"); }
    if (keysPressed["G"] && keysPressed["H"]) { e.preventDefault(); navigateTo("index.html"); }
  });
  document.addEventListener("keyup", e => {
    delete keysPressed[e.key.toUpperCase()];
  });
}

function toggleCommandPalette() {
  const cmd = document.getElementById("cmdPalette");
  const input = document.getElementById("cmdInput");
  if (!cmd) return;

  if (cmd.classList.contains("active")) {
    closeCommandPalette();
  } else {
    cmd.classList.add("active");
    input.value = "";
    selectedCmdIndex = 0;
    renderCommandResults("");
    setTimeout(() => input.focus(), 150);
  }
}

function closeCommandPalette() {
  const cmd = document.getElementById("cmdPalette");
  if (cmd) cmd.classList.remove("active");
}

function updateCmdSelection(items) {
  items.forEach((item, idx) => {
    if (idx === selectedCmdIndex) {
      item.classList.add("selected");
      item.scrollIntoView({ block: "nearest" });
    } else {
      item.classList.remove("selected");
    }
  });
}

function renderCommandResults(query) {
  const resultsBox = document.getElementById("cmdResults");
  if (!resultsBox) return;

  resultsBox.innerHTML = "";
  const q = query.toLowerCase().trim();

  // 1. Match Actions
  const matchedActions = globalMockData.actions.filter(a => a.name.toLowerCase().includes(q));
  if (matchedActions.length > 0) {
    const title = document.createElement("div");
    title.className = "cmd-group-title";
    title.innerText = "Navigation & Actions";
    resultsBox.appendChild(title);

    matchedActions.forEach(a => {
      const row = document.createElement("div");
      row.className = "cmd-item";
      row.innerHTML = `
        <div class="cmd-item-left">
          <span class="cmd-item-icon">⚡</span>
          <span class="cmd-item-title">${a.name}</span>
        </div>
        ${a.shortcut ? `<span class="cmd-item-shortcut">${a.shortcut}</span>` : ""}
      `;
      row.onclick = () => {
        closeCommandPalette();
        if (a.action === "reset") {
          localStorage.clear();
          showToast("Memory reset! Reloading profile...");
          setTimeout(() => navigateTo("index.html"), 1000);
        } else {
          navigateTo(a.url);
        }
      };
      resultsBox.appendChild(row);
    });
  }

  // 2. Match Meals
  const matchedMeals = globalMockData.meals.filter(m => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q));
  if (matchedMeals.length > 0) {
    const title = document.createElement("div");
    title.className = "cmd-group-title";
    title.innerText = "Suggested Meals";
    resultsBox.appendChild(title);

    matchedMeals.forEach(m => {
      const row = document.createElement("div");
      row.className = "cmd-item";
      row.innerHTML = `
        <div class="cmd-item-left">
          <span class="cmd-item-icon">🥗</span>
          <div>
            <div class="cmd-item-title">${m.name}</div>
            <div style="font-size:1.1rem; color:rgba(255,255,255,0.4)">${m.macros}</div>
          </div>
        </div>
        <span class="cmd-item-badge">${m.category}</span>
      `;
      row.onclick = () => {
        closeCommandPalette();
        navigateTo(m.url);
      };
      resultsBox.appendChild(row);
    });
  }

  // 3. Match Products
  const matchedProds = globalMockData.products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if (matchedProds.length > 0) {
    const title = document.createElement("div");
    title.className = "cmd-group-title";
    title.innerText = "Marketplace Products";
    resultsBox.appendChild(title);

    matchedProds.forEach(p => {
      const row = document.createElement("div");
      row.className = "cmd-item";
      row.innerHTML = `
        <div class="cmd-item-left">
          <span class="cmd-item-icon">💊</span>
          <div>
            <div class="cmd-item-title">${p.name}</div>
            <div style="font-size:1.1rem; color:rgba(255,255,255,0.4)">Score: ${p.score} &middot; ${p.price}</div>
          </div>
        </div>
        <span class="cmd-item-badge">${p.category}</span>
      `;
      row.onclick = () => {
        closeCommandPalette();
        navigateTo(p.url);
      };
      resultsBox.appendChild(row);
    });
  }

  // Fallback empty search state
  if (resultsBox.childNodes.length === 0) {
    resultsBox.innerHTML = `
      <div class="empty-state" style="padding-block:20px;">
        <h4>No results found</h4>
        <p>Try searching for whey, creatine, salad, or oats.</p>
      </div>
    `;
  } else {
    // Select first result by default
    const items = document.querySelectorAll(".cmd-item");
    selectedCmdIndex = 0;
    updateCmdSelection(items);
  }
}

function navigateTo(url) {
  const trans = document.getElementById("pageTrans");
  if (trans) {
    trans.classList.add("active");
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  } else {
    window.location.href = url;
  }
}

// NOTIFICATION SYSTEM ENGINE
function initNotificationCenter() {
  const bell = document.getElementById("notifBellBtn");
  const drawer = document.getElementById("notifDrawer");
  const backdrop = document.getElementById("notifBackdrop");

  if (!bell || !drawer || !backdrop) return;

  bell.onclick = () => {
    if (drawer.classList.contains("active")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  backdrop.onclick = closeDrawer;

  renderNotifications();
}

function openDrawer() {
  document.getElementById("notifDrawer").classList.add("active");
  document.getElementById("notifBackdrop").classList.add("active");
  
  // Mark all unread as read after 1s
  setTimeout(() => {
    const logs = JSON.parse(localStorage.getItem("nutriflow_notifications") || "[]");
    let changed = false;
    logs.forEach(l => {
      if (l.unread) { l.unread = false; changed = true; }
    });
    if (changed) {
      localStorage.setItem("nutriflow_notifications", JSON.stringify(logs));
      renderNotifications();
    }
  }, 1200);
}

function closeDrawer() {
  document.getElementById("notifDrawer").classList.remove("active");
  document.getElementById("notifBackdrop").classList.remove("active");
}

function renderNotifications() {
  const list = document.getElementById("notifList");
  const badge = document.getElementById("notifBadge");
  if (!list || !badge) return;

  const logs = JSON.parse(localStorage.getItem("nutriflow_notifications") || "[]");
  const unreadCount = logs.filter(l => l.unread).length;

  if (unreadCount > 0) {
    badge.innerText = unreadCount;
    badge.style.display = "flex";
  } else {
    badge.style.display = "none";
  }

  list.innerHTML = "";

  if (logs.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <svg class="empty-state-svg" viewBox="0 0 24 24">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
        </svg>
        <h4>All caught up!</h4>
        <p>No new notifications right now. Check back later for AI coach insights.</p>
      </div>
    `;
    return;
  }

  logs.forEach(n => {
    const card = document.createElement("div");
    card.className = `notif-card ${n.unread ? 'unread' : ''}`;
    card.innerHTML = `
      <div class="notif-card-icon">${n.icon}</div>
      <div class="notif-card-content">
        <div class="notif-card-title">${n.title}</div>
        <div class="notif-card-desc">${n.desc}</div>
        <div class="notif-card-time">${n.time}</div>
      </div>
    `;
    list.appendChild(card);
  });
}

function clearAllNotifications() {
  localStorage.setItem("nutriflow_notifications", JSON.stringify([]));
  renderNotifications();
  showToast("Notifications cleared.");
}

function addNotification(icon, title, desc) {
  const logs = JSON.parse(localStorage.getItem("nutriflow_notifications") || "[]");
  logs.unshift({
    id: Date.now(),
    icon: icon,
    title: title,
    desc: desc,
    time: "Just Now",
    unread: true
  });
  localStorage.setItem("nutriflow_notifications", JSON.stringify(logs));
  renderNotifications();
}

// LIVE ACTIVITY ALERT LAYER
function initLiveToaster() {
  const toaster = document.getElementById("liveToaster");
  if (!toaster) return;

  // Pop a toast every 25 seconds
  setInterval(() => {
    const feed = globalMockData.liveActivities;
    const randomMsg = feed[Math.floor(Math.random() * feed.length)];
    showLiveToast(randomMsg);
  }, 25000);
  
  // Show initial warm greeting on landing page or dashboard
  setTimeout(() => {
    const user = JSON.parse(localStorage.getItem("nutriflow_user"));
    if (user && window.location.pathname.includes("dashboard.html")) {
      showLiveToast(`Welcome back <strong>${user.name}</strong>! Ready to hit your limits today?`);
    }
  }, 3000);
}

function showLiveToast(htmlContent) {
  const toaster = document.getElementById("liveToaster");
  if (!toaster) return;

  const toast = document.createElement("div");
  toast.className = "live-toast";
  toast.innerHTML = `
    <div class="live-toast-dot"></div>
    <div class="live-toast-content">${htmlContent}</div>
    <button class="live-toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  toaster.appendChild(toast);
  
  // Animate with GSAP if loaded
  if (window.gsap) {
    gsap.to(toast, {
      x: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
      onComplete: () => {
        toast.classList.add("active");
      }
    });
  } else {
    setTimeout(() => toast.classList.add("active"), 50);
  }

  // Remove toast after 6s
  setTimeout(() => {
    if (window.gsap) {
      gsap.to(toast, {
        x: -100,
        opacity: 0,
        duration: 0.5,
        onComplete: () => toast.remove()
      });
    } else {
      toast.classList.remove("active");
      setTimeout(() => toast.remove(), 400);
    }
  }, 6000);
}

function showToast(text) {
  showLiveToast(text);
}

// DYNAMIC INSIGHTS ENGINE
function initDynamicUpdates() {
  // Rotate Insights on dashboard
  const insightText = document.getElementById("coachInsightText");
  if (insightText) {
    const rotate = () => {
      const list = globalMockData.rotatingInsights;
      const select = list[Math.floor(Math.random() * list.length)];
      if (window.gsap) {
        gsap.to(insightText, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            insightText.innerText = select;
            gsap.to(insightText, { opacity: 1, duration: 0.3 });
          }
        });
      } else {
        insightText.innerText = select;
      }
    };
    setInterval(rotate, 45000); // Rotate every 45s
  }
}
