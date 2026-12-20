const params = new URLSearchParams(window.location.search);
const planId = PLANS[params.get("plan")] ? params.get("plan") : "3x";
const dayId = ROUTINES[params.get("dia")] ? params.get("dia") : "dia1";
const dayInfo = DAYS[dayId];
const routineId = ROUTINES[dayId].routines[params.get("rutina")] ? params.get("rutina") : "r1";
const routine = ROUTINES[dayId].routines[routineId];
const plan = PLANS[planId];
const allIds = routine.groups.reduce((ids, group) => ids.concat(group.exercises), []);

let exercise = EXERCISES[params.get("ejercicio")];
if (!exercise || !allIds.includes(exercise.id)) {
  exercise = EXERCISES[allIds[0]] || EXERCISES[Object.keys(EXERCISES)[0]];
}

function findGroupName(id) {
  const group = routine.groups.find((item) => item.exercises.includes(id));
  return group ? group.name : "Ejercicio";
}

const groupName = findGroupName(exercise.id);

document.title = `${exercise.name} | SSNKcode-plus`;
document.getElementById("exerciseName").textContent = exercise.name;
document.getElementById("exerciseMuscle").textContent = groupName;
document.getElementById("exerciseDescription").textContent = `Demostración de ${exercise.name} para el grupo ${groupName}.`;
document.getElementById("exerciseSeries").textContent = groupName;
document.getElementById("exerciseDay").textContent = dayInfo.name;
document.getElementById("exerciseRoutine").textContent = routine.name;
document.getElementById("exercisePlan").textContent = plan.short;
document.getElementById("videoRoutine").textContent = `${dayInfo.name} · ${routine.name}`;
document.getElementById("videoRoutineIcon").className = `fas ${routine.icon}`;

const sourceLink = document.getElementById("videoSource");
const fileName = exercise.video.split("/").pop();
sourceLink.href = `https://commons.wikimedia.org/wiki/File:${fileName}`;

const backLink = document.getElementById("backLink");
backLink.href = `index.html?plan=${encodeURIComponent(planId)}&dia=${encodeURIComponent(dayId)}&rutina=${encodeURIComponent(routineId)}`;

const video = document.getElementById("exerciseVideo");
const overlay = document.getElementById("videoOverlay");
const overlayText = overlay.querySelector(".overlay-text");

if (exercise.video.includes("youtube.com/embed/")) {
  const iframe = document.createElement("iframe");
  iframe.src = exercise.video;
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  video.replaceWith(iframe);
  overlay.classList.add("hidden");
} else {
  video.src = exercise.video;
  video.load();
}

overlay.addEventListener("click", () => {
  const attempt = video.play();
  if (attempt && typeof attempt.catch === "function") {
    attempt.catch(() => {
      overlayText.textContent = "Toca nuevamente para reproducir";
    });
  }
});

video.addEventListener("play", () => {
  overlay.classList.add("hidden");
});

video.addEventListener("ended", () => {
  overlay.classList.remove("hidden");
  overlayText.textContent = "Reproducir demostración";
});

video.addEventListener("error", () => {
  overlay.classList.remove("hidden");
  overlayText.textContent = "Video no disponible";
});

const relatedList = document.getElementById("relatedList");
const related = allIds
  .map((id) => EXERCISES[id])
  .filter((item) => item && item.id !== exercise.id);

if (!related.length) {
  relatedList.innerHTML = `<p class="related-empty">No hay más ejercicios para esta rutina.</p>`;
} else {
  related.forEach((item) => {
    const link = document.createElement("a");
    link.className = "related-link";
    link.href = `video.html?plan=${encodeURIComponent(planId)}&dia=${encodeURIComponent(dayId)}&rutina=${encodeURIComponent(routineId)}&ejercicio=${encodeURIComponent(item.id)}`;
    link.innerHTML = `
      <i class="fas ${item.icon}"></i>
      <span>${item.name}</span>
      <small>${findGroupName(item.id)}</small>
    `;
    relatedList.appendChild(link);
  });
}
