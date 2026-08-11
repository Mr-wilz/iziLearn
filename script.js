// Run this script only after the DOM has fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Select all feature items and navigation buttons
  const items = document.querySelectorAll(".feature-item");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  let itemsPerPage; // Number of items to display per page (depends on screen size)
  let currentPage = 0; // Tracks which page is currently being shown

  // Define a media query for large screens (min-width: 768px)
  const largeScreenQuery = window.matchMedia("(min-width: 768px)");

  /**
   * Decide how many items to display per page
   * - Large screens: show 6 items
   * - Small screens: show 4 items
   */
  function updateItemsPerPage() {
    if (largeScreenQuery.matches) {
      itemsPerPage = 6;
    } else {
      itemsPerPage = 4;
    }
  }

  /**
   * Display the items for the given page
   * - Hides all items first
   * - Only shows items that belong to the current page
   */
  function showPage(page) {
    const startIndex = page * itemsPerPage; // First item index for the page
    const endIndex = startIndex + itemsPerPage; // Last item index for the page

    items.forEach((item, index) => {
      if (index >= startIndex && index < endIndex) {
        item.classList.remove("hidden"); // Show item
      } else {
        item.classList.add("hidden"); // Hide item
      }
    });

    // Update navigation button states
    updateButtonStates();
  }

  /**
   * Enable/disable navigation buttons
   * - Disable "Previous" on the first page
   * - Disable "Next" on the last page
   */
  function updateButtonStates() {
    prevBtn.disabled = currentPage === 0;
    const totalPages = Math.ceil(items.length / itemsPerPage);
    nextBtn.disabled = currentPage === totalPages - 1;
  }

  /**
   * Event listener: go to the next page when "Next" button is clicked
   */
  nextBtn.addEventListener("click", () => {
    const totalPages = Math.ceil(items.length / itemsPerPage);
    if (currentPage < totalPages - 1) {
      currentPage++;
      showPage(currentPage);
    }
  });

  /**
   * Event listener: go to the previous page when "Previous" button is clicked
   */
  prevBtn.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--;
      showPage(currentPage);
    }
  });

  /**
   * Event listener: handle screen size changes
   * - Recalculate items per page
   * - Reset to the first page
   */
  largeScreenQuery.addEventListener("change", () => {
    updateItemsPerPage();
    currentPage = 0;
    showPage(currentPage);
  });

  // Initial setup when the page loads
  updateItemsPerPage();
  showPage(currentPage);

  const coursesLink = document.getElementById("courses-link");
  const coursesSection = document.getElementById("courses");

  coursesLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (
      coursesSection.style.display === "block" ||
      coursesSection.style.display === "flex" ||
      coursesSection.style.display === "grid"
    ) {
      coursesSection.style.display = "none";
    } else {
      coursesSection.style.display = "flex";
      updateSlider(); // ensure slider recalculates
      coursesSection.scrollIntoView({ behavior: "smooth" });
    }
  });


  const courseCards = document.querySelectorAll(".course-card");
  const preBtn = document.getElementById("prevCourseBtn");
  const nexBtn = document.getElementById("nextCourseBtn");

  let currentIndex = 0;
  const totalCards = courseCards.length;

  // This function updates the display of the course cards
  function updateSlider() {
    // Loop through all cards to set their classes
    courseCards.forEach((card, index) => {
      card.classList.remove("active", "prev", "next");

      if (index === currentIndex) {
        card.classList.add("active");
      } else if (index === (currentIndex - 1 + totalCards) % totalCards) {
        card.classList.add("prev");
      } else if (index === (currentIndex + 1) % totalCards) {
        card.classList.add("next");
      }
    });
  }

  // Event listener for the "Next" button
  nexBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalCards;
    updateSlider();
  });

  // Event listener for the "Previous" button
  preBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateSlider();
  });

  // Initial call to set up the slider on page load
  updateSlider();
});
