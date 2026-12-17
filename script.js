const printBtn = document.getElementById('print');
if (printBtn) printBtn.addEventListener('click', () => window.print());

const form = document.getElementById('msg');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('n').value;
  const text = document.getElementById('m').value;
  location.href = 'mailto:pratham.24cs107@sode-edu.in?subject=' +
    encodeURIComponent('Message from ' + name) + '&body=' + encodeURIComponent(text);
});
