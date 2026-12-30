const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = String(new Date().getFullYear());

const industryDetails = {
  manufacturing: {
    title: "Manufacturing & industrial plants",
    summary: "Production and process facilities where electrical distribution supports day-to-day operations.",
    examples: [
      "Assembly and production plants",
      "Process manufacturing facilities and workshops",
      "Plant substations, motor control centres, and electrical rooms",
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

document.querySelector("#enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  developmentDialog.showModal();
});
