(() => {
  "use strict";

  const form = document.getElementById("pu-profile-form");
  if (!form) return;

  const fields = form.elements;
  const militaryGroup = document.getElementById("pu-military");
  const meter = document.getElementById("pu-meter");
  const loading = document.getElementById("pu-loading");
  const loadingBar = document.getElementById("pu-load-bar");
  const loadingPercent = document.getElementById("pu-load-percent");
  const profileFields = Array.from(form.querySelectorAll(".pu-field"), (group) => {
    const error = group.querySelector(".pu-error");
    return { controls: group.querySelectorAll("input, select"), error, requiredMessage: error.textContent };
  });
  let triedToStart = false;
  let ageWasBlurred = false;
  const genderNames = { male: "남성", female: "여성" };
  const militaryNames = { unserved: "미필", served: "군필" };

  const sceneDescriptions = {
    empty: "한양대 ERICA 본관과 사자상",
    female: "한양대 ERICA 본관 앞에서 과잠을 입은 여학생 캐릭터",
    male: "한양대 ERICA 본관 앞에서 과잠을 입은 남학생 캐릭터",
    served: "한양대 ERICA 본관 앞에서 과잠과 철모를 착용한 남학생 캐릭터"
  };

  function getAge() {
    const raw = fields.age.value.normalize("NFKC").trim();
    const age = Number(raw);
    return /^\d+$/.test(raw) && Number.isSafeInteger(age) && age >= 1 ? age : null;
  }

  function updateMilitaryGroup(isMale) {
    militaryGroup.hidden = !isMale;
    militaryGroup.disabled = !isMale;
    if (!isMale) {
      for (const radio of militaryGroup.querySelectorAll("input")) radio.checked = false;
    }
  }

  function showFieldMessage(field, message) {
    const visible = Boolean(message);
    if (visible && field.error.textContent !== message) field.error.textContent = message;
    if (field.error.hidden === !visible) return;
    field.error.hidden = !visible;
    for (const control of field.controls) {
      if (visible) {
        control.setAttribute("aria-invalid", "true");
        control.setAttribute("aria-describedby", field.error.id);
      } else {
        control.removeAttribute("aria-invalid");
        control.removeAttribute("aria-describedby");
      }
    }
  }

  function updateProfileStatus(age) {
    const completed = [];
    for (const field of profileFields) {
      const control = field.controls[0];
      if (control.type === "text") {
        let message = "";
        if (!control.value.trim()) message = field.requiredMessage;
        else if (control === fields.age && age === null) message = "나이는 1 이상의 정수로 입력해 주세요.";
        control.setCustomValidity(message);
      }

      // 라디오는 한 항목으로 세고, 숨겨진 병역 상태는 검사에서 제외합니다.
      const invalid = control.willValidate && !control.validity.valid;
      if (control.willValidate) completed.push(!invalid);
      const warnAboutAge = control === fields.age && ageWasBlurred && control.value.trim() !== "";
      const show = invalid && (triedToStart || warnAboutAge);
      const message = control.validity.customError ? control.validationMessage : field.requiredMessage;
      showFieldMessage(field, show ? message : "");
    }
    meter.max = completed.length;
    meter.value = completed.filter(Boolean).length;
    meter.textContent = meter.value + " / " + meter.max;
    document.getElementById("pu-complete-count").textContent = meter.value;
    document.getElementById("pu-total-count").textContent = meter.max;
  }

  function updatePreview() {
    const gender = fields.gender.value;
    const portrait = document.getElementById("pu-portrait");
    const isMale = gender === "male";
    updateMilitaryGroup(isMale);

    const name = fields.nickname.value.trim();
    const major = fields.major.value.trim();
    const year = fields.year.value;
    const semester = fields.semester.value;
    const age = getAge();
    const military = fields.military.value;
    let scene = "empty";
    if (gender === "female") scene = "female";
    if (isMale) scene = military === "served" ? "served" : "male";
    const source = "./assets/erica-" + scene + ".webp";
    if (portrait.getAttribute("href") !== source) {
      portrait.setAttribute("href", source);
      document.getElementById("pu-scene-title").textContent = sceneDescriptions[scene];
    }

    document.getElementById("pu-card-name").textContent = name || "새로운 플레이어";
    document.getElementById("pu-card-major").textContent = major || "전공 미입력";
    const term = [year && year + "학년", semester && semester + "학기"];
    document.getElementById("pu-card-term").textContent = term.filter(Boolean).join(" · ") || "—";
    const person = [age === null ? "" : age + "세", genderNames[gender], militaryNames[military]];
    document.getElementById("pu-card-person").textContent = person.filter(Boolean).join(" · ") || "—";

    updateProfileStatus(age);
  }

  form.addEventListener("input", updatePreview);
  form.addEventListener("change", updatePreview);

  fields.age.addEventListener("blur", () => {
    ageWasBlurred = true;
    const age = getAge();
    if (age !== null) fields.age.value = String(age);
    updateProfileStatus(age);
  });

  // 선택지·결과 페이지와 함께 쓰는 프로필 저장 키입니다.
  const profileKey = "univProfileData";
  const profileNames = ["nickname", "major", "year", "semester", "age", "gender", "military"];

  function saveProfile() {
    const profile = {};
    for (const name of profileNames) profile[name] = fields[name].value.trim();
    profile.age = String(getAge());
    try { sessionStorage.setItem(profileKey, JSON.stringify(profile)); } catch (e) {}
  }

  // 뒤 페이지에서 돌아왔을 때 입력했던 값을 다시 채웁니다.
  function restoreProfile() {
    try {
      const profile = JSON.parse(sessionStorage.getItem(profileKey));
      if (!profile) return;
      for (const name of profileNames) fields[name].value = profile[name] || "";
    } catch (e) {}
  }

  const loadingDuration = 3000;
  const fullBarPause = 150;
  let loadingFrame;
  let loadingTimer;

  function setLoadingProgress(percent) {
    loadingBar.value = percent;
    loadingPercent.textContent = percent + "%";
  }

  function stopLoadingTimers() {
    cancelAnimationFrame(loadingFrame);
    clearTimeout(loadingTimer);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (loading.open) return;
    triedToStart = true;
    updatePreview();
    const firstInvalid = form.querySelector("input:invalid, select:invalid");
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    stopLoadingTimers();
    setLoadingProgress(0);
    loading.showModal();
    const startedAt = performance.now();

    function advance(now) {
      if (!loading.open) return;
      const elapsed = Math.max(0, now - startedAt);
      const percent = Math.min(99, Math.floor(elapsed / (loadingDuration - fullBarPause) * 100));
      if (percent !== loadingBar.value) setLoadingProgress(percent);
      loadingFrame = requestAnimationFrame(advance);
    }

    loadingFrame = requestAnimationFrame(advance);
    loadingTimer = setTimeout(() => {
      cancelAnimationFrame(loadingFrame);
      setLoadingProgress(100);
      // 가득 찬 바를 잠깐 보여 준 뒤 닫고 선택지 페이지로 이동합니다.
      loadingTimer = setTimeout(() => {
        loading.close();
        saveProfile();
        window.location.href = "./select2.html";
      }, fullBarPause);
    }, loadingDuration - fullBarPause);
  });

  loading.addEventListener("close", () => {
    if (!loading.open) stopLoadingTimers();
  });

  // 기본 팝업 대신 모든 누락 항목에 한글 메시지를 동시에 표시합니다.
  form.noValidate = true;
  window.addEventListener("pageshow", updatePreview);
  restoreProfile();
  updatePreview();
})();

