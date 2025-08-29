(function () {
  const burger = document.querySelector(".topbar__burger");
  const menu = document.querySelector(".topbar__menu");

  function refreshAria(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  burger.addEventListener("click", () => {
    menu.classList.toggle("open");
    // on mobile, clone links into mobile-styled list for layout
    if (menu.classList.contains("open")) {
      // if not already mobile list, add it
      if (!document.querySelector(".topbar__links.mobile")) {
        const links = document.querySelector(".topbar__links");
        const mobileList = links.cloneNode(true);
        mobileList.classList.add("mobile");
        mobileList.style.display = "flex";
        // remove desktop variant if present inside menu
        menu.insertBefore(mobileList, menu.querySelector(".topbar__cta"));
      }
    } else {
      const mobileList = menu.querySelector(".topbar__links.mobile");
      if (mobileList) mobileList.remove();
    }
    refreshAria(menu.classList.contains("open"));
  });

  // close menu if clicking outside (mobile)
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 840) {
      if (!menu.contains(e.target) && !burger.contains(e.target)) {
        if (menu.classList.contains("open")) {
          menu.classList.remove("open");
          const mobileList = menu.querySelector(".topbar__links.mobile");
          if (mobileList) mobileList.remove();
          refreshAria(false);
        }
      }
    }
  });

  // Ensure menu hidden on resize to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 840) {
      menu.classList.remove("open");
      const mobileList = menu.querySelector(".topbar__links.mobile");
      if (mobileList) mobileList.remove();
      refreshAria(false);
    }
  });
})();
