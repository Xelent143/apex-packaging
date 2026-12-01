export const HOLIDAY_PROMOTION = Object.freeze({
  code: 'HOLIDAY20',
  percent: 20,
  startsAt: '2026-12-01T05:00:00.000Z',
  // Inclusive through 10 January 2027, 11:59:59 pm in London, Ontario (Eastern time).
  endsAtExclusive: '2027-01-11T05:00:00.000Z',
  displayEnd: 'January 10, 2027',
  quoteHref: '/contact?offer=HOLIDAY20#holiday-quote-offer'
});

export function isHolidayPromotionActive(now = Date.now()) {
  const timestamp = new Date(now).getTime();
  return timestamp >= Date.parse(HOLIDAY_PROMOTION.startsAt)
    && timestamp < Date.parse(HOLIDAY_PROMOTION.endsAtExclusive);
}

export function normalizeHolidayOfferFields(fields, now = Date.now()) {
  if (fields.holidayOffer === HOLIDAY_PROMOTION.code && isHolidayPromotionActive(now)) {
    fields.holidayOffer = 'HOLIDAY20 — Christmas & New Year: 20% off first order; customer confirms first-order status; valid through January 10, 2027 (Eastern time).';
  } else {
    delete fields.holidayOffer;
  }
  return fields;
}

export function applyHolidayPromotionWindow(html, now = Date.now()) {
  if (isHolidayPromotionActive(now)) return html;
  return html
    .replace(/<template data-holiday-boundary="start"><\/template>[\s\S]*?<template data-holiday-boundary="end"><\/template>/g, '')
    .replace(/\sdata-holiday-season="2026"/g, '')
    .replace(/(data-holiday-expired="true")\s+hidden(?:="(?:true)?")?/g, '$1');
}
