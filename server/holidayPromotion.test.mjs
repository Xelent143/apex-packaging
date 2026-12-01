import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HOLIDAY_PROMOTION, isHolidayPromotionActive, normalizeHolidayOfferFields, applyHolidayPromotionWindow } from '../shared/holidayPromotion.mjs';

const start = Date.parse(HOLIDAY_PROMOTION.startsAt);
const end = Date.parse(HOLIDAY_PROMOTION.endsAtExclusive);

test('holiday offer includes December 1 through the end of January 10 in Eastern time', () => {
  assert.equal(isHolidayPromotionActive(start - 1), false);
  assert.equal(isHolidayPromotionActive(start), true);
  assert.equal(isHolidayPromotionActive('2027-01-10T23:59:59-05:00'), true);
  assert.equal(isHolidayPromotionActive(end), false);
  assert.equal(isHolidayPromotionActive('invalid-date'), false);
});

test('only the selected current holiday code becomes an offer request in a quote', () => {
  assert.match(normalizeHolidayOfferFields({ holidayOffer: 'HOLIDAY20', product: 'Mailer' }, start).holidayOffer, /20% off first order/);
  assert.deepEqual(normalizeHolidayOfferFields({ holidayOffer: 'OTHER', product: 'Mailer' }, start), { product: 'Mailer' });
  assert.deepEqual(normalizeHolidayOfferFields({ holidayOffer: 'HOLIDAY20', product: 'Mailer' }, end), { product: 'Mailer' });
  assert.deepEqual(normalizeHolidayOfferFields({ product: 'Mailer' }, start), { product: 'Mailer' });
});

test('expired HTML removes all campaign placements and reveals the closed-offer message', () => {
  const block = '<template data-holiday-boundary="start"></template><aside data-holiday-promo>20% OFF</aside><template data-holiday-boundary="end"></template>';
  const html = `<body data-holiday-season="2026">${block}<main>Existing product</main>${block}<section data-holiday-expired="true" hidden>Offer ended</section></body>`;
  assert.equal(applyHolidayPromotionWindow(html, start), html);
  const expired = applyHolidayPromotionWindow(html, end);
  assert.doesNotMatch(expired, /20% OFF|data-holiday-season|data-holiday-boundary|hidden/);
  assert.match(expired, /Existing product/);
  assert.match(expired, /Offer ended/);
});
