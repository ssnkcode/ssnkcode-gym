const state = {
  plan: "3x",
  day: "dia1",
  routine: "r1",
  search: "",
  group: "all"
};

const planSelector = document.getElementById("planSelector");
const planSummary = document.getElementById("planSummary");
const routineTabs = document.getElementById("routineTabs");
const dayTabs = document.getElementById("dayTabs");
const routineHead = document.getElementById("routineHead");
const exerciseGroups = document.getElementById("exerciseGroups");
const exerciseSearch = document.getElementById("exerciseSearch");
const exerciseSearchClear = document.getElementById("exerciseSearchClear");
const groupFilter = document.getElementById("groupFilter");
const filterCount = document.getElementById("filterCount");

function normalizeText(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const GROUP_CATEGORIES = [
  "Pecho",
  "Hombros",
  "Espalda",
  "Bíceps",
  "Tríceps",
  "Pierna Frontal",
  "Pierna Trasera",
  "Glúteos",
  "Gemelos",
  "Abs"
];

function getGroupCategories(name) {
  const normalized = normalizeText(name);
  const categories = [];
  const add = (category) => {
    if (!categories.includes(category)) categories.push(category);
  };

  if (normalized.includes("pecho") || normalized.includes("pectoral")) add("Pecho");
  if (normalized.includes("hombro")) add("Hombros");
  if (normalized.includes("espalda")) add("Espalda");
  if (normalized.includes("biceps")) add("Bíceps");
  if (normalized.includes("triceps")) add("Tríceps");
  if (
    normalized.includes("pierna frontal") ||
    normalized.includes("piernas delanteras") ||
    normalized.includes("aductores") ||
    normalized.includes("cuadriceps")
  ) {
    add("Pierna Frontal");
  }
  if (normalized.includes("pierna trasera") || normalized.includes("femoral")) add("Pierna Trasera");
  if (normalized.includes("gluteo")) add("Glúteos");
  if (normalized.includes("gemelo")) add("Gemelos");
  if (normalized.includes("abs") || normalized.includes("abdominal")) add("Abs");
  if (!categories.length) add(name);

  return categories;
}

const CATALOG_EXERCISES = (() => {
  const entries = [];
  Object.values(DAYS).forEach((dayInfo) => {
    const dayRoutines = ROUTINES[dayInfo.id];
    if (!dayRoutines) return;
    Object.values(dayRoutines.routines).forEach((routine) => {
      routine.groups.forEach((group) => {
        const categories = getGroupCategories(group.name);
        group.exercises.forEach((id) => {
          const exercise = EXERCISES[id];
          if (!exercise) return;
          entries.push({
            dayId: dayInfo.id,
            dayName: dayInfo.name,
            routineId: routine.id,
            routineName: routine.name,
            routineIcon: routine.icon,
            groupName: group.name,
            categories,
            exercise
          });
        });
      });
    });
  });
  return entries;
})();

function clearFilterState() {
  state.search = "";
  state.group = "all";
  exerciseSearch.value = "";
  exerciseSearchClear.classList.remove("visible");
}

function isFiltering() {
  return state.search.trim() !== "" || state.group !== "all";
}

function initState() {
  const params = new URLSearchParams(window.location.search);
  const planId = params.get("plan");
  const dayId = params.get("dia");
  const routineId = params.get("rutina");

  state.plan = PLANS[planId] ? planId : "3x";
  state.day = ROUTINES[dayId] ? dayId : "dia1";
  state.routine = ROUTINES[state.day].routines[routineId] ? routineId : "r1";
}

function syncUrl() {
  const params = new URLSearchParams();
  params.set("plan", state.plan);
  params.set("dia", state.day);
  params.set("rutina", state.routine);
  try {
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  } catch (error) {
    return;
  }
}

function renderPlanSelector() {
  planSelector.innerHTML = "";
  Object.values(PLANS).forEach((plan) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `plan-card${plan.id === state.plan ? " active" : ""}`;
    button.dataset.plan = plan.id;
    button.innerHTML = `
      <span class="plan-check"><i class="fas fa-circle-check"></i></span>
      <div class="plan-name">${plan.short}</div>
      <div class="plan-passes">${plan.passes}<small>pases/mes</small></div>
      <div class="plan-days">${plan.description}</div>
    `;
    button.addEventListener("click", () => {
      state.plan = plan.id;
      renderAll();
    });
    planSelector.appendChild(button);
  });
}

function renderPlanSummary() {
  const plan = PLANS[state.plan];
  planSummary.innerHTML = `
    <span><i class="fas fa-ticket"></i> <strong>${plan.passes} pases</strong> al mes</span>
    <span><i class="fas fa-calendar-check"></i> <strong>${plan.weekly}</strong> entrenamientos por semana</span>
    <span><i class="fas fa-layer-group"></i> 7 días + PLUS disponibles</span>
  `;
}

function renderDayTabs() {
  dayTabs.innerHTML = "";
  Object.values(DAYS).forEach((day) => {
    const isPlus = day.id === "plus";
    const button = document.createElement("button");
    button.type = "button";
    button.className = `day-tab${day.id === state.day ? " active" : ""}${isPlus ? " plus-tab" : ""}`;
    button.innerHTML = `<i class="fas ${isPlus ? "fa-star" : "fa-calendar-day"}"></i><span>${day.short}</span>`;
    button.addEventListener("click", () => {
      state.day = day.id;
      state.routine = "r1";
      clearFilterState();
      renderAll();
    });
    dayTabs.appendChild(button);
  });
}

function renderRoutineTabs() {
  const day = ROUTINES[state.day];
  routineTabs.innerHTML = "";
  Object.values(day.routines).forEach((routine) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `routine-tab${routine.id === state.routine ? " active" : ""}`;
    button.innerHTML = `<i class="fas ${routine.icon}"></i><span>${routine.name}</span>`;
    button.addEventListener("click", () => {
      state.routine = routine.id;
      clearFilterState();
      renderAll();
    });
    routineTabs.appendChild(button);
  });
}

function renderRoutineHead() {
  const dayInfo = DAYS[state.day];
  const routine = ROUTINES[state.day].routines[state.routine];
  const plan = PLANS[state.plan];
  const total = routine.groups.reduce((sum, group) => sum + group.exercises.length, 0);
  const focus = routine.groups.map((group) => group.name).join(" · ");

  routineHead.innerHTML = `
    <div class="routine-head-icon"><i class="fas ${routine.icon}"></i></div>
    <div class="routine-head-copy">
      <h2 class="routine-head-title">${dayInfo.name} · ${routine.name}</h2>
      <p class="routine-head-sub">${focus}</p>
    </div>
    <div class="routine-head-meta">
      <div><strong>${routine.groups.length}</strong> grupos · <strong>${total}</strong> ejercicios</div>
      <div>Plan ${plan.short} · ${plan.passes} pases al mes</div>
    </div>
  `;
}

function groupIcon(name) {
  const normalized = name.toLowerCase();
  if (normalized.includes("abs")) return "fa-shield-halved";
  if (normalized.includes("espalda")) return "fa-child-reaching";
  if (normalized.includes("pierna") || normalized.includes("gemelo") || normalized.includes("glúteo") || normalized.includes("gluteo")) return "fa-person-walking";
  if (normalized.includes("hombro")) return "fa-arrows-up-down";
  if (normalized.includes("pecho") || normalized.includes("pectoral")) return "fa-hand-fist";
  return "fa-dumbbell";
}

function createExerciseCard(exercise, groupName, context = null) {
  const dayId = context ? context.dayId : state.day;
  const routineId = context ? context.routineId : state.routine;
  const dayLabel = context ? context.dayName : DAYS[state.day].short;
  const routineName = context ? context.routineName : ROUTINES[state.day].routines[state.routine].name;
  const card = document.createElement("article");
  card.className = "exercise-card";
  const videoUrl = `video.html?plan=${encodeURIComponent(state.plan)}&dia=${encodeURIComponent(dayId)}&rutina=${encodeURIComponent(routineId)}&ejercicio=${encodeURIComponent(exercise.id)}`;
  const visual = exercise.image
    ? `<div class="exercise-image"><img src="${exercise.image}" alt="${exercise.name}"></div>`
    : `<div class="exercise-icon"><i class="fas ${exercise.icon}"></i></div>`;
  card.innerHTML = `
    <div class="exercise-top">
      ${visual}
      <div>
        <h3 class="exercise-name">${exercise.name}</h3>
        <span class="exercise-muscle">${groupName}</span>
      </div>
    </div>
    <div class="exercise-tags">
      <span class="tag"><i class="fas fa-calendar-day"></i>${dayLabel}</span>
      <span class="tag"><i class="fas fa-dumbbell"></i>${routineName}</span>
    </div>
    <a class="play-row" href="${videoUrl}" aria-label="Reproducir video de ${exercise.name}">
      <span class="play-btn"><i class="fas fa-play"></i></span>
      <span class="play-text">REPRODUCE</span>
    </a>
  `;
  return card;
}

function updateFilterCount(shown, total) {
  filterCount.textContent = isFiltering()
    ? `${shown} ejercicios encontrados`
    : `${total} ejercicios`;
}

function renderGroupFilter() {
  groupFilter.innerHTML = "";
  const options = [{ name: "all", label: "Todos" }].concat(
    GROUP_CATEGORIES.map((name) => ({ name, label: name }))
  );

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `group-chip${option.name === state.group ? " active" : ""}`;
    button.textContent = option.label;
    button.addEventListener("click", () => {
      state.group = option.name;
      renderGroupFilter();
      renderExercises();
    });
    groupFilter.appendChild(button);
  });
}

function resetFilters(focusSearch = false) {
  clearFilterState();
  renderGroupFilter();
  renderExercises();
  if (focusSearch) exerciseSearch.focus();
}

function appendFilterEmptyState() {
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.innerHTML = `
    <i class="fas fa-magnifying-glass"></i>
    <p>No encontramos ejercicios con ese filtro.</p>
  `;

  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.className = "filter-reset";
  resetButton.innerHTML = `<i class="fas fa-rotate-left"></i> Limpiar filtros`;
  resetButton.addEventListener("click", () => resetFilters(true));

  empty.appendChild(resetButton);
  exerciseGroups.appendChild(empty);
}

function getFilteredCatalogEntries() {
  const terms = normalizeText(state.search.trim()).split(/\s+/).filter(Boolean);

  return CATALOG_EXERCISES.filter((entry) => {
    if (state.group !== "all" && !entry.categories.includes(state.group)) return false;
    if (!terms.length) return true;

    const haystack = normalizeText(
      [
        entry.exercise.name,
        entry.groupName,
        ...entry.categories,
        entry.routineName,
        entry.dayName
      ].join(" ")
    );
    return terms.every((term) => haystack.includes(term));
  });
}

function renderSearchResults() {
  const entries = getFilteredCatalogEntries();
  updateFilterCount(entries.length, CATALOG_EXERCISES.length);

  if (!entries.length) {
    appendFilterEmptyState();
    return;
  }

  const grouped = new Map();
  entries.forEach((entry) => {
    const key = `${entry.dayId}|${entry.routineId}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(entry);
  });

  grouped.forEach((items) => {
    const first = items[0];
    const section = document.createElement("section");
    section.className = "muscle-group";

    const head = document.createElement("div");
    head.className = "muscle-group-head";
    head.innerHTML = `
      <h3 class="muscle-group-title">
        <i class="fas ${first.routineIcon}"></i>
        ${first.dayName} · ${first.routineName}
      </h3>
      <span class="muscle-group-count">${items.length} ejercicios</span>
    `;

    const grid = document.createElement("div");
    grid.className = "exercise-grid";
    items.forEach((entry) => {
      grid.appendChild(createExerciseCard(entry.exercise, entry.groupName, entry));
    });

    section.appendChild(head);
    section.appendChild(grid);
    exerciseGroups.appendChild(section);
  });
}

function renderExercises() {
  exerciseGroups.innerHTML = "";

  if (isFiltering()) {
    renderSearchResults();
    return;
  }

  const routine = ROUTINES[state.day].routines[state.routine];
  const total = routine.groups.reduce((sum, group) => sum + group.exercises.length, 0);

  if (!routine.groups.length) {
    updateFilterCount(0, 0);
    exerciseGroups.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-circle-info"></i>
        <p>No hay ejercicios cargados para esta rutina.</p>
      </div>
    `;
    return;
  }

  routine.groups.forEach((group) => {
    const exercises = group.exercises.map((id) => EXERCISES[id]).filter(Boolean);
    if (!exercises.length) return;

    const section = document.createElement("section");
    section.className = "muscle-group";

    const head = document.createElement("div");
    head.className = "muscle-group-head";
    head.innerHTML = `
      <h3 class="muscle-group-title">
        <i class="fas ${groupIcon(group.name)}"></i>
        ${group.name}
      </h3>
      <span class="muscle-group-count">${exercises.length} ejercicios</span>
    `;

    const grid = document.createElement("div");
    grid.className = "exercise-grid";
    exercises.forEach((exercise) => {
      grid.appendChild(createExerciseCard(exercise, group.name));
    });

    section.appendChild(head);
    section.appendChild(grid);
    exerciseGroups.appendChild(section);
  });

  updateFilterCount(total, total);
}

function renderAll() {
  // renderPlanSelector();
  // renderPlanSummary();
  renderDayTabs();
  renderRoutineTabs();
  renderRoutineHead();
  renderGroupFilter();
  renderExercises();
  syncUrl();
}

exerciseSearch.addEventListener("input", () => {
  state.search = exerciseSearch.value;
  exerciseSearchClear.classList.toggle("visible", state.search.trim() !== "");
  renderExercises();
});

exerciseSearch.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    state.search = "";
    exerciseSearch.value = "";
    exerciseSearchClear.classList.remove("visible");
    renderExercises();
  }
});

exerciseSearchClear.addEventListener("click", () => {
  state.search = "";
  exerciseSearch.value = "";
  exerciseSearchClear.classList.remove("visible");
  exerciseSearch.focus();
  renderExercises();
});

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement ? document.activeElement.tagName : "";
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(tag)) {
    event.preventDefault();
    exerciseSearch.focus();
  }
});

initState();
renderAll();
