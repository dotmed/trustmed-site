(() => {
  const links = document.querySelectorAll('.tm-pricing [data-meeting]');
  let placement;
  function track(event) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, meeting_placement: placement, meeting_page: location.pathname });
  }
  for (const link of links) {
    link.addEventListener('click', () => {
      placement = link.dataset.meeting;
      track('pricing_meeting_click');
    });
  }

  // Keep the direct booking URLs available if the embed cannot load.
  function enableBooking(event) {
    if (event.target.src !== 'https://app.cal.com/embed/embed.js') return;
    document.removeEventListener('load', enableBooking, true);
    const cal = window.Cal?.ns?.['partner-introduction-meeting'];
    if (!cal) return;
    for (const link of links) link.dataset.calLink = link.pathname.slice(1);
    cal('on', {
      action: 'bookingSuccessfulV2',
      callback() {
        if (placement) track('pricing_meeting_booked');
        placement = undefined;
      }
    });
  }
  document.addEventListener('load', enableBooking, true);
})();
