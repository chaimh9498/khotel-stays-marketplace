const form = document.querySelector('[data-miron-request]');

function formatDate(value) {
  if (!value) return 'flexible dates';
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`));
}

form?.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-channel]');
  if (!button) return;
  form.dataset.channel = button.dataset.channel;
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    'Hello Khotel Stays, I would like help finding a private villa in Miron.',
    `Tracking code: ${data.get('propertyCode')}`,
    `Dates: ${formatDate(data.get('arrival'))} to ${formatDate(data.get('departure'))}`,
    `Guests: ${data.get('guests')}`,
    `Bedrooms: ${data.get('bedrooms')}`,
    data.get('needs') ? `Priorities: ${data.get('needs')}` : ''
  ].filter(Boolean).join('\n');

  if (form.dataset.channel === 'email') {
    window.location.href = `mailto:khotelstays@gmail.com?subject=${encodeURIComponent('Miron villa request — MIR-VILLA')}&body=${encodeURIComponent(message)}`;
    return;
  }

  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

