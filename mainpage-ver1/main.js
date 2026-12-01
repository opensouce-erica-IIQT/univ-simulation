(() => {
  "use strict";

  const form = document.getElementById("pu-profile-form");
  if (!form) return;

  const fields = form.elements;
  const militaryGroup = document.getElementById("pu-military");
  const startButton = document.getElementById("pu-start");
  const meter = document.getElementById("pu-meter");
  const currency = new Intl.NumberFormat("ko-KR");
  const genderNames = { male: "남성", female: "여성" };
  const militaryNames = { unserved: "미필", served: "군필" };

  function getAge() {
    const raw = fields.age.value.normalize("NFKC").trim();
    const age = Number(raw);
    return /^\d+$/.test(raw) && Number.isSafeInteger(age) && age >= 1 ? age : null;
  }

  function getBalance() {
    const raw = fields.balance.value.normalize("NFKC").trim();
    if (!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw)) return null;
    return BigInt(raw.replace(/,/g, ""));
  }

  function updateMilitaryGroup(isMale) {
    militaryGroup.hidden = !isMale;
    militaryGroup.disabled = !isMale;
    if (!isMale) {
      for (const radio of militaryGroup.querySelectorAll("input")) radio.checked = false;
    }
  }

  function updateFieldError(input, value, showError = false) {
    const error = document.getElementById(input.id + "-error");
    if (value !== null || !input.value.trim()) {
      input.removeAttribute("aria-invalid");
      error.hidden = true;
    } else if (showError) {
      input.setAttribute("aria-invalid", "true");
      error.hidden = false;
    }
  }

  function updatePreview() {
    const gender = fields.gender.value;
    const isMale = gender === "male";
    updateMilitaryGroup(isMale);

    const name = fields.nickname.value.trim();
    const major = fields.major.value.trim();
    const year = fields.year.value;
    const semester = fields.semester.value;
    const age = getAge();
    const balance = getBalance();
    const military = fields.military.value;

    document.getElementById("pu-card-name").textContent = name || "새로운 플레이어";
    document.getElementById("pu-card-major").textContent = major || "전공 미입력";
    const term = [year && year + "학년", semester && semester + "학기"];
    document.getElementById("pu-card-term").textContent = term.filter(Boolean).join(" · ") || "—";
    const person = [age === null ? "" : age + "세", genderNames[gender], militaryNames[military]];
    document.getElementById("pu-card-person").textContent = person.filter(Boolean).join(" · ") || "—";
    document.getElementById("pu-card-balance").textContent = balance === null ? "—" : currency.format(balance) + "원";

    const completed = [name, major, year, semester, age !== null, gender, balance !== null];
    if (isMale) completed.push(military);
    meter.max = completed.length;
    meter.value = completed.filter(Boolean).length;
    meter.textContent = meter.value + " / " + meter.max;
    document.getElementById("pu-complete-count").textContent = meter.value;
    document.getElementById("pu-total-count").textContent = meter.max;
    updateFieldError(fields.age, age);
    updateFieldError(fields.balance, balance);
  }

  form.addEventListener("input", updatePreview);
  form.addEventListener("change", updatePreview);

  fields.balance.addEventListener("blur", () => {
    const balance = getBalance();
    if (balance !== null) fields.balance.value = currency.format(balance);
    updateFieldError(fields.balance, balance, true);
  });
  fields.age.addEventListener("blur", () => {
    const age = getAge();
    if (age !== null) fields.age.value = String(age);
    updateFieldError(fields.age, age, true);
  });

  // 팀원이 다음 화면을 연결하기 전까지 마우스, 터치, 키보드에 눌림 효과만 표시합니다.
  form.addEventListener("submit", (event) => event.preventDefault());
  let releaseTimer;
  startButton.addEventListener("click", () => {
    window.clearTimeout(releaseTimer);
    startButton.classList.add("pu-is-pressed");
    releaseTimer = window.setTimeout(() => startButton.classList.remove("pu-is-pressed"), 170);
  });

  window.addEventListener("pageshow", updatePreview);
  updatePreview();
  form.addEventListener("submit", () => {
  const age = getAge();

  if (
    !fields.nickname.value.trim() ||
    !fields.major.value.trim() ||
    !fields.year.value ||
    !fields.semester.value ||
    age === null
  ) {
    return;
  }

  try {
    window.ParallelHistory.savePage("profile", "기본 프로필", {
      "닉네임": fields.nickname.value.trim(),
      "전공": fields.major.value.trim(),
      "학년": fields.year.value + "학년",
      "학기": fields.semester.value + "학기",
      "나이": age + "세",
      "성별": genderNames[fields.gender.value] || "",
      "병역 상태": militaryNames[fields.military.value] || ""
    });
  } catch {
    // 저장이 안 돼도 기존 화면은 계속 동작하게 합니다.
  }
});
})();

