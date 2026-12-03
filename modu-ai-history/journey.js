/* The sticky stage follows the native scroll position, including touch momentum. */
(function () {
  'use strict';

  window.createHistoryJourney = function ({el, anchor, eventUrl, tracks, onSelect}) {
    const root = el('section', 'journey');
    root.setAttribute('aria-label', '사건 카드 연표');
    const scroll = el('div', 'journey__scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', '사건 탐색. 스크롤하거나 방향키를 눌러 이동하세요.');
    const stage = el('div', 'journey__stage');
    const scene = el('div', 'journey__scene');
    scene.setAttribute('aria-hidden', 'true');
    const caption = el('header', 'journey__caption');
    const track = el('span', 'journey__track');
    const year = el('strong', 'journey__year');
    const date = el('time', 'journey__date');
    caption.append(track, year, date);
    const deck = el('div', 'journey__deck');
    const hint = el('span', 'journey__hint', '스크롤하거나 드래그해 사건을 넘겨보세요');
    stage.append(scene, caption, deck, hint);
    const distance = el('div', 'journey__distance');
    distance.setAttribute('aria-hidden', 'true');
    scroll.append(stage, distance);

    const bar = el('div', 'journey__bar');
    function arrow(className, label, symbol) {
      const button = el('button', className, symbol);
      button.type = 'button';
      button.setAttribute('aria-label', label);
      return button;
    }
    const prev = arrow('journey__prev', '이전 사건', '←');
    const next = arrow('journey__next', '다음 사건', '→');
    const progress = el('div', 'journey__progress');
    const range = el('input', 'journey__range');
    range.type = 'range';
    range.min = '1';
    range.step = '1';
    range.setAttribute('aria-label', '연표에서 사건 선택');
    const ticks = el('span', 'journey__ticks');
    ticks.setAttribute('aria-hidden', 'true');
    const position = el('span', 'journey__position');
    progress.append(range, ticks);
    bar.append(prev, progress, position, next);
    root.append(scroll, bar);

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const step = 148;
    let records = [], cards = [], active = -1, lastStop = 0, frame = 0, drag, settleTimer;
    const clamp = (n, low, high) => Math.max(low, Math.min(n, high));

    function createCard(event) {
      const card = el('article', 'journey__card');
      card.dataset.track = event.track;
      const meta = el('div', 'journey__card-meta');
      const status = el('span', 'journey__status', event.status === 'planned' ? '예정' : '확인');
      status.dataset.planned = String(event.status === 'planned');
      meta.append(el('span', 'journey__label', tracks[event.track]), status);
      const stamp = el('time', 'journey__card-date', event.date.replaceAll('-', '.'));
      stamp.dateTime = event.date;
      card.append(meta, stamp, el('h2', 'journey__title', event.title),
        el('p', 'journey__summary', event.summary), anchor('사건과 원문 보기 ↗', eventUrl(event.id), 'journey__read'));
      return card;
    }

    function paint(offset) {
      if (!records.length) return;
      const current = Math.round(offset);
      const event = records[current];
      if (active !== current) {
        active = current;
        onSelect(event.id);
        track.textContent = tracks[event.track];
        year.textContent = event.date.slice(0, 4);
        date.textContent = event.dateLabel;
        date.dateTime = event.date;
        range.value = String(current + 1);
        range.setAttribute('aria-valuetext', (current + 1) + '번째 사건, ' + event.dateLabel + ', ' + event.title);
        position.textContent = (current + 1) + ' / ' + records.length;
        prev.disabled = current === 0;
        next.disabled = current === records.length - 1;
        for (const [i, card] of cards.entries()) {
          const selected = i === current;
          card.dataset.active = String(selected);
          if (!selected && card.contains(document.activeElement)) scroll.focus({preventScroll:true});
          card.inert = !selected;
          card.setAttribute('aria-hidden', String(!selected));
          ticks.children[i].dataset.current = String(selected);
        }
      }
      progress.style.setProperty('--progress', (records.length > 1 ? 100 * offset / (records.length - 1) : 0) + '%');
      for (const [i, card] of cards.entries()) {
        const depth = i - offset;
        const visible = reduced.matches ? i === current : depth > -1 && depth < 3;
        card.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) continue;
        if (reduced.matches) {
          card.style.transform = 'none';
          card.style.opacity = '1';
          continue;
        }
        const back = Math.max(0, depth);
        const leaving = Math.max(0, -depth);
        const scale = Math.pow(0.83, back) + 0.16 * leaving;
        const x = 22 * back - 42 * leaving;
        const y = -12 * back + 28 * leaving;
        card.style.zIndex = String(10 - Math.floor(depth));
        card.style.transform = 'translate(' + x + '%, ' + y + '%) scale(' + scale + ')';
        card.style.opacity = String(Math.pow(0.56, back) * (1 - leaving));
      }
    }

    function paintScroll() {
      frame = 0;
      paint(clamp(scroll.scrollTop / step, 0, Math.max(0, records.length - 1)));
    }
    scroll.addEventListener('scroll', () => {
      if (!frame) frame = requestAnimationFrame(paintScroll);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (drag || !records.length) return;
        const offset = scroll.scrollTop / step;
        const change = offset - lastStop;
        let target = Math.round(offset);
        // A short mouse-wheel notch can cover less than half a card.
        if (target === lastStop && Math.abs(change) >= 0.12) target += Math.sign(change);
        if (Math.abs(scroll.scrollTop - target * step) > 1) go(target, true);
        else lastStop = target;
      }, 200);
    }, {passive:true});
    function go(index, animate) {
      if (!records.length) return;
      const target = clamp(index, 0, records.length - 1);
      lastStop = target;
      scroll.scrollTo({top: target * step, behavior: animate && !reduced.matches ? 'smooth' : 'instant'});
      if (!animate || reduced.matches) paint(target);
    }
    prev.addEventListener('click', () => go(active - 1, true));
    next.addEventListener('click', () => go(active + 1, true));
    range.addEventListener('input', () => go(Number(range.value) - 1, false));
    scroll.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target !== scroll) return;
      const keys = {ArrowDown:active+1, ArrowRight:active+1, PageDown:active+1,
        ArrowUp:active-1, ArrowLeft:active-1, PageUp:active-1, Home:0, End:records.length-1};
      if (!(e.key in keys)) return;
      const target = clamp(keys[e.key], 0, records.length - 1);
      if (active === target) return;
      e.preventDefault();
      go(target, false);
    });
    scroll.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button,input')) return;
      drag = {id:e.pointerId, x:e.clientX, y:e.clientY, top:scroll.scrollTop};
      scroll.setPointerCapture(e.pointerId);
    });
    scroll.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = drag.x - e.clientX, dy = drag.y - e.clientY;
      const delta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
      if (Math.abs(delta) < 4) return;
      scroll.dataset.dragging = 'true';
      scroll.scrollTop = drag.top + delta;
    });
    function endDrag() {
      if (scroll.dataset.dragging) go(Math.round(scroll.scrollTop / step), true);
      drag = null;
      delete scroll.dataset.dragging;
    }
    scroll.addEventListener('lostpointercapture', endDrag);
    scroll.addEventListener('pointercancel', endDrag);
    reduced.addEventListener('change', paintScroll);

    return {
      element:root,
      setEvents(items, preferred) {
        records = items;
        active = -1;
        cards = records.map(createCard);
        deck.replaceChildren(...cards);
        ticks.replaceChildren(...records.map(event => {
          const dot = el('i');
          dot.dataset.track = event.track;
          return dot;
        }));
        root.hidden = !items.length;
        range.max = String(Math.max(1, items.length));
        range.disabled = items.length < 2;
        distance.style.height = Math.max(0, records.length - 1) * step + 'px';
        const index = Math.max(0, records.findIndex(item => item.id === preferred));
        go(index, false);
      },
      restore() { if (active >= 0) go(active, false); },
      destroy() {
        cancelAnimationFrame(frame);
        clearTimeout(settleTimer);
        reduced.removeEventListener('change', paintScroll);
      }
    };
  };
})();
