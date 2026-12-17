(() => {
  const buttons = document.querySelectorAll('.tm-exchange [data-meeting]');
  const paths = {
    'connect-partners': {
      imageAlt: 'Two colleagues walking side by side where two curved ramps meet.',
      label: 'Connect partners',
      headline: 'Get new partners ready for the first shipment.',
      lead: 'Trust.med manages onboarding from start to finish. We coordinate setup and testing directly with your CMOs, 3PLs, distributors and dispensers so you can start shipping sooner.',
      action: 'Book an onboarding call',
      meetingTitle: 'Plan your partner onboarding.',
      outcome: 'Tell us which partners you’re adding. We’ll map out setup and testing around your ship date.'
    },
    'exchange-data': {
      imageAlt: 'Two people passing an orange folder across a sunlit walkway.',
      label: 'Exchange data',
      headline: 'Stop chasing missing data.',
      lead: 'Missing product data can stop a shipment. Trust.med works directly with your CMOs, 3PLs, distributors and dispensers to resolve the issue and get your product moving again.',
      action: 'Book a data exchange call',
      meetingTitle: 'Get stalled shipments moving.',
      outcome: 'Tell us what data your partner is missing. We’ll outline how we can trace the issue and resolve it with them.'
    },
    'change-providers': {
      imageAlt: 'A woman following the sunlit branch of a divided walkway.',
      label: 'Change providers',
      headline: 'Know the cost of switching providers.',
      lead: 'Trust.med puts you in control of your trading partner network. Keep your connections to CMOs, 3PLs, distributors and dispensers even when you switch serialization systems.',
      action: 'Book a transition call',
      meetingTitle: 'Keep your network when you switch.',
      outcome: 'We’ll review which partner connections you can keep and where costs could overlap during the switch.'
    }
  };
  const focus = new URLSearchParams(location.search).get('focus');
  const path = Object.hasOwn(paths, focus) ? paths[focus] : null;
  if (path) {
    const hero = document.querySelector('.tm-exchange .tm-hero');
    const photo = hero.querySelector('.exchange-photo img');
    const asset = '/assets/img/editorial/' + focus + '-architecture';
    hero.dataset.focus = focus;
    photo.alt = path.imageAlt;
    photo.srcset = asset + '-720.webp 720w, ' + asset + '-1254.webp 1254w';
    photo.src = asset + '-1254.webp';
    hero.querySelector('.tm-kicker').textContent = path.label;
    hero.querySelector('h1').textContent = path.headline;
    hero.querySelector('.tm-lead').textContent = path.lead;
    document.getElementById('meeting-title').textContent = path.meetingTitle;
    document.querySelector('.tm-exchange .exchange-outcome').textContent = path.outcome;
    document.querySelectorAll('.tm-exchange .tm-btn--primary').forEach(button => {
      button.textContent = path.action;
    });
  }

  let placement;
  function track(event) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      meeting_placement: placement,
      meeting_page: location.pathname,
      meeting_focus: path ? focus : 'general'
    });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-meeting], a[data-cal-link]');
    if (!link) return;
    placement = link.dataset.meeting;
    if (placement) track('exchange_meeting_click');
  }, true);

  // Leave ordinary links usable until Cal's script can handle the modal.
  function onEmbedLoad(event) {
    if (event.target.src !== 'https://app.cal.com/embed/embed.js') return;
    document.removeEventListener('load', onEmbedLoad, true);
    const cal = window.Cal?.ns?.['partner-introduction-meeting'];
    if (!cal) return;
    for (const button of buttons) button.dataset.calLink = button.pathname.slice(1);
    cal('on', {
      action: 'bookingSuccessfulV2',
      callback() {
        if (placement) track('exchange_meeting_booked');
        placement = undefined;
      }
    });
  }
  document.addEventListener('load', onEmbedLoad, true);
})();
