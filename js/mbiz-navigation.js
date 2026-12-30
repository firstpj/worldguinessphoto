
(function () {
  var pages = [
  ["modular-business.html", "Home"],
  ["modular-business.html#exportation", "Agro-Allied & Exportation"],
  ["mbiz-payment.html", "Make a Payment"],
  ["modular-business.html#contact-modular", "Contact"]
];


  var here = location.pathname.split("/").pop() || "modular-business.html";

  var links = pages.map(function (p) {
    var current = p[0] === here ? ' aria-current="page"' : "";
    return '<li><a href="' + p[0] + '"' + current + ">" + p[1] + "</a></li>";
  }).join("");

  document.getElementById("site-header").innerHTML =
    '<header class="site-header mbiz-header">' +
    '<div class="tagline-bar">One Team. Many Experts. Shared Success.</div>' +
    '<div class="container">' +
    '<a class="brand mbiz-brand" href="modular-business.html">' +
    '<img class="mbiz-logo" src="images/mbiz-logo.png" alt="MBIZ logo">' +
    '<div><strong>MODULAR BUSINESS</strong><span>MBIZ | Business Support & Development</span></div>' +
    '</a>' +
    '<button class="menu-toggle" id="menu-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="main-nav">&#9776;</button>' +
    '<nav class="nav" id="main-nav" aria-label="MBIZ navigation"><ul>' +
    links + '</ul></nav></div></header>';

  document.getElementById("site-footer").innerHTML =
    '<footer class="site-footer mbiz-footer"><div class="container">' +
    '<div class="grid">' +
    '<div><h3>MODULAR BUSINESS DEPARTMENT</h3><p>Equipping entrepreneurs. Supporting business growth.</p></div>' +
    '<div><h3>Explore</h3>' +
    pages.map(function (p) {
      return '<a href="' + p[0] + '">' + p[1] + '</a>';
    }).join("") +
    '</div>' +
    '<div><h3>Contact</h3>' +
    '<a href="tel:+2348138688252">+234 813 868 8252</a>' +
    '<a href="tel:+2349115192689">+234 911 519 2689</a>' +
    '<a href="tel:+2348083117248">+234 808 311 7248</a>' +
    '<p>Lagos State, Nigeria</p></div>' +
    '</div><p class="copy">&copy; 2026 Modular Business Department (MBIZ). All rights reserved.</p></div></footer>' +
    '<a class="whatsapp" href="https://wa.me/2348138688252" target="_blank" rel="noopener" aria-label="Chat with MBIZ on WhatsApp">&#128172;</a>';

  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.innerHTML = open ? "&#10005;" : "&#9776;";
  });
})();
