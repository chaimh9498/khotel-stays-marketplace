const form = document.querySelector('[data-villa-request]');

function formatDate(value) {
  if (!value) return 'flexible dates';
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`));
}

form?.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-channel]');
  if (button) form.dataset.channel = button.dataset.channel;
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const propertyCode = data.get('propertyCode');
  const message = [
    'Hello Khotel Stays, I would like to request Miron Ridge Villa.',
    `Property code: ${propertyCode}`,
    `Dates: ${formatDate(data.get('arrival'))} to ${formatDate(data.get('departure'))}`,
    `Guests: ${data.get('guests')}`,
    `Name: ${data.get('name')}`
  ].join('\n');

  if (form.dataset.channel === 'email') {
    window.location.href = `mailto:khotelstays@gmail.com?subject=${encodeURIComponent(`Villa request — ${propertyCode}`)}&body=${encodeURIComponent(message)}`;
    return;
  }

  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

