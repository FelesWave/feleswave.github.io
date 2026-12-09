/* Anonymous question form. Sends the text to the linked Google Form; the honeypot is never sent. */
(function () {
  'use strict';
  var ENDPOINT = 'https://docs.google.com/forms/d/e/1FAIpQLSdlrJAlGCQNmX9Eb0H_0B4-fdniSg-eF7cEAFn2y9R_5a0E2w/formResponse';
  var ENTRY = 'entry.1012017131';
  var MAX = 2000;

  var form = document.getElementById('ask-form');
  if (!form) return;
  var box = document.getElementById('question');
  var countNow = document.getElementById('count-now');
  var errEl = document.getElementById('question-error');
  var btn = document.getElementById('send-btn');
  var status = document.getElementById('send-status');
  var honeypot = document.getElementById('website');
  var thanks = document.getElementById('ask-thanks');
  var heading = document.getElementById('ask-heading');
  var sending = false;

  function updateCount() { countNow.textContent = String(box.value.length); }
  function setError(msg) {
    errEl.textContent = msg || '';
    if (msg) box.setAttribute('aria-invalid', 'true'); else box.removeAttribute('aria-invalid');
  }
  box.addEventListener('input', function () { updateCount(); if (errEl.textContent) setError(''); });
  updateCount();

  function showThanks() {
    form.hidden = true;
    thanks.hidden = false;
    document.getElementById('thanks-title').focus();
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (sending) return;
    var text = box.value.trim();
    if (!text) { setError('Please write a question before sending.'); box.focus(); return; }
    if (text.length > MAX) { setError('Your question is longer than ' + MAX + ' characters.'); box.focus(); return; }
    setError('');

    // Spam bots fill hidden fields. Pretend it worked and send nothing.
    if (honeypot && honeypot.value) { showThanks(); return; }

    sending = true;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    status.textContent = 'Sending your question…';
    try {
      var data = new URLSearchParams();
      data.append(ENTRY, text);
      await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: data });
      showThanks();
    } catch (err) {
      setError('Could not send your question. Check your connection, or use the Google Form link below.');
    } finally {
      sending = false;
      btn.disabled = false;
      btn.textContent = 'Send';
      status.textContent = '';
    }
  });

  document.getElementById('ask-another').addEventListener('click', function () {
    box.value = '';
    if (honeypot) honeypot.value = '';
    updateCount();
    setError('');
    thanks.hidden = true;
    form.hidden = false;
    heading.focus();
    box.focus();
  });
})();
