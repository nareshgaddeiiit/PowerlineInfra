const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const serviceGrid = document.querySelector(".service-grid");
const serviceCards = [...document.querySelectorAll(".service-card")];
const serviceFilterReset = document.querySelector(".service-filter-reset");
const serviceSwipeHint = document.querySelector(".service-swipe-hint");
const serviceCarousel = document.querySelector(".service-carousel-tools");
const serviceCarouselProgress = document.querySelector(".service-carousel-progress");
const serviceCarouselFill = serviceCarouselProgress.querySelector("span");
const serviceScrollButtons = [...document.querySelectorAll("[data-service-scroll]")];

function updateServiceCarouselControls() {
  const maxScroll = Math.max(0, serviceGrid.scrollWidth - serviceGrid.clientWidth);
  const progress = maxScroll === 0 ? 1 : Math.min(Math.max(serviceGrid.scrollLeft / maxScroll, 0), 1);
  serviceCarouselFill.style.transform = `scaleX(${progress})`;
  serviceCarouselProgress.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

  serviceScrollButtons.forEach((button) => {
    const direction = Number(button.dataset.serviceScroll);
    button.disabled = maxScroll <= 1 || (direction < 0
      ? serviceGrid.scrollLeft <= 1
      : serviceGrid.scrollLeft >= maxScroll - 1);
  });
}

function showService(serviceId) {
  const selectedService = document.getElementById(serviceId);
  if (!(selectedService instanceof HTMLElement) || !serviceCards.includes(selectedService)) {
    throw new Error(`Service navigation target not found: #${serviceId}`);
  }

  serviceCards.forEach((card) => {
    card.hidden = card !== selectedService;
  });
  serviceGrid.classList.add("is-filtered");
  serviceCarousel.classList.add("is-filtered");
  serviceGrid.scrollLeft = 0;
  serviceFilterReset.hidden = false;
  serviceSwipeHint.hidden = true;
  selectedService.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showAllServices() {
  serviceCards.forEach((card) => {
    card.hidden = false;
  });
  serviceGrid.classList.remove("is-filtered");
  serviceCarousel.classList.remove("is-filtered");
  serviceGrid.scrollLeft = 0;
  serviceFilterReset.hidden = true;
  serviceSwipeHint.hidden = false;
  updateServiceCarouselControls();
}

function syncServiceFilterWithLocation() {
  const selectedService = serviceCards.find((card) => `#${card.id}` === window.location.hash);
  if (selectedService) {
    showService(selectedService.id);
  } else {
    showAllServices();
  }
}

window.addEventListener("popstate", syncServiceFilterWithLocation);
if (serviceCards.some((card) => `#${card.id}` === window.location.hash)) {
  syncServiceFilterWithLocation();
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!(link instanceof HTMLAnchorElement) || !navigation.contains(link)) {
    return;
  }

  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  navigation.querySelectorAll(".nav-dropdown[open]").forEach((dropdown) => {
    dropdown.open = false;
  });

  if (link.dataset.service) {
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    showService(link.dataset.service);
    return;
  }

  if (link.hasAttribute("data-show-all-services")) {
    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    showAllServices();
    document.querySelector("#services").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (link.dataset.industry) {
    event.preventDefault();
    const industryButton = document.getElementById(link.hash.slice(1));
    if (!(industryButton instanceof HTMLButtonElement)) {
      throw new Error(`Industry navigation target not found: ${link.hash}`);
    }

    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    industryButton.scrollIntoView({ behavior: "smooth", block: "center" });
    industryButton.click();
  }
});

serviceFilterReset.addEventListener("click", () => {
  if (window.location.hash !== "#services") {
    window.history.pushState(null, "", "#services");
  }
  showAllServices();
  document.querySelector("#services").scrollIntoView({ behavior: "smooth", block: "start" });
});

serviceGrid.addEventListener("scroll", updateServiceCarouselControls, { passive: true });
window.addEventListener("resize", updateServiceCarouselControls);
serviceCarousel.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-service-scroll]") : null;
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const firstService = serviceCards.find((card) => !card.hidden);
  if (!firstService) {
    return;
  }

  const gap = Number.parseFloat(window.getComputedStyle(serviceGrid).columnGap) || 0;
  serviceGrid.scrollBy({
    left: Number(button.dataset.serviceScroll) * (firstService.getBoundingClientRect().width + gap),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
});
updateServiceCarouselControls();

document.querySelector("#year").textContent = String(new Date().getFullYear());

const industryDetails = {
  manufacturing: {
    title: "Manufacturing & industrial plants",
    summary: "Production and process facilities where electrical distribution supports day-to-day operations.",
    examples: [
      "Assembly and production plants",
      "Process manufacturing facilities and workshops",
      "Plant substations, motor control centres, and electrical rooms",
      "Motor-control centres and plant distribution boards",
    ],
    focus: [
      "Thermography of accessible panels, switchgear, and connections",
      "Preventive maintenance checks and agreed electrical testing",
      "HT line or infrastructure support for project work",
    ],
  },
  commercial: {
    title: "Commercial complexes",
    summary: "Large buildings and mixed-use sites with electrical systems serving tenants, occupants, and shared facilities.",
    examples: [
      "Office towers and business parks",
      "Shopping centres and mixed-use developments",
      "Building electrical rooms and backup-power areas",
      "Electrical rooms serving HVAC, lifts, and backup power",
    ],
    focus: [
      "Thermal checks of accessible electrical distribution equipment",
      "Condition reviews and maintenance planning",
      "Electrical audit or testing scope agreed for the facility",
    ],
  },
  utilities: {
    title: "Power utilities",
    summary: "Utility infrastructure and operating environments where coordinated electrical field work is essential.",
    examples: [
      "Substations and switching facilities",
      "Transmission and distribution installations",
      "Utility operations and maintenance facilities",
      "Protection, control, and metering equipment at grid facilities",
    ],
    focus: [
      "HT line stringing, erection, and infrastructure activities",
      "Commissioning coordination within the agreed project scope",
      "Condition checks of accessible electrical assets",
    ],
  },
  renewable: {
    title: "Solar & renewable energy",
    summary: "Generation sites and their electrical infrastructure, from plant-level equipment to grid interconnection points.",
    examples: [
      "Utility-scale solar farms",
      "Inverter and transformer stations",
      "Plant switchyards, feeders, and interconnection equipment",
      "Wind generation and collector-substation equipment",
    ],
    focus: [
      "Thermal checks of accessible electrical connections and equipment",
      "Preventive maintenance or condition-monitoring checks",
      "HT infrastructure support for site or interconnection projects",
    ],
  },
  datacentres: {
    title: "Data centres & critical facilities",
    summary: "Facilities where power distribution and supporting electrical systems are central to continuous operations.",
    examples: [
      "Data halls and server facilities",
      "UPS, battery, and backup-power rooms",
      "HT/LT switchgear and electrical distribution areas",
      "Cooling-plant electrical distribution and mechanical systems",
    ],
    focus: [
      "Thermography of accessible switchgear, panels, and connections",
      "Agreed electrical testing and preventive maintenance reviews",
      "Power-quality or condition-monitoring assessment scope",
    ],
  },
};

const industryDialog = document.querySelector("#industry-dialog");
const industryDialogTitle = document.querySelector("#industry-dialog-title");
const industryDialogSummary = document.querySelector("#industry-dialog-summary");
const industryList = document.querySelector(".industry-list");
const industryPreview = document.querySelector("#industry-preview");

function showIndustryDetails(detail, titleId, summaryId, examplesId, focusId) {
  document.querySelector(`#${titleId}`).textContent = detail.title;
  document.querySelector(`#${summaryId}`).textContent = detail.summary;

  for (const [listId, items] of [
    [examplesId, detail.examples],
    [focusId, detail.focus],
  ]) {
    const list = document.querySelector(`#${listId}`);
    list.replaceChildren(...items.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
  }
}

document.querySelectorAll(".industry-row").forEach((button) => {
  const showPreview = () => {
    const detail = industryDetails[button.dataset.industry];
    showIndustryDetails(
      detail,
      "industry-preview-title",
      "industry-preview-summary",
      "industry-preview-examples",
      "industry-preview-focus",
    );
    industryPreview.hidden = false;
  };

  button.addEventListener("pointerenter", showPreview);
  button.addEventListener("focus", showPreview);
  button.addEventListener("click", () => {
    const detail = industryDetails[button.dataset.industry];
    showIndustryDetails(
      detail,
      industryDialogTitle.id,
      industryDialogSummary.id,
      "industry-examples",
      "industry-focus",
    );
    industryDialog.showModal();
  });
});

industryList.addEventListener("pointerleave", () => {
  if (!industryList.contains(document.activeElement)) {
    industryPreview.hidden = true;
  }
});
industryList.addEventListener("focusout", (event) => {
  if (!industryList.contains(event.relatedTarget)) {
    industryPreview.hidden = true;
  }
});

industryDialog.querySelector(".industry-dialog-close").addEventListener("click", () => {
  industryDialog.close();
});
industryDialog.querySelector(".industry-dialog-cta").addEventListener("click", () => {
  industryDialog.close();
});
industryDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    industryDialog.close();
  }
});

const developmentDialog = document.querySelector("#development-dialog");
const clientsDialog = document.querySelector("#clients-dialog");

document.querySelector("[data-open-clients]").addEventListener("click", (event) => {
  event.preventDefault();
  clientsDialog.showModal();
});

document.querySelectorAll(".nav-cta").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    developmentDialog.showModal();
  });
});

developmentDialog.querySelector(".development-dialog-close").addEventListener("click", () => {
  developmentDialog.close();
});
developmentDialog.querySelector(".development-dialog-done").addEventListener("click", () => {
  developmentDialog.close();
});

clientsDialog.querySelector(".development-dialog-close").addEventListener("click", () => {
  clientsDialog.close();
});
clientsDialog.querySelector(".development-dialog-done").addEventListener("click", () => {
  clientsDialog.close();
});

document.querySelector("#enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  developmentDialog.showModal();
});
