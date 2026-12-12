const projects = [
  { title: "Улыбатл", role: "Монтаж и анимация ролика для платёжных терминалов", file: "sber-ulybatl-vanya.mp4", group: "sber-projects", aspectRatio: "720 / 1600" },
  { title: "Щелкунчик", role: "Сборка и адаптация ролика «Щелкунчик» для платёжных терминалов", file: "sber-nutcracker.mp4", group: "sber-projects", aspectRatio: "720 / 1600" },
  { title: "Новогодний вклад", role: "Сборка и анимация новогоднего кейвижуала", file: "sber-new-year.mp4", group: "sber-projects" },
  { title: "Яндекс Путешествия", role: "Создание AI-генераций в технике стоп-моушн и монтаж видеоролика", file: "yandex-travel-ai.mp4", group: "yandex-projects" },
  { title: "Яндекс Путешествия", role: "Монтаж рекламного ролика", file: "yandex-travel.mp4", group: "yandex-projects" },
  { title: "Mindboost", role: "Монтаж и анимация ролика для приложения", file: "mindboost.mp4", group: "gameplay-projects" },
  { title: "Chicken Road", role: "Создание локации и анимация новогоднего геймплея", file: "chicken-road.mp4", group: "gameplay-projects" },
  { title: "4EYES", role: "Монтаж шоурила студии", file: "4eyes.mp4", wide: true },
  { title: "AI-история 1, на английском", file: "ai-lim.mp4", group: "ai-projects" },
  { title: "AI-история 2, на английском", file: "ai-saph.mp4", group: "ai-projects" },
  { title: "AI-история 3, на русском", file: "ai-kit.mp4", group: "ai-projects" },
];

const template = document.createElement("template");
template.innerHTML = `
  <article class="project">
    <div class="screen">
      <video playsinline preload="none"></video>
      <button class="play" type="button" aria-label="Воспроизвести">
        <span class="play-icon" aria-hidden="true"></span>
      </button>
      <p class="player-status" role="status" hidden></p>
    </div>
    <h3></h3>
    <p class="role"></p>
  </article>
`;

const players = [];
for (const project of projects) {
  const card = template.content.firstElementChild.cloneNode(true);
  const title = card.querySelector("h3");
  const role = card.querySelector(".role");
  const video = card.querySelector("video");
  const button = card.querySelector("button");
  const status = card.querySelector(".player-status");

  card.classList.toggle("wide", Boolean(project.wide));
  if (project.aspectRatio) card.querySelector(".screen").style.aspectRatio = project.aspectRatio;
  title.textContent = project.title;
  title.hidden = !project.role;
  role.textContent = project.role ?? "";
  role.hidden = !project.role;
  const videoLabel = project.role ? `${project.title} — ${project.role}` : project.title;
  button.setAttribute("aria-label", `Смотреть видео. ${videoLabel}`);
  video.setAttribute("aria-label", videoLabel);
  video.poster = `media/${project.file.replace(/\.mp4$/, ".jpg")}`;

  const showError = () => {
    status.textContent = "Видео пока недоступно.";
    status.hidden = false;
    button.hidden = false;
    video.controls = false;
    video.classList.remove("started");
  };

  button.addEventListener("click", async () => {
    status.hidden = true;
    video.src = `media/${project.file}`;
    video.classList.add("started");
    video.controls = true;
    button.hidden = true;
    try {
      await video.play();
      video.focus();
    } catch {
      showError();
    }
  });

  video.addEventListener("error", showError);
  video.addEventListener("play", () => {
    for (const other of players) {
      if (other !== video) other.pause();
    }
  });
  players.push(video);
  document.getElementById(project.group ?? "projects").append(card);
}
