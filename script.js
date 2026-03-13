// sayfanın temasını değiştirmek için
const darkBtn = document.getElementById("darkModeBtn");
const body = document.body;

const kaydedilenTema = localStorage.getItem("tema");
if (kaydedilenTema === "dark") {
  body.classList.add("dark");
  darkBtn.textContent = "☀️";
}

darkBtn.addEventListener("click", function () {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    darkBtn.textContent = "☀️";
    localStorage.setItem("tema", "dark");
  } else {
    darkBtn.textContent = "🌙";
    localStorage.setItem("tema", "light");
  }
});

// hamburger menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function () {
  navMenu.classList.toggle("acik");
});

// bir linke tıklanınca menüyü kapat
const navLinkler = document.querySelectorAll(".nav-link");
navLinkler.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("acik");
  });
});

// aktif navbar linki

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
  let scrollPozisyon = window.scrollY + 100;

  sections.forEach(function (section) {
    let sectionUst = section.offsetTop;
    let sectionYukseklik = section.offsetHeight;
    let sectionId = section.getAttribute("id");

    if (
      scrollPozisyon >= sectionUst &&
      scrollPozisyon < sectionUst + sectionYukseklik
    ) {
      navLinkler.forEach(function (link) {
        link.classList.remove("aktif");
      });

      let aktifLink = document.querySelector(
        '.nav-link[href="#' + sectionId + '"]',
      );
      if (aktifLink) {
        aktifLink.classList.add("aktif");
      }
    }
  });
});

// SMOOTH SCROLL
navLinkler.forEach(function (link) {
  link.addEventListener("click", function (e) {
    let href = this.getAttribute("href");

    if (href.startsWith("#")) {
      e.preventDefault();

      let hedef = document.querySelector(href);
      if (hedef) {
        let navYukseklik = document.getElementById("navbar").offsetHeight;
        let konumu =
          hedef.getBoundingClientRect().top + window.scrollY - navYukseklik;

        window.scrollTo({
          top: konumu,
          behavior: "smooth",
        });
      }
    }
  });
});

// sayfanın herhangi bir yerine tıklanınca kartları kapat
document.addEventListener("click", function (e) {
  if (!e.target.closest(".project-card")) {
    projeKartlar.forEach(function (k) {
      k.classList.remove("acik");
    });
  }
});

// yukarı çıkma butonu
const yukariBtn = document.getElementById("yukariBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    yukariBtn.classList.add("gorunur");
  } else {
    yukariBtn.classList.remove("gorunur");
  }
});

yukariBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
