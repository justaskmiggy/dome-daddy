(function () {
  document.querySelectorAll(".hero-media img, .frame img").forEach(function (img) {
    function drop() {
      img.remove();
    }
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener("error", drop);
  });

  var nav = document.getElementById("nav");
  var navCheck = document.getElementById("nav-check");
  var form = document.getElementById("inquiry");
  var message = document.getElementById("message");
  var interest = document.getElementById("dome-interest");
  var error = document.getElementById("form-error");

  function onScroll() {
    if (!nav || window.__lockNav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (navCheck) {
    document.querySelectorAll(".nav-panel a").forEach(function (link) {
      link.addEventListener("click", function () {
        navCheck.checked = false;
      });
    });
  }

  document.querySelectorAll("[data-dome]").forEach(function (link) {
    link.addEventListener("click", function () {
      var dome = link.getAttribute("data-dome");
      if (interest) interest.textContent = "Asking about the " + dome + ".";
      if (message && !message.value.trim()) {
        message.value = "I'm interested in the " + dome + ".";
      }
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (!reduce && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (error) {
      error.hidden = true;
      error.textContent = "";
    }

    var data = new FormData(form);
    var arrive = String(data.get("arrive") || "");
    var depart = String(data.get("depart") || "");

    if (arrive && depart && depart < arrive) {
      if (error) {
        error.hidden = false;
        error.textContent = "Departure should be on or after the arrival date.";
      }
      return;
    }

    var lines = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Arrive: " + arrive,
      "Depart: " + depart,
      "Guests: " + data.get("guests"),
      "",
      String(data.get("message") || "").trim()
    ];

    var href =
      "mailto:justaskmiggy@gmail.com?subject=" +
      encodeURIComponent("Dome Daddy stay inquiry") +
      "&body=" +
      encodeURIComponent(lines.join("\n").trim());

    window.location.href = href;
  });
})();
