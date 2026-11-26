const form = document.querySelector('#choice-form');
const cards = [...document.querySelectorAll('.choice-card')];
const STORAGE_KEY = 'simulationChoices';
function updateCard(card) {
  const toggle = card.querySelector('.toggle');
  const enabled = toggle.checked;
  const fields = card.querySelector('fieldset');
  fields.hidden = !enabled;
  fields.disabled = !enabled;
  toggle.setAttribute('aria-expanded', String(enabled));
  card.classList.toggle('active', enabled);
  card.querySelector('.state').textContent = enabled ? 'ON' : 'OFF';
  document.querySelector('#count').textContent = `선택한 활동: ${cards.filter(c => c.querySelector('.toggle').checked).length} / 5`;
}
cards.forEach(card => {
  card.querySelector('.toggle').addEventListener('change', () => updateCard(card));
  updateCard(card);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const choices = {};
  cards.forEach(card => {
    const enabled = card.querySelector('.toggle').checked;
    const data = { enabled };
    if (enabled) {
      card.querySelectorAll('fieldset [name]').forEach(field => {
        data[field.name] = field.type === 'number' || field.name === 'semesters' ? Number(field.value) : field.value.trim();
      });
      if (card.dataset.key === 'doubleMajor') data.delaySemesters = 1;
    }
    choices[card.dataset.key] = data;
  });
  const message = document.querySelector('#message');
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(choices));
    message.textContent = '선택 내용이 저장되었습니다. 결과 페이지 연결은 팀원과 협의 후 진행합니다.';
    // 결과 페이지 경로가 확정되면 아래 주석을 수정하세요.
    // location.href = 'result.html';
  } catch (error) {
    message.textContent = '저장할 수 없습니다. 브라우저 저장소 설정을 확인하세요.';
  }
});
