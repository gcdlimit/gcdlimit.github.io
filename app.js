"use strict";

// Record format: { number, title, players, impression }.
const mysteryRecords = [
  { number: 1, title: "서스펙트 게임 1", players: 4, impression: "플레이 기록" },
  { number: 2, title: "서스펙트 게임 2", players: 4, impression: "플레이 기록" },
  { number: 3, title: "서스펙트 게임 3", players: 4, impression: "플레이 기록" },
  { number: 4, title: "서스펙트 게임 4", players: 4, impression: "플레이 기록" },
  { number: 5, title: "서스펙트 게임 리로드", players: 3, impression: "플레이 기록" },
  { number: 6, title: "빈사의 백조", players: 4, impression: "플레이 기록" },
  { number: 7, title: "프로젝트 노아", players: 4, impression: "플레이 기록" },
  { number: 8, title: "황홀한 돼지", players: 4, impression: "플레이 기록" },
  { number: 9, title: "안개여각의 죽음", players: 4, impression: "플레이 기록" },
  { number: 10, title: "시체와 온천", players: 5, impression: "플레이 기록" },
  { number: 11, title: "웬디, 어른이 되렴", players: 5, impression: "플레이 기록" },
  { number: 12, title: "시간을 달리는 트라이앵글", players: 3, impression: "플레이 기록" },
  { number: 13, title: "교토 이세계 투어", players: 4, impression: "플레이 기록" },
  { number: 14, title: "별장 살인", players: 6, impression: "플레이 기록" },
  { number: 15, title: "안개가 떨어지는 고개", players: 4, impression: "플레이 기록" },
  { number: 16, title: "미싱 파이터", players: 4, impression: "플레이 기록" },
  { number: 17, title: "베르단디", players: 4, impression: "플레이 기록" },
  { number: 18, title: "스쿨드", players: 4, impression: "플레이 기록" },
  { number: 19, title: "우르드", players: 4, impression: "플레이 기록" },
  { number: 20, title: "데드 헤드 데드", players: 2, impression: "플레이 기록" },
  { number: 21, title: "어느 괴도의 딜레마", players: 2, impression: "플레이 기록" },
  { number: 22, title: "데드 박스", players: 2, impression: "플레이 기록" },
  { number: 23, title: "구두룡 저택의 살인", players: 9, impression: "플레이 기록" },
  { number: 24, title: "몇 번이고 푸른 달에 불을 붙였다", players: 7, impression: "플레이 기록" },
  { number: 25, title: "죄와 벌의 도서관", players: 6, impression: "플레이 기록" },
  { number: 26, title: "게놈의 탑", players: 7, impression: "플레이 기록" },
  { number: 27, title: "흰 까마귀, 붉게 물들다", players: 7, impression: "플레이 기록" },
  { number: 28, title: "별빛 하늘에 소망을", players: 7, impression: "플레이 기록" },
  { number: 29, title: "암행", players: 4, impression: "플레이 기록" },
  { number: 30, title: "얼굴 없는 앨리스", players: 0, impression: "플레이 기록" },
  { number: 31, title: "0719: 낙하를 향하는 두 개의 수", players: 4, impression: "플레이 기록" },
  { number: 32, title: "개화, 꽃피우다", players: 4, impression: "플레이 기록" },
  { number: 33, title: "숨겨진 이야기 H", players: 4, impression: "플레이 기록" },
  { number: 34, title: "괴조는 깊은 탄식의 끝에", players: 4, impression: "플레이 기록" },
  { number: 35, title: "데스게임 - 데스테스트", players: 4, impression: "플레이 기록" },
  { number: 36, title: "크세르크세스의 그림자", players: 4, impression: "플레이 기록" },
  { number: 37, title: "달콤한 노랑", players: 5, impression: "플레이 기록" },
  { number: 38, title: "문어형님 타코야끼 조리사건", players: 4, impression: "플레이 기록" },
  { number: 39, title: "종이 울릴 때까지 신데렐라", players: 6, impression: "플레이 기록" },
  { number: 40, title: "시인촌기담", players: 6, impression: "플레이 기록" },
  { number: 41, title: "마음을모아비는소원", players: 5, impression: "플레이 기록" },
  { number: 42, title: "무경고등학교", players: 6, impression: "플레이 기록" },
  { number: 43, title: "그림자찾기", players: 6, impression: "플레이 기록" },
  { number: 44, title: "에이다", players: 5, impression: "플레이 기록" },
  { number: 45, title: "라이노 교수가 아는 다가올 오늘 중의 죽음", players: 5, impression: "플레이 기록" },
  { number: 46, title: "이세계를 위한 완벽한 파티입니다만?", players: 4, impression: "플레이 기록" },
  { number: 47, title: "테르모필라이의 협잡꾼", players: 7, impression: "플레이 기록" },
  { number: 48, title: "사해", players: 5, impression: "플레이 기록" },
  { number: 49, title: "최후의 수아레", players: 5, impression: "플레이 기록" },
  { number: 50, title: "살인라이브", players: 5, impression: "플레이 기록" }
];

// TRPG format: { number, scenario, system, role: "PL" or "KP", pcName, impression }.
const trpgRecords = [
  {
    number: 1,
    scenario: "쌍의 질문",
    system: "CoC 7판",
    role: "PL",
    pcName: "임채민(본명)",
    impression: "테스터로 참여했던 세션. 오랜만에 참여한 시나리오였지만, 즐거웠다."
  },
  {
    number: 2,
    scenario: "호질",
    system: "Coc 7판",
    role: "PL",
    pcName: "천석일",
    impression: "한국이 배경인 시나리오는 처음이었는데, 몰입감이 좋았다. Coc 시나리오에서 조심하지 않아 망할 뻔하긴 했지만 그래도 잘 해결되었고, 재미있었다."
  },
  {
    number: 3,
    scenario: "톱니바퀴 탑의 탐공사: 첫 세션",
    system: "톱니바퀴 탑의 탐공사",
    role: "PL",
    pcName: "???",
    impression: "처음 해보는 시스템으로 플레이했는데, 시스템이 재밌었다. 처음 룰을 이해하는 것에 어려움이 있었지만, 그래도 즐거웠다."
  },
  {
    number: 4,
    scenario: "기억에 없는 장소",
    system: "Coc 7판",
    role: "PL",
    pcName: "강태산",
    impression: "이전에 약간 플레이해봤던 시나리오였긴 하지만 거의 까먹고 있었어서 새로운 마음으로 즐겁게 플레이하였다. 처음 하는 사람들과 진행해서 더욱 즐거웠다."
  },
  {
    number: 5,
    scenario: "토부노인",
    system: "Coc 7판",
    role: "PL",
    pcName: "나요다",
    impression: "시나리오가 많이 짧아서 무슨 시나리오인지 조금 이해되지 않는 느낌이었다. 개인적으로는 시간이 길게 잡혀있는 시나리오가 취향이었던 것 같다."
  },
  {
    number: 6,
    scenario: "황혼의 문",
    system: "Coc 7판",
    role: "PL",
    pcName: "강태호",
    impression: "정통 Coc 장르는 처음해본 것 같은데 재미있었다."
  },
  {
    number: 7,
    scenario: "10계명/에덴의 화원",
    system: "Coc 7판",
    role: "PL",
    pcName: "???",
    impression: "테스터로서 참여한 세션. 시나리오가 재밌었다."
  }
];

// Add board-game sessions here when TIMEOUT activity details are available.
const timeoutRecords = [];

const galleryImages = [
  { title: "비행기와 함께", path: "assets/aaa-01.jpg" }
];
const gallerySlots = [
  { title: "비행기와 함께", path: "assets/aaa-01.jpg" },
];

function merge(left, right, compare) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (compare(left[leftIndex], right[rightIndex]) <= 0) {
      result.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      result.push(right[rightIndex]);
      rightIndex += 1;
    }
  }

  return result.concat(left.slice(leftIndex), right.slice(rightIndex));
}

function mergeSort(items, compare) {
  if (items.length <= 1) return items;

  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle), compare);
  const right = mergeSort(items.slice(middle), compare);
  return merge(left, right, compare);
}

function createDetailRow(label, value) {
  const labelElement = document.createElement("span");
  labelElement.className = "detail-label";
  labelElement.textContent = label;

  const valueElement = document.createElement("p");
  valueElement.textContent = value || "기록 없음";
  return [labelElement, valueElement];
}

function refreshArchivePanelHeight(panel) {
  if (panel && panel.classList.contains("is-expanded")) {
    panel.style.maxHeight = `${panel.scrollHeight}px`;
  }
}

function createRecordCard(record, type) {
  const isTrpg = type === "trpg";
  const item = document.createElement("li");
  item.className = "record-item";
  item.dataset.number = String(record.number);
  item.dataset.title = isTrpg ? record.scenario : record.title;
  item.dataset.players = String(record.players || 0);
  item.dataset.scenario = record.scenario || "";
  item.dataset.system = record.system || "";

  const button = document.createElement("button");
  button.className = "record-toggle";
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `${type}-details-${record.number}`);

  const number = document.createElement("span");
  number.className = "record-number";
  number.textContent = String(record.number).padStart(2, "0");

  const title = document.createElement("span");
  title.className = "record-title";
  title.textContent = isTrpg ? record.scenario : record.title;

  const meta = document.createElement("span");
  meta.className = "record-players";
  meta.textContent = isTrpg
    ? `${record.system} · ${record.role}`
    : record.players > 0 ? `${record.players}명` : "인원 미정";

  const arrow = document.createElement("span");
  arrow.className = "record-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "+";
  button.append(number, title, meta, arrow);

  const details = document.createElement("div");
  details.className = "record-details";
  details.id = `${type}-details-${record.number}`;
  details.hidden = true;

  const rows = isTrpg
    ? [
        ...createDetailRow("NUMBER", String(record.number)),
        ...createDetailRow("RULE / SYSTEM", record.system),
        ...createDetailRow("ROLE", record.role),
        ...createDetailRow("PC", record.pcName),
        ...createDetailRow("IMPRESSION", record.impression)
      ]
    : [
        ...createDetailRow("NUMBER", String(record.number)),
        ...createDetailRow("PLAYERS", record.players > 0 ? `${record.players}명` : "미정"),
        ...createDetailRow("IMPRESSION", record.impression)
      ];
  rows.forEach((element) => details.appendChild(element));

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    details.hidden = isExpanded;
    item.classList.toggle("is-open", !isExpanded);
    refreshArchivePanelHeight(item.closest(".archive-panel"));
  });

  item.append(button, details);
  return item;
}

function compareNumber(first, second) {
  return Number(first.dataset.number) - Number(second.dataset.number);
}

function compareTitle(first, second) {
  return first.dataset.title.localeCompare(second.dataset.title, "ko");
}

function comparePlayers(first, second) {
  return Number(first.dataset.players) - Number(second.dataset.players);
}

function compareScenario(first, second) {
  return first.dataset.scenario.localeCompare(second.dataset.scenario, "ko");
}

function compareSystem(first, second) {
  return first.dataset.system.localeCompare(second.dataset.system, "ko");
}

const comparators = {
  number: compareNumber,
  title: compareTitle,
  players: comparePlayers,
  scenario: compareScenario,
  system: compareSystem
};

function sortRecordList(list, sortBy, buttons) {
  const compare = comparators[sortBy] || comparators.number;
  const records = Array.from(list.children);
  mergeSort(records, compare).forEach((record) => list.appendChild(record));

  buttons.forEach((button) => {
    const isActive = button.dataset.sort === sortBy;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderRecords(records, listId, type) {
  const list = document.getElementById(listId);
  records.forEach((record) => list.appendChild(createRecordCard(record, type)));
}

function configureArchiveToggle(buttonId, panelId, total, unit) {
  const button = document.getElementById(buttonId);
  const panel = document.getElementById(panelId);
  const label = button.querySelector(".toggle-label");

  function setExpanded(isExpanded) {
    panel.inert = !isExpanded;
    panel.setAttribute("aria-hidden", String(!isExpanded));
    button.setAttribute("aria-expanded", String(isExpanded));
    if (isExpanded) {
      panel.classList.add("is-expanded");
      panel.style.maxHeight = "0px";
      panel.offsetHeight;
      panel.style.maxHeight = `${panel.scrollHeight}px`;
    } else {
      panel.style.maxHeight = `${panel.getBoundingClientRect().height}px`;
      panel.offsetHeight;
      panel.classList.remove("is-expanded");
      panel.style.maxHeight = "0px";
    }
    label.textContent = isExpanded
      ? "목록 접기"
      : `목록 펼치기 (총 ${total}${unit})`;
  }

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    setExpanded(!isExpanded);
  });

  setExpanded(false);
}

window.addEventListener("resize", () => {
  document.querySelectorAll(".archive-panel.is-expanded").forEach(refreshArchivePanelHeight);
});

function renderGallery() {
  const gallery = document.querySelector("#gallery-grid");

  gallerySlots.forEach((slot) => {
    const image = galleryImages.find((photo) => photo.path === slot.path);
    const figure = document.createElement("figure");
    figure.className = "gallery-card";

    const visual = document.createElement("div");
    visual.className = "gallery-visual";
    const placeholder = document.createElement("div");
    placeholder.className = "gallery-placeholder";
    const star = document.createElement("span");
    star.setAttribute("aria-hidden", "true");
    star.textContent = "✳";
    const path = document.createElement("span");
    path.textContent = slot.path;
    placeholder.append(star, path);

    if (image) {
      const photo = document.createElement("img");
      photo.src = image.path;
      photo.alt = image.title;
      photo.loading = "lazy";
      photo.addEventListener("load", () => {
        photo.hidden = false;
        figure.classList.add("has-image");
        placeholder.remove();
      });
      photo.addEventListener("error", () => {
        photo.hidden = true;
        figure.classList.remove("has-image");
        placeholder.hidden = false;
      });
      visual.appendChild(photo);
    }

    visual.appendChild(placeholder);
    const caption = document.createElement("figcaption");
    caption.textContent = slot.title;
    figure.append(visual, caption);
    gallery.appendChild(figure);
  });
}

function initializeClubLogos() {
  document.querySelectorAll(".club-logo").forEach((logo) => {
    const image = logo.querySelector("img");
    const fallback = logo.querySelector(".club-logo-fallback");

    const updateLogoVisibility = () => {
      const hasLoadedImage = image.complete && image.naturalWidth > 0;
      image.hidden = !hasLoadedImage;
      fallback.hidden = hasLoadedImage;
      logo.classList.toggle("has-logo", hasLoadedImage);
    };

    image.addEventListener("load", updateLogoVisibility);
    image.addEventListener("error", updateLogoVisibility);
    updateLogoVisibility();
  });
}

document.querySelectorAll("[data-sort-list]").forEach((group) => {
  const list = document.getElementById(group.dataset.sortList);
  const buttons = Array.from(group.querySelectorAll(".sort-button"));

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      sortRecordList(list, button.dataset.sort, buttons);
    });
  });
});

document.querySelectorAll(".role-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const details = document.getElementById(button.getAttribute("aria-controls"));
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    details.hidden = isExpanded;
    button.closest(".role-card").classList.toggle("is-open", !isExpanded);
  });
});

renderRecords(mysteryRecords, "mystery-list", "mystery");
renderRecords(trpgRecords, "trpg-list", "trpg");
renderRecords(timeoutRecords, "timeout-list", "timeout");
renderGallery();
initializeClubLogos();

document.querySelectorAll("[data-sort-list]").forEach((group) => {
  const list = document.getElementById(group.dataset.sortList);
  const buttons = Array.from(group.querySelectorAll(".sort-button"));
  sortRecordList(list, "number", buttons);
});

document.getElementById("record-count").textContent = String(mysteryRecords.length);
document.getElementById("mystery-total").textContent = String(mysteryRecords.length).padStart(2, "0");
document.getElementById("trpg-count").textContent = String(trpgRecords.length).padStart(2, "0");
document.getElementById("trpg-total").textContent = String(trpgRecords.length).padStart(2, "0");
document.getElementById("mystery-empty").hidden = mysteryRecords.length > 0;
document.getElementById("timeout-empty").hidden = timeoutRecords.length > 0;
document.getElementById("timeout-count").textContent = String(timeoutRecords.length);
configureArchiveToggle("mystery-toggle", "mystery-panel", mysteryRecords.length, "편");
configureArchiveToggle("trpg-toggle", "trpg-panel", trpgRecords.length, "세션");
