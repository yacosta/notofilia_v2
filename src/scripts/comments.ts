import { readJsonScript } from '../lib/json-script';

type CommentCopy = {
  empty: string;
  loadFail: string;
  sending: string;
  sendFail: string;
};

type CommentRow = {
  authorName: string;
  createdAt: string;
  body: string;
};

type CommentsPayload = {
  slug: string;
  locale: string;
  clientCopy: CommentCopy;
};

type TurnstileApi = { reset: () => void };

function turnstile(): TurnstileApi | null {
  const api = (window as Window & { turnstile?: TurnstileApi }).turnstile;
  return api && typeof api.reset === 'function' ? api : null;
}

export function bootComments(): void {
  const payload = readJsonScript<CommentsPayload>('notofilia-comments-data');
  const root = document.querySelector('[data-comments-root]');
  if (!payload || !root) return;
  const list = root.querySelector<HTMLElement>('[data-comments-list]');
  const form = root.querySelector<HTMLFormElement>('[data-comment-form]');
  const status = root.querySelector<HTMLElement>('[data-comment-status]');
  const endpoint = `/api/comments/${encodeURIComponent(payload.slug)}`;
  const copy = payload.clientCopy;
  const dateLocale = payload.locale === 'en' ? 'en' : 'es';

  const renderComments = (comments: CommentRow[]) => {
    if (!list) return;
    list.replaceChildren();
    list.setAttribute('aria-busy', 'false');
    if (!comments.length) {
      const empty = document.createElement('p');
      empty.className = 'text-[16px] text-muted';
      empty.textContent = copy.empty;
      list.append(empty);
      return;
    }
    const items = document.createElement('ol');
    items.className = 'm-0 grid list-none gap-6 p-0';
    comments.forEach((comment) => {
      const item = document.createElement('li');
      item.className = 'border-l-2 border-line pl-5';
      const meta = document.createElement('p');
      meta.className = 'mb-2 mt-0 text-[14px] text-muted';
      const date = new Intl.DateTimeFormat(dateLocale, { dateStyle: 'long' }).format(new Date(comment.createdAt));
      meta.textContent = `${comment.authorName} · ${date}`;
      const body = document.createElement('p');
      body.className = 'mb-0 mt-0 whitespace-pre-wrap text-[17px] text-cream-dim';
      body.textContent = comment.body;
      item.append(meta, body);
      items.append(item);
    });
    list.append(items);
  };

  const loadComments = async () => {
    try {
      const response = await fetch(endpoint, { headers: { accept: 'application/json' } });
      if (!response.ok) throw new Error('Comments request failed');
      const data = (await response.json()) as { comments?: CommentRow[] };
      renderComments(data.comments || []);
    } catch {
      if (!list) return;
      list.setAttribute('aria-busy', 'false');
      list.replaceChildren();
      const fail = document.createElement('p');
      fail.className = 'text-[16px] text-muted';
      fail.textContent = copy.loadFail;
      list.append(fail);
    }
  };

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!status) return;
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const data = new FormData(form);
    const turnstileToken = data.get('cf-turnstile-response');
    if (submit) submit.disabled = true;
    status.textContent = copy.sending;
    status.className = 'mt-0 text-[15px] text-muted';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          comment: data.get('comment'),
          turnstileToken,
        }),
      });
      const result = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) throw new Error(result.error || copy.sendFail);
      form.reset();
      turnstile()?.reset();
      status.textContent = result.message ?? '';
      status.className = 'mt-0 text-[15px] text-cream';
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : copy.sendFail;
      status.className = 'mt-0 text-[15px] text-[#ffb4a8]';
      turnstile()?.reset();
    } finally {
      if (submit) submit.disabled = false;
    }
  });

  void loadComments();
}
