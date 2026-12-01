# Christmas & New Year first-order campaign

User-authorized offer: 20% off each customer's first order, December 1, 2026 through January 10, 2027. The inclusive closing time is 11:59:59 p.m. Eastern time, consistent with Apex's London, Ontario base. No minimum spend, cap or excluded product category has been invented.

Shared placements: top offer bar on every HTML page; winter hero on home and Industries; persistent offer ribbon across all four carousel images; ribbons on shared full-image headers and industry heroes; a garland banner on other pages; seasonal footer across the site. Existing product images and the 1,517 concise FAQs are retained.

Redemption: `/contact?offer=HOLIDAY20#holiday-quote-offer`, with an optional first-order confirmation checkbox in both existing quote forms. The offer request is labelled in the existing quote submission for the team to include in the quotation. The offer details page is `/holiday-offer`. Existing invoice/payment amounts are not silently recalculated; the offer is documented in the approved first-order quotation.

Expiry: shared date-window helper, browser removal for already-open pages, server-side HTML removal after expiry even without JavaScript, expired-offer message, and removal of expired/invalid campaign selections from quote fields. Date boundaries and expiry behavior are covered by tests. No manual scheduled task is required to end the promotion.

## Artwork

Generated with the built-in imagegen tool, not the CLI. WebP optimization preserves the artwork and the garland's alpha channel.

- `public/images/campaigns/holiday-2026/winter-packaging-hero.webp` — primary winter packaging scene, 1774 × 887.
- `public/images/campaigns/holiday-2026/winter-packaging-hero-960.webp` — responsive version of the same scene.
- `public/images/campaigns/holiday-2026/snowy-garland.webp` — transparent snowy foliage, stockings, bells and baubles, 1440 × 480.

The mock boxes use fictional VELQORA branding, preserving the user's earlier preference for fictional mock packaging names. The garland includes a small Apex Packaging tag.

### Hero prompt

Use case: ads-marketing. Create a polished premium Christmas and New Year winter campaign photograph for a custom packaging website, very wide landscape composition, approximately 2:1. Deep evergreen background, snowy pine trees glimpsed through a softly lit window, warm golden fairy lights. Main right-hand 60%: a beautiful decorated Christmas tree, tasteful red-and-gold baubles and brass bells, two red knitted Christmas stockings, a small charming Santa Claus figurine beside a premium display of custom mailer boxes, rigid gift boxes and folding cartons in forest green, burgundy, ivory and gold. Fine snow on the windowsill, cozy luxury festive atmosphere, realistic materials, premium commercial photography. The left-hand 40% is clean quiet dark evergreen negative space for large live website copy, no busy details there. Packaging should have tasteful invented mock brand wordmark 'VELQORA' and a simple invented gold geometric mark, not Apex on mock boxes. No sale lettering, dates, numbers, headlines or other advertising text baked into the picture. No UI, no watermark. Include the tree, stockings, bells and Santa clearly in the product scene. Sharp professional packaging details, magical winter charm without clutter.

### Garland prompt

Use case: ads-marketing. Generate an elegant photorealistic Christmas decoration garland border on a genuinely transparent background, very wide landscape strip approximately 4:1. Snow-dusted real evergreen branches drape along the upper edge and upper left/right corners, warm little gold fairy lights, two beautiful brushed-brass bells, ruby-red baubles, one small red knitted Christmas stocking on each side, subtle white snow. Tasteful premium luxury packaging brand festive styling, realistic photography, restrained gold, burgundy and evergreen colours. Keep the middle and bottom mostly empty transparent so website content below remains unobscured. A tiny elegant gold hanging tag can read 'Apex Packaging'. No sale text, no headline, no dates, no background rectangle, no watermark. This is a decorative raster overlay for the top edge of website banners; clean alpha edges.

## Greeting clarity refinement

Seasonal greetings are enlarged throughout the campaign, with explicit Christmas and New Year wishes from Apex Canada. The footer slogan is a large ivory headline on solid evergreen; garland artwork ends above the copy, and the compact page banner likewise keeps all text below its decorative strip.
