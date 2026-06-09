const deck = document.querySelector("#deck");
const slides = Array.from(document.querySelectorAll(".slide"));
const progressDots = Array.from(document.querySelectorAll(".progress-dot"));
const currentSlideLabel = document.querySelector("#currentSlide");
const prevSlideButton = document.querySelector("#prevSlide");
const nextSlideButton = document.querySelector("#nextSlide");
const sourceDrawer = document.querySelector("#sourceDrawer");
const sourceBackdrop = document.querySelector("#sourceBackdrop");
const openSourcesButton = document.querySelector("#openSources");
const closeSourcesButton = document.querySelector("#closeSources");
const sourcePanels = Array.from(document.querySelectorAll(".source-panel"));
const drawerContext = document.querySelector("#drawerContext");
const comparisonButtons = Array.from(document.querySelectorAll(".comparison-tab"));
const timelineToggles = Array.from(document.querySelectorAll("[data-timeline-toggle]"));
const timelineDetails = Array.from(document.querySelectorAll(".timeline-detail"));

let currentIndex = 0;
let lastFocusedElement = null;

function clampSlideIndex(index) {
  return Math.max(0, Math.min(index, slides.length - 1));
}

function formatSlideNumber(index) {
  return String(index + 1).padStart(2, "0");
}

function getClosestSlideIndex() {
  const deckTop = deck?.getBoundingClientRect().top || 0;

  return slides.reduce(
    (best, slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().top - deckTop);
      return distance < best.distance ? { index, distance } : best;
    },
    { index: currentIndex, distance: Number.POSITIVE_INFINITY }
  ).index;
}

function goToSlide(index) {
  const nextIndex = clampSlideIndex(index);
  deck.scrollTop = slides[nextIndex].offsetTop;
  updateActiveSlide(nextIndex);
}

function updateActiveSlide(index) {
  currentIndex = clampSlideIndex(index);

  if (currentSlideLabel) {
    currentSlideLabel.textContent = formatSlideNumber(currentIndex);
  }

  progressDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === currentIndex);
    dot.setAttribute("aria-current", dotIndex === currentIndex ? "step" : "false");
  });

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentIndex);
  });

  sourcePanels.forEach((panel) => {
    const isActive = Number(panel.dataset.sourceSlide) === currentIndex + 1;
    panel.classList.toggle("is-active", isActive);
  });

  if (drawerContext) {
    drawerContext.textContent = `Showing sources for slide ${currentIndex + 1} of ${slides.length}.`;
  }
}

function handleKeyboardNavigation(event) {
  const sourceIsOpen = sourceDrawer?.classList.contains("is-open");

  if (event.key === "Escape" && sourceIsOpen) {
    closeSourceDrawer();
    return;
  }

  if (sourceIsOpen) {
    return;
  }

  const nextKeys = ["ArrowDown", "ArrowRight", "PageDown", " "];
  const previousKeys = ["ArrowUp", "ArrowLeft", "PageUp"];

  if (nextKeys.includes(event.key)) {
    event.preventDefault();
    goToSlide(currentIndex + 1);
  }

  if (previousKeys.includes(event.key)) {
    event.preventDefault();
    goToSlide(currentIndex - 1);
  }
}

function openSourceDrawer() {
  if (!sourceDrawer || !sourceBackdrop) {
    return;
  }

  lastFocusedElement = document.activeElement;
  updateActiveSlide(getClosestSlideIndex());
  sourceDrawer.classList.add("is-open");
  sourceDrawer.setAttribute("aria-hidden", "false");
  sourceBackdrop.hidden = false;
  closeSourcesButton?.focus();
}

function closeSourceDrawer() {
  if (!sourceDrawer || !sourceBackdrop) {
    return;
  }

  sourceDrawer.classList.remove("is-open");
  sourceDrawer.setAttribute("aria-hidden", "true");
  sourceBackdrop.hidden = true;

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function setComparisonFocus(focus) {
  document.body.classList.toggle("focus-china", focus === "china");
  document.body.classList.toggle("focus-us", focus === "us");

  comparisonButtons.forEach((button) => {
    const isActive = button.dataset.comparison === focus;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function setTimelineDetail(toggle, expanded) {
  const timelineItem = toggle.closest(".timeline-item");
  const detail = timelineItem?.querySelector(".timeline-detail");

  if (!timelineItem || !detail) {
    return;
  }

  toggle.setAttribute("aria-expanded", String(expanded));
  timelineItem.classList.toggle("is-expanded", expanded);
  detail.hidden = !expanded;
}

function closeAllTimelineDetails(exceptToggle = null) {
  timelineToggles.forEach((toggle) => {
    if (toggle !== exceptToggle) {
      setTimelineDetail(toggle, false);
    }
  });
}

progressDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    goToSlide(Number(dot.dataset.targetSlide));
  });
});

prevSlideButton?.addEventListener("click", () => {
  goToSlide(currentIndex - 1);
});

nextSlideButton?.addEventListener("click", () => {
  goToSlide(currentIndex + 1);
});

openSourcesButton?.addEventListener("click", openSourceDrawer);
closeSourcesButton?.addEventListener("click", closeSourceDrawer);
sourceBackdrop?.addEventListener("click", closeSourceDrawer);

comparisonButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setComparisonFocus(button.dataset.comparison || "both");
  });
});

timelineToggles.forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    if (event.target.closest(".timeline-detail")) {
      return;
    }

    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    closeAllTimelineDetails(toggle);
    setTimelineDetail(toggle, !isExpanded);
  });

  toggle.addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    closeAllTimelineDetails(toggle);
    setTimelineDetail(toggle, !isExpanded);
  });
});

timelineDetails.forEach((detail) => {
  detail.addEventListener("click", (event) => {
    event.stopPropagation();
    const timelineItem = detail.closest(".timeline-item");

    if (timelineItem) {
      setTimelineDetail(timelineItem, false);
      timelineItem.focus();
    }
  });
});

document.addEventListener("keydown", handleKeyboardNavigation);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visibleEntry) {
        updateActiveSlide(slides.indexOf(visibleEntry.target));
      }
    },
    {
      root: deck,
      threshold: [0.52, 0.72],
    }
  );

  slides.forEach((slide) => observer.observe(slide));
} else {
  deck?.addEventListener("scroll", () => {
    updateActiveSlide(getClosestSlideIndex());
  });
}

updateActiveSlide(0);
setComparisonFocus("both");
