/* =========================
   MENU CARDS
========================= */

const menuCards =
  document.querySelectorAll(".menu-card");

const searchInput =
  document.getElementById("searchInput");

const scrollTopBtn =
  document.getElementById("scrollTop");


/* =========================
   HEART BUTTONS
========================= */

document
  .querySelectorAll(".heart-btn")
  .forEach((button) => {

    button.addEventListener(
      "click",
      (event) => {

        /* Prevent anything else from happening */
        event.stopPropagation();

        const heart =
          button.querySelector(".fa-heart");

        heart.classList.toggle("fa-regular");
        heart.classList.toggle("fa-solid");

      }
    );

  });


/* =========================
   SEARCH
========================= */

searchInput.addEventListener(
  "input",
  () => {

    const searchValue =
      searchInput.value
        .toLowerCase()
        .trim();


    menuCards.forEach(
      (card) => {

        const itemName =
          (
            card.dataset.name || ""
          ).toLowerCase();

        const itemDescription =
          (
            card.dataset.description || ""
          ).toLowerCase();


        const matchesSearch =
          itemName.includes(searchValue) ||
          itemDescription.includes(searchValue);


        card.style.display =
          matchesSearch
            ? "block"
            : "none";

      }
    );

  }
);


/* =========================
   SCROLL TO TOP
========================= */

scrollTopBtn.addEventListener(
  "click",
  () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }
);


/* =========================
   SHOW / HIDE UP BUTTON
========================= */

function updateScrollButton() {

  if (window.scrollY > 500) {

    scrollTopBtn.style.display =
      "block";

  } else {

    scrollTopBtn.style.display =
      "none";

  }

}


window.addEventListener(
  "scroll",
  updateScrollButton
);


updateScrollButton();