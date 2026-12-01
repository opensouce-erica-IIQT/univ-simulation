(() => {
  "use strict";

  const list = document.getElementById("history-list");

  function makeElement(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  function renderHistory() {
    list.replaceChildren();

    const records = window.ParallelHistory.getAll();

    if (records.length === 0) {
      list.append(makeElement("p", "저장된 내역이 아직 없어요."));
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
