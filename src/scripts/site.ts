/**
 * Small enhancements. The page is readable without this file.
 * hls.js is fetched only after a tap, and only in browsers that cannot play HLS.
 */

function initDusk(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (CSS.supports('animation-timeline: scroll()')) return;

  const root = document.documentElement;
  let ticking = false;
  const update = () => {
    const max = root.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty('--night', progress.toFixed(4));
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

function initShift(): void {
  const nodes = document.querySelectorAll<HTMLElement>('[data-shift]');
  if (!nodes.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
        el.dataset.passed = 'true';
      } else if (entry.isIntersecting && el.dataset.passed === 'true') {
        el.classList.add('is-changed');
        el.querySelector('.shift-before')?.setAttribute('hidden', '');
        el.querySelector('.shift-after')?.removeAttribute('hidden');
        observer.unobserve(el);
      }
    }
  });
  nodes.forEach((node) => observer.observe(node));
}

function initEyes(): void {
  const el = document.querySelector<HTMLElement>('[data-eyes]');
  if (!el) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let timer = 0;
  const arm = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => el.classList.add('is-held'), 2400);
  };
  const disarm = () => {
    window.clearTimeout(timer);
    el.classList.remove('is-held');
  };
  if (fine) {
    el.addEventListener('pointerenter', arm);
    el.addEventListener('pointerleave', disarm);
    return;
  }
  el.addEventListener('pointerdown', arm);
  el.addEventListener('pointerup', disarm);
  el.addEventListener('pointercancel', disarm);
}

type HlsModule = typeof import('hls.js');

async function playWithHls(video: HTMLVideoElement, src: string): Promise<void> {
  const mod: HlsModule = await import('hls.js');
  const Hls = mod.default;
  if (!Hls.isSupported()) {
    video.src = src;
    return;
  }
  const hls = new Hls({ capLevelToPlayerSize: true });
  hls.loadSource(src);
  hls.attachMedia(video);
  await new Promise<void>((resolve, reject) => {
    hls.on(Hls.Events.MANIFEST_PARSED, () => resolve());
    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (data.fatal) reject(new Error(data.type));
    });
  });
}

function initTrailers(): void {
  document.querySelectorAll<HTMLElement>('[data-trailer]').forEach((root) => {
    const video = root.querySelector('video');
    const button = root.querySelector<HTMLButtonElement>('[data-play]');
    const src = root.dataset.src;
    if (!video || !button || !src) return;

    let starting = false;
    let usedHls = false;

    const fail = () => {
      root.classList.add('is-failed');
      root.querySelector('.trailer-fallback')?.removeAttribute('hidden');
    };

    const markPlaying = () => {
      video.controls = true;
      root.classList.add('is-playing');
      const pending = video.play();
      if (pending) pending.catch(() => {});
    };

    const startHls = async () => {
      usedHls = true;
      await playWithHls(video, src);
      markPlaying();
    };

    button.addEventListener('click', () => {
      if (starting) return;
      if (root.classList.contains('is-playing')) {
        video.play().catch(() => {});
        return;
      }
      starting = true;
      const native = video.canPlayType('application/vnd.apple.mpegurl');
      if (native) {
        video.src = src;
        markPlaying();
        starting = false;
        return;
      }
      startHls()
        .catch(fail)
        .finally(() => {
          starting = false;
        });
    });

    video.addEventListener('error', () => {
      if (usedHls || !video.getAttribute('src')) return;
      startHls().catch(fail);
    });
  });
}

function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>('#lightbox');
  if (!dialog) return;
  const shots = [...document.querySelectorAll<HTMLButtonElement>('.shot')];
  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('.lightbox-caption');
  if (!img || !caption || shots.length === 0) return;

  let index = 0;
  const show = (next: number) => {
    index = (next + shots.length) % shots.length;
    const shot = shots[index];
    if (!shot) return;
    const text = shot.dataset.caption ?? '';
    img.src = shot.dataset.full ?? '';
    img.alt = text;
    caption.textContent = text;
  };

  shots.forEach((shot, shotIndex) => {
    shot.addEventListener('click', () => {
      show(shotIndex);
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>('[data-close]')?.focus();
    });
  });

  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-next]')?.addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
  });
  dialog.addEventListener('close', () => {
    img.removeAttribute('src');
  });
}

function initForms(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-signup-disabled]').forEach((form) => {
    form.addEventListener('submit', (event) => event.preventDefault());
  });
}

initDusk();
initShift();
initEyes();
initTrailers();
initLightbox();
initForms();
