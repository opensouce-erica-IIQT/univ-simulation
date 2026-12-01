(() => {
  "use strict";

  const list = document.getElementById("history-list");

  function makeElement(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  // 결과 화면(result.html)이 저장한 사진 목록을 보여 줍니다.
  function renderPhotos() {
    const photoList = document.getElementById("photo-list");
    photoList.replaceChildren();

    let photos = [];
    try {
      photos = JSON.parse(localStorage.getItem("univSavedResultImages")) || [];
    } catch {
      // 읽을 수 없으면 빈 목록으로 둡니다.
    }

    if (photos.length === 0) {
      photoList.append(makeElement("p", "저장된 결과 사진이 아직 없어요."));
      return;
    }

    for (const photo of photos) {
      const figure = document.createElement("figure");
      figure.className = "history-photo";

      const image = document.createElement("img");
      image.src = photo.dataUrl;
      image.alt = photo.title;

      const link = makeElement("a", "내려받기");
      link.href = photo.dataUrl;
      link.download = photo.title + (photo.dataUrl.startsWith("data:image/jpeg") ? ".jpg" : ".png");

      const caption = makeElement("figcaption", photo.title + " (" + photo.time + ") ");
      caption.append(link);
      figure.append(image, caption);
      photoList.append(figure);
    }
  }

  function renderHistory() {
    renderPhotos();
    list.replaceChildren();

    const records = window.ParallelHistory.getAll();

    if (records.length === 0) {
      list.append(makeElement("p", "저장된 결과 요약이 아직 없어요."));
      return;
    }

    for (const record of records) {
      const card = document.createElement("section");
      card.className = "history-record";

      card.append(makeElement("h2", record.title));
      card.append(
        makeElement("time", new Date(record.savedAt).toLocaleString("ko-KR"))
      );

      const details = document.createElement("dl");

      for (const [label, value] of record.rows) {
        details.append(
          makeElement("dt", label),
          makeElement("dd", value)
        );
      }

      card.append(details);
      list.append(card);
    }
  }

  document
    .getElementById("refresh-history")
    .addEventListener("click", renderHistory);

  renderHistory();
})();
