const forms = [...document.querySelectorAll('.signup')];

async function call(method, data) {
  const res = await fetch('/api/signups', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const reply = await res.json();
  if (!res.ok) throw new Error(reply.error);
  return reply;
}
const reason = (e) => (e instanceof TypeError || e instanceof SyntaxError
  ? 'We could not reach the list. Check your connection and try again.' : e.message);

function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

// Both forms show the same result, so nobody is asked twice.
function showDone(email, result, from) {
  forms.forEach((form) => {
    const box = el('div', '');
    box.className = 'done';
    box.setAttribute('role', 'status');
    box.tabIndex = -1;
    box.append(el('strong', result.status === 'added' ? 'You are on the list.' : 'You were already on the list.'));
    box.append(el('span', `We will write to ${email} when the first batch opens.`));
    const undo = el('button', result.token ? 'Take my address off' : 'Use another address');
    undo.type = 'button';
    undo.onclick = async () => {
      try {
        if (result.token) await call('DELETE', { email, token: result.token });
      } catch (e) {
        box.querySelector('span').textContent = reason(e);
        return;
      }
      forms.forEach((f) => { f.hidden = false; });
      document.querySelectorAll('.done').forEach((d) => d.remove());
      form.querySelector('input').value = email;
      form.querySelector('.msg').textContent = '';
      form.querySelector('input').focus();
    };
    box.append(undo);
    form.hidden = true;
    form.after(box);
    if (form === from) box.focus({ preventScroll: true });
  });
}

forms.forEach((form) => {
  const input = form.querySelector('input');
  const msg = form.querySelector('.msg');
  const button = form.querySelector('button');
  input.addEventListener('input', () => { input.removeAttribute('aria-invalid'); msg.textContent = ''; });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = input.value.trim().toLowerCase();
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      showDone(email, await call('POST', { email }), form);
    } catch (e) {
      msg.textContent = reason(e);
      input.setAttribute('aria-invalid', 'true');
      input.focus();
    }
    button.disabled = false;
    button.textContent = 'Join the list';
  });
});

window.demoStates = {
  invalid: () => { const f = forms[0]; f.querySelector('input').value = 'name.example.com'; f.querySelector('.msg').textContent = 'That address has no @. It should look like name@example.com.'; f.querySelector('input').setAttribute('aria-invalid', 'true'); },
  joined: () => showDone('a.very.long.address.of.someone@a-long-domain.example.com', { status: 'added', token: 'x' }),
};
