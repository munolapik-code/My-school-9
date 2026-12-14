// MY SCHOOL 3.0 — Розклад 5Б класу та дзвінки

const BELLS = [
  { num: 1, start: "11:50", end: "12:35" },
  { num: 2, start: "12:50", end: "13:35" },
  { num: 3, start: "13:45", end: "14:30" },
  { num: 4, start: "14:40", end: "15:25" },
  { num: 5, start: "15:35", end: "16:20" },
  { num: 6, start: "16:25", end: "17:10" }
];

const DAY_NAMES = {
  1: "Понеділок",
  2: "Вівторок",
  3: "Середа",
  4: "Четвер",
  5: "П'ятниця",
  6: "Субота",
  0: "Неділя"
};

const SCHEDULE = {
  1: [
    { num: 1, subject: "Іноземна мова", room: "Кабінет 11" },
    { num: 2, subject: "Зарубіжна література", room: "Кабінет 11" },
    { num: 3, subject: "Математика", room: "Кабінет 11" },
    { num: 4, subject: "ІК з мистецтва", room: "Кабінет 17" },
    { num: 5, subject: "Українська мова", room: "Кабінет 11" }
  ],
  2: [
    { num: 1, subject: "Математика", room: "Кабінет 11" },
    { num: 2, subject: "Історія", room: "Кабінет 11" },
    { num: 3, subject: "Зарубіжна літ / Культура добросусідства", room: "Кабінет 11" },
    { num: 4, subject: "Українська мова", room: "Кабінет 11" },
    { num: 5, subject: "Українська література", room: "Кабінет 11" },
    { num: 6, subject: "Фізична культура", room: "Спортзал" }
  ],
  3: [
    { num: 1, subject: "Математика", room: "Кабінет 11" },
    { num: 2, subject: "Інформатика", room: "Кабінет 18/19" },
    { num: 3, subject: "Історія", room: "Кабінет 11" },
    { num: 4, subject: "Іноземна мова", room: "Кабінет 11" },
    { num: 5, subject: "Українська мова", room: "Кабінет 11" },
    { num: 6, subject: "Українська література", room: "Кабінет 11" }
  ],
  4: [
    { num: 1, subject: "Природа", room: "Кабінет 11" },
    { num: 2, subject: "Інформатика / Іноземна мова", room: "Кабінет 18/19 • 11" },
    { num: 3, subject: "ІК «Здоров'я, добробут...»", room: "Кабінет 11" },
    { num: 4, subject: "Математика", room: "Кабінет 11" },
    { num: 5, subject: "Фізична культура", room: "Спортзал" },
    { num: 6, subject: "Українська мова", room: "Кабінет 11" }
  ],
  5: [
    { num: 1, subject: "Іноземна мова", room: "Кабінет 11" },
    { num: 2, subject: "Математика", room: "Кабінет 11" },
    { num: 3, subject: "Фізична культура", room: "Кабінет 11 / Спортзал" },
    { num: 4, subject: "Природа", room: "Кабінет 11" },
    { num: 5, subject: "ІК з мистецтва", room: "Кабінет 17" },
    { num: 6, subject: "Технології", room: "Кабінет 11" }
  ]
};

let selectedDay = new Date().getDay();
if (selectedDay === 0 || selectedDay === 6) {
  selectedDay = 1;
}

function parseTimeToSeconds(timeStr) {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 3600 + m * 60;
}

function formatCountdown(totalSec) {
  if (totalSec < 0) totalSec = 0;
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  if (hrs > 0) {
    return `${hrs}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

function renderBellsList(activeLessonNum) {
  const container = document.getElementById("bells-list");
  container.innerHTML = BELLS.map((b) => {
    const isCurrent = activeLessonNum === b.num;
    return `
      <div class="item-card ${isCurrent ? "active-lesson" : ""}">
        <div class="item-left">
          <div class="num-circle">${b.num}</div>
          <div class="item-info">
            <div class="item-title">${b.num}-й урок</div>
            <div class="item-sub">Тривалість 45 хв</div>
          </div>
        </div>
        <div class="item-time-pill">${b.start} – ${b.end}</div>
      </div>
    `;
  }).join("");
}

function renderLessonsList(day, activeLessonNum, todayDay) {
  const container = document.getElementById("lessons-list");
  const dayLessons = SCHEDULE[day] || [];
  document.getElementById("selected-day-label").textContent = DAY_NAMES[day];

  document.querySelectorAll(".day-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.day) === day);
  });

  container.innerHTML = dayLessons.map((item) => {
    const bell = BELLS[item.num - 1];
    const isCurrent = day === todayDay && activeLessonNum === item.num;
    return `
      <div class="item-card ${isCurrent ? "active-lesson" : ""}">
        <div class="item-left">
          <div class="num-circle">${item.num}</div>
          <div class="item-info">
            <div class="item-title">${item.subject}</div>
            <div class="item-sub">${item.room}</div>
          </div>
        </div>
        <div class="item-time-pill">${bell ? `${bell.start}–${bell.end}` : ""}</div>
      </div>
    `;
  }).join("");
}

let lastRenderedState = "";

function updateApp() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  const months = [
    "січня", "лютого", "березня", "квітня", "травня", "червня",
    "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
  ];
  document.getElementById("current-date").textContent =
    `${DAY_NAMES[dayOfWeek]}, ${now.getDate()} ${months[now.getMonth()]}`;

  document.getElementById("current-time").textContent =
    `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

  const todayLessons = SCHEDULE[dayOfWeek] || [];
  const pillEl = document.getElementById("status-pill");
  const badgeEl = document.getElementById("lesson-badge");
  const subjectEl = document.getElementById("current-subject");
  const roomEl = document.getElementById("current-room");
  const timerLabelEl = document.getElementById("timer-label");
  const timerValueEl = document.getElementById("timer-value");
  const progressFillEl = document.getElementById("progress-fill");
  const startTimeEl = document.getElementById("start-time");
  const endTimeEl = document.getElementById("end-time");
  const progressPercentEl = document.getElementById("progress-percent");
  const nextTextEl = document.getElementById("next-lesson-text");

  let activeLessonNum = null;

  if (dayOfWeek === 0 || dayOfWeek === 6 || todayLessons.length === 0) {
    pillEl.textContent = "ВИХІДНИЙ";
    badgeEl.textContent = "Відпочинок";
    subjectEl.textContent = "Сьогодні уроків немає";
    roomEl.textContent = "Гарного відпочинку!";
    timerLabelEl.textContent = "До понеділка";
    timerValueEl.textContent = "😊";
    progressFillEl.style.width = "100%";
    progressPercentEl.textContent = "100%";
    startTimeEl.textContent = "—";
    endTimeEl.textContent = "—";
    nextTextEl.textContent = `Пн, 11:50 — ${SCHEDULE[1][0].subject}`;
  } else {
    const firstBellStart = parseTimeToSeconds(BELLS[0].start);
    const lastLessonIndex = todayLessons.length - 1;
    const lastBellEnd = parseTimeToSeconds(BELLS[lastLessonIndex].end);

    if (nowSec < firstBellStart) {
      const diff = firstBellStart - nowSec;
      const firstLesson = todayLessons[0];
      pillEl.textContent = "ОЧІКУВАННЯ";
      badgeEl.textContent = "1-й урок скоро";
      subjectEl.textContent = firstLesson.subject;
      roomEl.textContent = firstLesson.room;
      timerLabelEl.textContent = "До початку 1-го уроку";
      timerValueEl.textContent = formatCountdown(diff);

      const morningStart = 8 * 3600;
      const pct = Math.max(0, Math.min(100, Math.round(((nowSec - morningStart) / (firstBellStart - morningStart)) * 100)));
      progressFillEl.style.width = `${pct}%`;
      progressPercentEl.textContent = `${pct}%`;
      startTimeEl.textContent = "Ранок";
      endTimeEl.textContent = BELLS[0].start;

      const secondLesson = todayLessons[1];
      nextTextEl.textContent = secondLesson ? `2. ${secondLesson.subject} (${BELLS[1].start})` : "Один урок сьогодні";
    } else if (nowSec >= lastBellEnd) {
      pillEl.textContent = "УРОКИ ЗАКІНЧИЛИСЬ";
      badgeEl.textContent = "Фініш";
      subjectEl.textContent = "Навчальний день завершено";
      roomEl.textContent = "Можна відпочивати ✨";
      timerLabelEl.textContent = "Статус";
      timerValueEl.textContent = "ГОТОВО";
      progressFillEl.style.width = "100%";
      progressPercentEl.textContent = "100%";
      startTimeEl.textContent = BELLS[0].start;
      endTimeEl.textContent = BELLS[lastLessonIndex].end;

      const nextDay = dayOfWeek === 5 ? 1 : dayOfWeek + 1;
      nextTextEl.textContent = `${DAY_NAMES[nextDay]}, 11:50 — ${SCHEDULE[nextDay][0].subject}`;
    } else {
      for (let i = 0; i < todayLessons.length; i++) {
        const bell = BELLS[i];
        const lesson = todayLessons[i];
        const s = parseTimeToSeconds(bell.start);
        const e = parseTimeToSeconds(bell.end);

        if (nowSec >= s && nowSec < e) {
          activeLessonNum = lesson.num;
          const remaining = e - nowSec;
          const total = e - s;
          const pct = Math.min(100, Math.max(0, Math.round(((nowSec - s) / total) * 100)));

          pillEl.textContent = "ЗАРАЗ ІДЕ УРОК";
          badgeEl.textContent = `${lesson.num}-й урок`;
          subjectEl.textContent = lesson.subject;
          roomEl.textContent = lesson.room;
          timerLabelEl.textContent = "До кінця уроку";
          timerValueEl.textContent = formatCountdown(remaining);
          progressFillEl.style.width = `${pct}%`;
          progressPercentEl.textContent = `${pct}%`;
          startTimeEl.textContent = bell.start;
          endTimeEl.textContent = bell.end;

          const nextLesson = todayLessons[i + 1];
          if (nextLesson) {
            nextTextEl.textContent = `${nextLesson.num}. ${nextLesson.subject} (${BELLS[i + 1].start})`;
          } else {
            nextTextEl.textContent = "Це останній урок на сьогодні!";
          }
          break;
        }

        if (i < todayLessons.length - 1) {
          const nextBell = BELLS[i + 1];
          const nextStart = parseTimeToSeconds(nextBell.start);
          if (nowSec >= e && nowSec < nextStart) {
            const nextLesson = todayLessons[i + 1];
            const remaining = nextStart - nowSec;
            const total = nextStart - e;
            const pct = Math.min(100, Math.max(0, Math.round(((nowSec - e) / total) * 100)));

            pillEl.textContent = "ПЕРЕРВА";
            badgeEl.textContent = `Перед ${nextLesson.num}-м уроком`;
            subjectEl.textContent = `Наступний: ${nextLesson.subject}`;
            roomEl.textContent = nextLesson.room;
            timerLabelEl.textContent = "Урок почнеться через";
            timerValueEl.textContent = formatCountdown(remaining);
            progressFillEl.style.width = `${pct}%`;
            progressPercentEl.textContent = `${pct}%`;
            startTimeEl.textContent = bell.end;
            endTimeEl.textContent = nextBell.start;

            const afterNext = todayLessons[i + 2];
            nextTextEl.textContent = afterNext
              ? `Після нього: ${afterNext.subject} (${BELLS[i + 2].start})`
              : `${nextLesson.subject} — останній урок`;
            break;
          }
        }
      }
    }
  }

  const stateSignature = `${activeLessonNum}-${selectedDay}-${dayOfWeek}`;
  if (stateSignature !== lastRenderedState) {
    lastRenderedState = stateSignature;
    renderBellsList(activeLessonNum);
    renderLessonsList(selectedDay, activeLessonNum, dayOfWeek);
  }
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

document.querySelectorAll(".day-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedDay = Number(btn.dataset.day);
    lastRenderedState = "";
    updateApp();
  });
});

updateApp();
setInterval(updateApp, 1000);
