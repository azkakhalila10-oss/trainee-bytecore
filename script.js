// 0. Cyber Boot Preloader (otomatis hilang mulus pas halaman siap)
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => {
    preloader.classList.add("is-hidden");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 600);
  }, 850);
});

// 0.5 Smooth Cursor Glow mengikuti mouse
const cursorGlow = document.getElementById("cursor-glow");
if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    cursorGlow.style.opacity = "1";
  });

  window.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });

  function animateCursorGlow() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    cursorGlow.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
    requestAnimationFrame(animateCursorGlow);
  }
  animateCursorGlow();
}

// 1. Efek ketik otomatis di Hero
const texts = [
  "Build Skills. Decode Future",
  "Networking & Cyber Security",
  "UI/UX & Creative Tech",
  "Belajar Bareng Coremates",
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
  if (!typingElement) return;
  const currentText = texts[textIndex];

  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 42 : 88;

  if (!isDeleting && charIndex === currentText.length) {
    speed = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    speed = 360;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// 2. Animasi Network Nodes + Efek Klik Radar di Hero
const canvas = document.getElementById("network-canvas");
const heroSection = document.getElementById("home");

if (canvas && heroSection) {
  const ctx = canvas.getContext("2d");
  let nodes = [];
  let pulses = [];
  const mouse = { x: null, y: null, radius: 145 };

  function resizeCanvas() {
    const rect = heroSection.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const nodeCount = Math.min(
      60,
      Math.floor((canvas.width * canvas.height) / 13500),
    );
    nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        r: Math.random() * 2 + 1.2,
      });
    }
  }

  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  heroSection.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Klik di area hero memunculkan gelombang radar neon
  heroSection.addEventListener("click", (e) => {
    if (e.target.closest("a, button, input")) return;
    const rect = heroSection.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    pulses.push({ x: cx, y: cy, radius: 8, maxRadius: 170, alpha: 0.75 });

    nodes.forEach((n) => {
      const dx = n.x - cx;
      const dy = n.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 150) {
        n.vx += (dx / dist) * 1.1;
        n.vy += (dy / dist) * 1.1;
      }
    });
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function drawNetwork() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let p = pulses.length - 1; p >= 0; p--) {
      const pulse = pulses[p];
      pulse.radius += 3.5;
      pulse.alpha -= 0.018;

      if (pulse.alpha <= 0) {
        pulses.splice(p, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${pulse.alpha})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      a.vx *= 0.992;
      a.vy *= 0.992;
      if (Math.abs(a.vx) < 0.25) a.vx += (Math.random() - 0.5) * 0.08;
      if (Math.abs(a.vy) < 0.25) a.vy += (Math.random() - 0.5) * 0.08;

      if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
      if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 189, 248, 0.78)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 125) * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const dx = a.x - mouse.x;
        const dy = a.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / mouse.radius) * 0.55})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawNetwork);
  }

  drawNetwork();
}

// 3. Interactive Terminal di Hero (dengan chip tema & slogan)
const terminalBody = document.getElementById("terminal-body");
const terminalInput = document.getElementById("terminal-input");
const cmdChips = document.querySelectorAll(".cmd-chip");

const terminalResponses = {
  help: [
    "Command tersedia:",
    "  tentang  -> Info singkat Bytecore",
    "  tema     -> Tema resmi Bytecore",
    "  slogan   -> Slogan kebanggaan Coremates",
    "  status   -> Status rekrutmen trainee",
    "  join     -> Loncat ke tombol daftar WA",
    "  clear    -> Bersihkan layar terminal",
  ],
  tentang: [
    "BYTECORE adalah komunitas belajar IT bareng Coremates.",
    "Cocok buat pemula sampai yang pengen ngulik project bareng.",
  ],
  tema: [
    "THEME  : Cyber Corporate",
    "VIBES  : Futuristik, profesional, tapi tetap seru buat diskusi!",
  ],
  slogan: [
    'SLOGAN : "Build Skills. Decode Future."',
    "Siap upgrade skill bareng keluarga Bytecore!",
  ],
  status: [
    "STATUS : OPEN RECRUITMENT",
    "LOKASI : Bytecore Community",
    "ACTION : Ketik 'join' buat daftar via WhatsApp",
  ],
  join: ["Mengarahkan ke bagian pendaftaran WhatsApp..."],
};

function appendTermLine(text, className = "term-out") {
  const div = document.createElement("div");
  div.className = `${className} term-animate`;
  div.textContent = text;
  terminalBody.appendChild(div);
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function runCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd || !terminalBody) return;

  const line = document.createElement("div");
  line.className = "term-line term-animate";
  const promptSpan = document.createElement("span");
  promptSpan.className = "prompt";
  promptSpan.textContent = "$";
  const cmdSpan = document.createElement("span");
  cmdSpan.className = "cmd";
  cmdSpan.textContent = cmd;
  line.append(promptSpan, " ", cmdSpan);
  terminalBody.appendChild(line);

  if (cmd === "clear") {
    terminalBody.innerHTML = "";
    appendTermLine(
      "Layar dibersihkan. Ketik 'help' untuk daftar command.",
      "term-out",
    );
    return;
  }

  const reply = terminalResponses[cmd];
  if (reply) {
    reply.forEach((txt, idx) => {
      setTimeout(() => {
        appendTermLine(txt, "term-out");
      }, idx * 85);
    });
    if (cmd === "join") {
      setTimeout(() => {
        document
          .getElementById("daftar")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 350);
    }
  } else {
    appendTermLine(
      `command tidak dikenal: ${cmd}. Coba ketik 'help'.`,
      "term-out",
    );
  }

  terminalBody.scrollTop = terminalBody.scrollHeight;
}

if (terminalInput) {
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      runCommand(terminalInput.value);
      terminalInput.value = "";
    }
  });
}

cmdChips.forEach((chip) => {
  chip.addEventListener("click", () => runCommand(chip.dataset.cmd));
});

// 4. Kesan & Pesan Interactive Bot + Tombol Hapus Pesan
const STORAGE_KEY = "bytecore_kesan_pesan_v1";
const defaultMessages = [
  {
    nama: "Coremates 01",
    role: "Trainee",
    pesan:
      "Seru banget bisa belajar bareng di Bytecore, suasananya santai tapi ilmunya dapet banget!",
    waktu: "Default",
  },
  {
    nama: "Admin Bytecore",
    role: "Tim Inti",
    pesan:
      "Yuk tulis kesan, pesan, atau harapan kamu lewat Bytecore Bot di sebelah!",
    waktu: "Default",
  },
];

function loadMessages() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...defaultMessages];
  } catch {
    return [...defaultMessages];
  }
}

function saveMessages(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Abaikan jika browser memblokir localStorage
  }
}

let pesanList = loadMessages();
const livePesanList = document.getElementById("live-pesan-list");
const pesanCount = document.getElementById("pesan-count");
const botChatLog = document.getElementById("bot-chat-log");
const pesanForm = document.getElementById("pesan-form");

function addBotReply(text, variant = "") {
  if (!botChatLog) return;
  const bubble = document.createElement("div");
  bubble.className = variant ? `bot-bubble ${variant}` : "bot-bubble";

  const prefix = document.createElement("span");
  prefix.className = "bot-prefix";
  prefix.textContent = "[BOT]";

  bubble.append(prefix, ` ${text}`);
  botChatLog.appendChild(bubble);
  botChatLog.scrollTop = botChatLog.scrollHeight;
}

function deletePesan(index, cardElement) {
  const target = pesanList[index];
  if (!target) return;

  cardElement.classList.add("is-removing");
  setTimeout(() => {
    pesanList.splice(index, 1);
    saveMessages(pesanList);
    renderPesan();
    addBotReply(`Pesan dari ${target.nama} berhasil dihapus.`, "danger");
  }, 240);
}

function renderPesan(highlightFirst = false) {
  if (!livePesanList || !pesanCount) return;
  livePesanList.innerHTML = "";
  pesanCount.textContent = `${pesanList.length} pesan`;

  if (pesanList.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "pesan-empty";
    emptyBox.textContent =
      "> Belum ada pesan nih. Jadilah yang pertama nitip pesan lewat Bytecore Bot!";
    livePesanList.appendChild(emptyBox);
    return;
  }

  pesanList.forEach((item, index) => {
    const card = document.createElement("div");
    card.className =
      highlightFirst && index === 0 ? "pesan-item pesan-new" : "pesan-item";

    const meta = document.createElement("div");
    meta.className = "pesan-meta";

    const authorWrap = document.createElement("div");
    const author = document.createElement("span");
    author.className = "pesan-author";
    author.textContent = item.nama;

    const role = document.createElement("span");
    role.className = "pesan-role";
    role.textContent = item.role || "Coremates";

    authorWrap.append(author, role);

    const actions = document.createElement("div");
    actions.className = "pesan-actions";

    const time = document.createElement("span");
    time.className = "pesan-time";
    time.textContent = item.waktu;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-hapus-pesan";
    deleteBtn.textContent = "Hapus";
    deleteBtn.setAttribute("aria-label", `Hapus pesan dari ${item.nama}`);
    deleteBtn.addEventListener("click", () => deletePesan(index, card));

    actions.append(time, deleteBtn);
    meta.append(authorWrap, actions);

    const text = document.createElement("p");
    text.className = "pesan-text";
    text.textContent = `"${item.pesan}"`;

    card.append(meta, text);
    livePesanList.appendChild(card);
  });
}

if (pesanForm) {
  pesanForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const namaInput = document.getElementById("input-nama");
    const roleInput = document.getElementById("input-role");
    const pesanInput = document.getElementById("input-pesan");

    const nama = namaInput.value.trim();
    const role = roleInput.value.trim() || "Coremates";
    const pesan = pesanInput.value.trim();

    if (!nama || !pesan) return;

    const typingBubble = document.createElement("div");
    typingBubble.className = "bot-bubble bot-typing";
    typingBubble.innerHTML =
      '<span class="bot-prefix">[BOT]</span> Memproses pesanmu<span class="typing-dots">...</span>';
    botChatLog.appendChild(typingBubble);
    botChatLog.scrollTop = botChatLog.scrollHeight;

    pesanForm.reset();

    setTimeout(() => {
      typingBubble.remove();

      const now = new Date();
      const jam = String(now.getHours()).padStart(2, "0");
      const menit = String(now.getMinutes()).padStart(2, "0");

      const newEntry = {
        nama,
        role,
        pesan,
        waktu: `${jam}:${menit} WIB`,
      };

      pesanList.unshift(newEntry);
      saveMessages(pesanList);
      renderPesan(true);

      addBotReply(
        `Makasih ${nama}! Pesanmu udah berhasil direkam dan langsung muncul di papan sebelah.`,
        "success",
      );
    }, 550);
  });
}

renderPesan();

// 5. Spotlight glow + Efek 3D Tilt pada kartu
document.querySelectorAll(".card").forEach((card) => {
  const isTilt = card.classList.contains("tilt-card");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);

    if (isTilt) {
      const rotateY = (x / rect.width - 0.5) * 12;
      const rotateX = (y / rect.height - 0.5) * -12;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    }
  });

  if (isTilt) {
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }
});

// 6. Progress bar scroll + highlight menu navbar aktif
const progressBar = document.getElementById("progress-bar");
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
  }

  let current = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 130) {
      current = sec.id;
    }
  });

  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});

// 7. Scroll reveal multi-arah & animasi counter angka
let countersStarted = false;

function animateCounters() {
  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target);
    if (target <= 0) {
      counter.textContent = "0";
      return;
    }

    let current = 0;
    const step = Math.max(1, Math.ceil(target / 30));

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 35);
  });
}

const revealTargets = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-scale",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        if (entry.target.classList.contains("stats-strip")) {
          entry.target
            .querySelectorAll(".stagger-item")
            .forEach((item, idx) => {
              item.style.transitionDelay = `${idx * 110}ms`;
              item.classList.add("is-visible");
            });

          if (!countersStarted) {
            countersStarted = true;
            animateCounters();
          }
        }
      }
    });
  },
  { threshold: 0.16 },
);

revealTargets.forEach((el) => observer.observe(el));

// 8. Hamburger Menu untuk HP & Tablet
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  function closeMenu() {
    menuToggle.classList.remove("is-open");
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
  }

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi",
    );
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  // 9. Lightbox Zoom Foto Profil (Founder & Co-Founder)
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxName = document.getElementById("lightbox-name");
  const lightboxRole = document.getElementById("lightbox-role");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg) {
    function openLightbox(imgEl) {
      const card = imgEl.closest(".leader-card");
      const name = card?.querySelector("h3")?.textContent || imgEl.alt;
      const role = card?.querySelector(".card-tag")?.textContent || "";

      lightboxImg.src = imgEl.src;
      lightboxImg.alt = imgEl.alt;
      lightboxName.textContent = name;
      lightboxRole.textContent = role;

      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden"; // Kunci scroll halaman di belakang
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".leader-card .avatar-img").forEach((img) => {
      img.title = "Klik untuk perbesar foto";
      img.addEventListener("click", () => openLightbox(img));
    });

    lightboxClose?.addEventListener("click", closeLightbox);

    // Tutup kalau klik area gelap di luar kotak foto
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Tutup kalau tekan tombol Esc
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }
}
