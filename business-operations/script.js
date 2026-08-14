var owl = $(".testimonial-carousel");

owl.owlCarousel({
  loop: true,
  margin: 24,
  nav: false,
  dots: false,
  responsive: {
    0: { items: 1 },
    576: { items: 2 },
    992: { items: 3 },
    1200: { items: 4 },
  },
});

$(".arrow-btn-next").click(function () {
  owl.trigger("next.owl.carousel");
});

$(".arrow-btn-prev").click(function () {
  owl.trigger("prev.owl.carousel");
});

// logo
$(document).ready(function () {
  $(".partner-carousel").owlCarousel({
    loop: true,
    margin: 40,
    nav: false,
    dots: false,

    autoplay: true,
    autoplayTimeout: 1,
    autoplaySpeed: 4000,
    smartSpeed: 4000,
    slideTransition: "linear",
    autoplayHoverPause: false,

    responsive: {
      0: {
        items: 2,
      },
      576: {
        items: 3,
      },
      768: {
        items: 4,
      },
      992: {
        items: 5,
      },
      1200: {
        items: 6,
      },
    },
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const footerMap = document.querySelector(".footer-map");

  if (!footerMap) {
    return;
  }

  const points = footerMap.querySelectorAll(".service-point");
  const locations = footerMap.querySelectorAll(".location-box");
  const lines = footerMap.querySelectorAll(".locator-line");

  function activateLocation(locationName) {
    points.forEach(function (point) {
      point.classList.remove("active");
    });

    locations.forEach(function (location) {
      location.classList.remove("active");
    });

    lines.forEach(function (line) {
      line.style.display = "none";
    });

    const selectedPoint = footerMap.querySelector(
      '.service-point[data-location="' + locationName + '"]',
    );

    if (selectedPoint) {
      selectedPoint.classList.add("active");
    }

    const selectedLocation = footerMap.querySelector(
      '.location-box[data-location-box="' + locationName + '"]',
    );

    if (selectedLocation) {
      selectedLocation.classList.add("active");
    }

    const selectedLine = footerMap.querySelector("." + locationName + "-line");

    if (selectedLine) {
      selectedLine.style.display = "block";
    }
  }

  points.forEach(function (point) {
    const locationName = point.dataset.location;

    point.addEventListener("click", function () {
      activateLocation(locationName);
    });

    // Hover
    point.addEventListener("mouseenter", function () {
      activateLocation(locationName);
    });
  });

  activateLocation("usa");
});
