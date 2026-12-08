import { readJsonScript } from '../lib/json-script';

type ContactCopy = {
  sending: string;
  success: string;
  error: string;
  turnstile: string;
  reportLead: string;
  recordLabel: string;
  describe: string;
};

type ContactCopyMap = { es: ContactCopy; en: ContactCopy };

type TurnstileApi = { reset: () => void };

function pageCopy(map: ContactCopyMap): ContactCopy {
  const lang =
    document.documentElement.getAttribute('data-page-locale') === 'en' || document.documentElement.lang === 'en'
      ? 'en'
      : 'es';
  return map[lang];
}

function showStatus(status: HTMLElement, kind: 'success' | 'info' | 'error', message: string): void {
  status.hidden = false;
  status.classList.remove('hidden');
  status.textContent = message;
  status.className =
    kind === 'success'
      ? 'm-0 mb-5 text-center text-[16px] leading-[1.5] text-[#7fbf82]'
      : kind === 'info'
        ? 'm-0 mb-5 text-center text-[16px] leading-[1.5] text-muted'
        : 'm-0 mb-5 text-center text-[16px] leading-[1.5] text-[#e08a8a]';
}

function turnstile(): TurnstileApi | null {
  const api = (window as Window & { turnstile?: TurnstileApi }).turnstile;
  return api && typeof api.reset === 'function' ? api : null;
}

export function bootContactForm(): void {
  const copyMap = readJsonScript<ContactCopyMap>('notofilia-contact-copy');
  const root = document.querySelector('[data-contact-root]');
  const form = root?.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = root?.querySelector<HTMLElement>('[data-contact-status]');
  const submit = root?.querySelector<HTMLButtonElement>('[data-contact-submit]');
  if (!copyMap || !form || !status || !submit) return;

  const params = new URLSearchParams(window.location.search);
  const ficha = params.get('ficha');
  const pageUrl = params.get('url');
  const motivo = params.get('motivo');
  const email = params.get('email');
  const emailInput = form.querySelector<HTMLInputElement>('#cf-email');
  if (email && emailInput && !emailInput.value) emailInput.value = email;
  const message = form.querySelector<HTMLTextAreaElement>('#cf-message');
  if (message && !message.value.trim()) {
    const current = pageCopy(copyMap);
    const lines: string[] = [];
    if (motivo === 'error') lines.push(current.reportLead);
    if (ficha) lines.push(current.recordLabel + ficha);
    if (pageUrl) lines.push('URL: ' + pageUrl);
    if (lines.length) {
      lines.push('', current.describe, '');
      message.value = lines.join('\n');
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get('botcheck')) return;
    if (!data.get('cf-turnstile-response')) {
      showStatus(status, 'error', pageCopy(copyMap).turnstile);
      return;
    }
    submit.disabled = true;
    const idleLabel = submit.textContent;
    const current = pageCopy(copyMap);
    submit.textContent = current.sending;
    showStatus(status, 'info', current.sending);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (json && json.success) {
        showStatus(status, 'success', pageCopy(copyMap).success);
        form.reset();
        turnstile()?.reset();
      } else {
        showStatus(status, 'error', pageCopy(copyMap).error);
        turnstile()?.reset();
      }
    } catch {
      showStatus(status, 'error', pageCopy(copyMap).error);
      turnstile()?.reset();
    } finally {
      submit.disabled = false;
      submit.textContent = idleLabel;
    }
  });
}
