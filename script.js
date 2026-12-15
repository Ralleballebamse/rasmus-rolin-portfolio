const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-type]');

const projectCount = document.getElementById('result-count');
const total = cards.length;
projectCount.textContent = `${total} projects`;
projectCount.setAttribute('aria-label', `${total} projects`);

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    let count = 0;
    cards.forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' &&
        card.dataset.type !== button.dataset.filter;
      if (!card.hidden) count++;
    });

    projectCount.textContent = button.dataset.filter === 'all'
      ? `${total} projects`
      : `${count} of ${total} projects`;
    projectCount.setAttribute('aria-label', `${count} of ${total} projects`);
  });
});
