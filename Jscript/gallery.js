(() => {
  const labels = {
    'Barrister Blessing': 'Barrister Blessing',
    'Others': 'Other moments',
    'Shot': 'Service moments',
    "Youth's Best Inservice": "Youth’s Best Inservice"
  };
  const photos = (window.GALLERY_PHOTOS || []).map((photo, index) => ({ ...photo, number: index + 1 }));
  const groups = [...new Set(photos.map((photo) => photo.group))];
  const filters = document.querySelector('.gallery-filters');
  const grid = document.querySelector('.gallery-grid');
  const count = document.querySelector('.gallery-count');
  const more = document.querySelector('#load-more');
  const viewer = document.querySelector('.gallery-viewer');
  const viewerImage = document.querySelector('.viewer-image');
  const viewerCaption = document.querySelector('.viewer-caption');
  const viewerCount = document.querySelector('.viewer-count');
  const batchSize = 24;
  const address = () => new URL(location.href);
  const photoUrl = path => new URL('../' + path, location.href).href;
  const groupFromAddress = () => {
    const group = address().searchParams.get('collection');
    return groups.includes(group) ? group : '';
  };
  let selectedGroup = groupFromAddress();
  let shown = 0;
  let viewing = 0;
  let opener = null;

  const filteredPhotos = () => selectedGroup ? photos.filter((photo) => photo.group === selectedGroup) : photos;
  const groupLabel = (group) => labels[group] || group;
  const caption = (photo) => `${groupLabel(photo.group)} · Photo ${photo.number}`;

  function renderFilters() {
    ['', ...groups].forEach((group) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = group ? groupLabel(group) : 'All photos';
      button.dataset.group = group;
      button.setAttribute('aria-pressed', String(group === selectedGroup));
      button.addEventListener('click', () => {
        selectedGroup = group;
        const url = address();
        if (group) url.searchParams.set('collection', group);
        else url.searchParams.delete('collection');
        url.searchParams.delete('photo');
        if (url.href !== location.href) history.pushState(null, '', url);
        shown = 0;
        grid.replaceChildren();
        filters.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        appendPhotos();
      });
      filters.append(button);
    });
  }

  function appendPhotos() {
    const list = filteredPhotos();
    const end = Math.min(shown + batchSize, list.length);
    const fragment = document.createDocumentFragment();
    for (let index = shown; index < end; index++) {
      const photo = list[index];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-tile';
      card.setAttribute('aria-label', `Open ${caption(photo)}`);
      const image = document.createElement('img');
      image.src = photoUrl(photo.thumb);
      image.alt = '';
      image.loading = index < 8 ? 'eager' : 'lazy';
      image.decoding = 'async';
      const label = document.createElement('span');
      label.className = 'tile-label';
      label.textContent = groupLabel(photo.group);
      card.append(image, label);
      card.addEventListener('click', () => {
        opener = card;
        openViewer(index, true);
      });
      fragment.append(card);
    }
    grid.append(fragment);
    shown = end;
    count.textContent = `Showing ${shown} of ${list.length} photos`;
    more.hidden = shown >= list.length;
  }

  function updateViewer() {
    const list = filteredPhotos();
    const photo = list[viewing];
    if (!photo) return;
    viewerImage.src = photoUrl(photo.src);
    viewerImage.alt = caption(photo);
    viewerCaption.textContent = caption(photo);
    viewerCount.textContent = `${viewing + 1} / ${list.length}`;
    document.querySelector('.viewer-prev').disabled = list.length < 2;
    document.querySelector('.viewer-next').disabled = list.length < 2;
  }

  function openViewer(index, record) {
    viewing = index;
    updateViewer();
    if (!viewer.open) {
      viewer.showModal();
      document.body.classList.add('viewer-open');
      document.querySelector('.viewer-close').focus();
    }
    if (record) {
      const url = address();
      url.searchParams.set('photo', String(filteredPhotos()[viewing].number));
      history.pushState({ galleryViewer: true }, '', url);
    }
  }

  function moveViewer(direction) {
    const total = filteredPhotos().length;
    if (!total) return;
    viewing = (viewing + direction + total) % total;
    updateViewer();
    const url = address();
    url.searchParams.set('photo', String(filteredPhotos()[viewing].number));
    history.replaceState(history.state, '', url);
  }

  more.addEventListener('click', appendPhotos);
  document.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  document.querySelector('.viewer-prev').addEventListener('click', () => moveViewer(-1));
  document.querySelector('.viewer-next').addEventListener('click', () => moveViewer(1));
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveViewer(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    viewerImage.removeAttribute('src');
    if (opener) opener.focus();
    const url = address();
    if (url.searchParams.has('photo')) {
      if (history.state && history.state.galleryViewer) history.back();
      else {
        url.searchParams.delete('photo');
        history.replaceState(null, '', url);
      }
    }
  });

  function restoreAddress() {
    const group = groupFromAddress();
    if (group !== selectedGroup) {
      selectedGroup = group;
      shown = 0;
      grid.replaceChildren();
      filters.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.group === group));
      });
      appendPhotos();
    }
    const photoNumber = Number(address().searchParams.get('photo'));
    const index = filteredPhotos().findIndex(photo => photo.number === photoNumber);
    if (index >= 0) openViewer(index, false);
    else if (viewer.open) viewer.close();
  }

  renderFilters();
  appendPhotos();
  restoreAddress();
  window.addEventListener('popstate', restoreAddress);
})();
