export function trackPixelEvent(eventName, params = {}, isCustom = false) {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
      return;
    }
  
    const method = isCustom ? 'trackCustom' : 'track';
    window.fbq(method, eventName, params);
  }
  
  export function trackButtonClick({
    location,
    label,
    eventName = 'Contact',
    isCustom = false,
    extra = {},
  }) {
    trackPixelEvent(
      eventName,
      {
        button_location: location,
        button_label: label,
        ...extra,
      },
      isCustom
    );
  }