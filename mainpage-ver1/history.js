(() => {
  "use strict";

  const PREFIX = "parallelU.history.v1.";

  function savePage(id, title, fields) {
    const rows = Object.entries(fields)
      .filter(([, value]) => value !== null && value !== undefined && value !== "")
      .map(([label, value]) => [String(label), String(value)]);

    const record = {
      id,
      title,
      rows,
      savedAt: Date.now()
    };

    localStorage.setItem(PREFIX + id, JSON.stringify(record));
  }

  function getAll() {
    const records = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(PREFIX)) continue;

      try {
        const record = JSON.parse(localStorage.getItem(key));
        if (record && Array.isArray(record.rows)) {
          records.push(record);
        }
      } catch {
        // 읽을 수 없는 항목은 건너뜁니다.
      }
    }

    return records.sort((a, b) => b.savedAt - a.savedAt);
  }

  window.ParallelHistory = { savePage, getAll };
})();
