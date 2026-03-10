document.addEventListener("DOMContentLoaded", () => {
  // Mobile Sidebar Functionality
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const sidebarWrapper = document.getElementById("sidebarWrapper");
  const closeBtnSidebar = document.getElementById("closeBtnSidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  if (mobileMenuBtn && sidebarWrapper) {
    const toggleSidebar = () => {
      sidebarWrapper.classList.toggle("active");

      if (sidebarOverlay) sidebarOverlay.classList.toggle("active");
      mobileMenuBtn.classList.toggle("active");
    };

    mobileMenuBtn.addEventListener("click", toggleSidebar);
    if (closeBtnSidebar) closeBtnSidebar.addEventListener("click", toggleSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener("click", toggleSidebar);

    // Close sidebar when clicking a navigation link
    const navLinksList = document.querySelectorAll(".nav-links a");
    navLinksList.forEach(link => {
      link.addEventListener("click", () => {
        if (sidebarWrapper.classList.contains("active")) {
          toggleSidebar();
        }
      });
    });
  }

  const searchBtn = document.getElementById("searchBtn");
  const searchPopup = document.getElementById("searchPopup");

  if (searchBtn && searchPopup) {
    searchBtn.addEventListener("click", (event) => {
      event.stopPropagation(); // يمنع إخفاء النافذة فور الضغط على الأيقونة
      searchPopup.classList.toggle("show");
    });

    // عند الضغط في أي مكان خارج نافذة البحث: تخفيها
    document.addEventListener("click", (event) => {
      if (!searchPopup.contains(event.target) && !searchBtn.contains(event.target)) {
        searchPopup.classList.remove("show");
      }
    });
  }

  const userBtn = document.getElementById("userBtn");
  if (userBtn) {
    userBtn.addEventListener("click", () => {
      const isLoggedIn = localStorage.getItem("isLoggedIn");

      if (isLoggedIn === "true") {
        window.location.href = "dashboard.html"; // إلى لوحة التحكم
      } else {
        window.location.href = "login.html"; // إلى صفحة تسجيل الدخول
      }
    });
  }

  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      window.location.href = "cart.html";
    });
  }

  const favoriteBtn = document.getElementById("favoriteBtn");
  if (favoriteBtn) {
    favoriteBtn.addEventListener("click", function () {
      window.location.href = "wishlist.html";
    });
  }
});

// دالة البحث
function performSearch() {
  const query = document.getElementById("searchInput").value;
  if (query.trim() !== '') {
    alert("تم البحث عن: " + query);
    // يمكنك هنا إضافة كود التوجيه لصفحة نتائج البحث، مثال:
    // window.location.href = 'search.html?q=' + encodeURIComponent(query);
  } else {
    alert('يرجى كتابة كلمة للبحث عنها');
  }
}



// إظهار النافذة عند الضغط على الزر
const openPopup = document.getElementById("openPopup");
if (openPopup) {
  openPopup.addEventListener("click", function () {
    document.getElementById("popup").style.display = "flex";
  });
}

// إغلاق النافذة عند الضغط على زر ×
const closeBtn = document.getElementById("close");
if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    document.getElementById("popup").style.display = "none";
  });
}

// إغلاق النافذة عند الضغط خارج الصندوق
window.addEventListener("click", function (event) {
  var popup = document.getElementById("popup");
  if (popup && event.target === popup) {
    popup.style.display = "none";
  }
});







var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1.2, // Default for mobile to show next card partially
  centeredSlides: true,
  spaceBetween: 15,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    500: { slidesPerView: 2, centeredSlides: false, spaceBetween: 20 },
    768: { slidesPerView: 3, centeredSlides: false, spaceBetween: 20 },
    1024: { slidesPerView: 4, centeredSlides: false, spaceBetween: 20 },
    1280: { slidesPerView: 5, centeredSlides: false, spaceBetween: 20 },
  }
});


document.querySelectorAll('.star').forEach(starContainer => {
  const stars = starContainer.querySelectorAll('i');

  stars.forEach(star => {
    star.addEventListener('click', () => {
      let rating = star.getAttribute('data-value');

      stars.forEach(s => {
        s.classList.remove('active');
        if (s.getAttribute('data-value') <= rating) {
          s.classList.add('active');
        }
      });
    });
  });
});

