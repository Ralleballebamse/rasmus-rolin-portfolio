const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-type]');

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

    document.getElementById('result-count').textContent = `Showing ${count} projects.`;
  });
});
