// Public pages only. Keep preview visits, signed URLs and form data out of analytics.
(() => {
  if (!['ampawssadors.com', 'www.ampawssadors.com'].includes(location.hostname)) return;
  const op = window.op = (...args) => op.q.push(args);
  op.q = [];
  op('init', {
    clientId: '84eaf3a2-f0b7-4215-8a5d-04defa485fef',
    apiUrl: 'https://api.op.simplebytes.com',
    trackScreenViews: true,
    trackOutgoingLinks: true,
    filter(event) {
      if (event.type !== 'track') return false;
      const props = event.payload.properties;
      for (const key of ['__path', '__referrer', 'href']) {
        if (!props[key]) continue;
        try {
          const url = new URL(props[key], location.origin);
          props[key] = url.origin + (key === '__path' ? url.pathname : '');
        } catch {
          delete props[key];
        }
      }
      delete props.text;
      return true;
    },
  });
  const script = document.createElement('script');
  script.src = 'https://openpanel.dev/op1.js';
  script.referrerPolicy = 'no-referrer';
  document.head.appendChild(script);
})();
