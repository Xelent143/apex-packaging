import { buyerFaqSupplements } from './buyerFaqSupplements';
import { remainingBuyerFaqs } from './remainingBuyerFaqs';

type FAQ = { q: string; a: string };

const productQuestions: Record<string, FAQ[]> = {
  'rigid-boxes': [
    { q: 'Which rigid-box style should I order?', a: "Choose a magnetic, lift-off-lid or drawer box around your product arrangement, opening experience and budget." },
    { q: 'Do my rigid boxes need custom inserts?', a: "Specify inserts when products need separation, secure positioning or a controlled presentation." },
    { q: 'Can I ship a rigid box without an outer carton?', a: "Request a protective outer shipper unless the complete rigid-box packout has been validated for your delivery route." }
  ],
  'custom-tuck-boxes': [
  {
    "q": "What is the difference between straight tuck, reverse tuck, snap-lock and auto-bottom boxes?",
    "a": "Tuck styles differ in flap direction; snap-lock bases interlock, while auto-bottoms use pre-glued bases."
  },
  {
    "q": "How do I choose the correct custom tuck-box dimensions?",
    "a": "Measure the finished product at its widest points, including caps, wrappers, labels and any inner tray or insert."
  },
  {
    "q": "Which paperboard and thickness should I use for tuck cartons?",
    "a": "Select board using product weight, carton size, display needs, handling conditions and printing requirements."
  },
  {
    "q": "Can tuck boxes hold bottles, jars or other heavy and fragile products?",
    "a": "They can be considered when the board, bottom construction and internal support are appropriate for the load."
  },
  {
    "q": "What is the minimum order, and can different sizes or designs share a tuck-box run?",
    "a": "Minimums and pricing depend on the size, materials, printing, tooling and quantity per design."
  },
  {
    "q": "How much do printed tuck boxes cost in Canada or the USA, and what should my quote include?",
    "a": "Size, materials, printing, tooling, finishes, quantity and delivery affect the quoted price."
  },
  {
    "q": "Can you print my logo, inside panels, foil, embossing or a window on tuck boxes?",
    "a": "Share your logo, desired printed surfaces, colour references and finish or window requirements."
  },
  {
    "q": "What artwork, barcode and Canadian or US label information should I provide?",
    "a": "Use the current dieline and supply vector logos where available, final copy, colour references and barcode files."
  },
  {
    "q": "Can I approve a structural sample or printed proof before a bulk tuck-box order?",
    "a": "Confirm the sample type, cost, timing and limitations before production approval."
  },
  {
    "q": "Will tuck cartons arrive flat, and can they work with my packing equipment?",
    "a": "Confirm the delivery format, pre-gluing, case quantities and assembly steps in the quotation."
  },
  {
    "q": "How long do custom tuck boxes take, and can Apex deliver to Canada and the USA?",
    "a": "Confirm production and transit separately; timing depends on specifications, approvals, quantity and destination."
  },
  {
    "q": "Are tuck boxes food-safe or recyclable, and what documentation should I request?",
    "a": "Recyclability depends on the finished materials and local collection rules, including any required separation."
  }
],
  'cbd-gift-boxes': [
    { q: 'Can one CBD gift box hold bottles, jars and accessories?', a: "Provide each component’s dimensions and weight so a fitted insert can separate and secure the complete set." },
    { q: 'Does a CBD gift box automatically qualify as compliant packaging?', a: "No; obtain product- and destination-specific regulatory approval before production." },
    { q: 'Can I request child-resistant packaging for a CBD set?', a: "Child resistance requires appropriate evidence for the complete packaging system, not just its closure." }
  ],
  'candle-boxes': [
    { q: 'What measurements do you need for candle packaging?', a: "Send the jar or tin’s maximum dimensions, lid size and filled weight, including any accessories in the set." },
    { q: 'How can I reduce glass-candle damage during shipping?', a: "Use fitted protection and validate the filled candle inside its outer shipping carton." },
    { q: 'Can different candle scents share the same box design?', a: "Use a shared structure where jar sizes match and confirm separate artwork, labels and quantities for each scent." }
  ],
  'cigarette-boxes': [
    { q: 'What cigarette-pack specifications should I provide?', a: "Provide count, dimensions, inner-pack arrangement, closure and destination-approved artwork." },
    { q: 'Can I use the same cigarette-box artwork in Canada and the USA?', a: "Have a qualified compliance reviewer approve separate destination artwork before using one design across both markets." },
    { q: 'Can you reserve space for required warnings and markings?', a: "Provide approved copy and placement specifications so the dieline can allocate the required panels before printing." }
  ],
  'gift-boxes': [
    { q: 'Which gift-box structure is best for my set?', a: "Choose rigid boxes for presentation or validated corrugated mailers for parcel delivery." },
    { q: 'Can I include several products in one gift box?', a: "Send all product dimensions and the preferred arrangement so inserts and removal clearance can be planned together." },
    { q: 'Can gift boxes include ribbons, sleeves or printed interiors?', a: "List each accessory and printed surface in your brief so compatibility, assembly and costs can be quoted." }
  ],
  'jewelry-boxes': [
    { q: 'Can inserts be fitted for rings, necklaces and earrings?', a: "Provide product measurements and display orientation so slots, hooks or cavities can be specified for each piece." },
    { q: 'How do I protect jewelry from scratches inside the box?', a: "Request a suitable lining and secure insert, then check contact surfaces with your actual jewelry sample." },
    { q: 'Are jewelry boxes automatically tarnish-resistant?', a: "No, specify any anti-tarnish requirement and request supporting material documentation before approving the packaging." }
  ],
  'product-boxes': [
    { q: 'Should I order folding cartons, corrugated mailers or rigid boxes?', a: "Choose the format around product weight, fragility, retail presentation and shipping requirements." },
    { q: 'What product dimensions should I send for a quotation?', a: "Send dimensions, packed weight, quantity, materials, artwork, required date and delivery postal or ZIP code." },
    { q: 'Can one box size work for several product versions?', a: "Compare every version’s dimensions and protection needs before approving a shared box or interchangeable inserts." }
  ],
  'sports-boxes': [
    { q: 'Which packaging works for sports equipment and accessories?', a: "Select the board and structure around equipment dimensions, packed weight, sharp edges and the delivery route." },
    { q: 'Can a sports box keep several accessories organized?', a: "Provide the complete kit layout so dividers or fitted inserts can restrain and separate each component." },
    { q: 'Can I order different team designs on the same box structure?', a: "Submit each approved team artwork and quantity so shared tooling and separate print-run costs can be reviewed." }
  ]
};

const additionalProductQuestions: Record<string, FAQ[]> = {
  "rigid-boxes": [
    {
      "q": "What increases the price of a magnetic rigid box?",
      "a": "Size, material, quantity, printing, tooling, finishes and freight determine the quoted price."
    },
    {
      "q": "Can rigid boxes fold flat to reduce storage space?",
      "a": "Collapsible rigid boxes can fold flat; conventional assembled rigid boxes cannot."
    },
    {
      "q": "What should I check before approving a rigid-box sample?",
      "a": "Check wrapped corners, lid alignment, hinge movement and product removal using the complete intended contents."
    },
    {
      "q": "Can foil logos cross the hinge of a rigid box?",
      "a": "Avoid hinge folds unless the supplier validates the foil placement on a sample."
    },
    {
      "q": "How much clearance should a rigid lid have?",
      "a": "Approve lid clearance through a physical sample that accounts for board, wrap and insert thickness."
    },
    {
      "q": "How should rigid boxes be packed for delivery to Canada or the USA?",
      "a": "Use protective master cartons and surface protection suited to the freight route."
    },
    {
      "q": "What determines the minimum quantity for wrapped rigid boxes?",
      "a": "Minimums and pricing depend on the size, materials, printing, tooling and quantity per design."
    }
  ],
  "cbd-gift-boxes": [
    {
      "q": "Can the gift carton replace the sealed CBD product container?",
      "a": "No, unless its complete construction is specifically approved for that primary-packaging use."
    },
    {
      "q": "How should I separate glass tincture bottles in a gift set?",
      "a": "Specify individual insert cavities with suitable neck and base support to limit bottle-to-bottle contact."
    },
    {
      "q": "Can my CBD gift set include a batch-specific information card?",
      "a": "Yes; specify the card size, placement and approved revision in the packing instructions."
    },
    {
      "q": "How can I avoid covering essential CBD product information?",
      "a": "Keep required labels visible or include the required information in approved outer artwork."
    },
    {
      "q": "What should I inspect on a CBD gift-box prototype?",
      "a": "Check each filled container’s fit, closure access, insert removal and the visibility of required product information."
    },
    {
      "q": "Can I price small CBD launch sets separately from repeat orders?",
      "a": "Request separate quotations for the pilot quantity and forecast repeat volume using the same approved set specification."
    },
    {
      "q": "What should I confirm before ordering CBD gift boxes for Canada or the USA?",
      "a": "Approve destination-specific packaging requirements before committing to tooling or print."
    }
  ],
  "candle-boxes": [
    {
      "q": "Can one candle insert accommodate different jar diameters?",
      "a": "Use separate cavities or a validated adjustable design when jar dimensions vary enough to allow movement."
    },
    {
      "q": "Are candle cartons suitable for hot storage conditions?",
      "a": "Confirm suitability against the expected temperature and the candle’s heat limitations."
    },
    {
      "q": "Can a window be added to a candle box?",
      "a": "Request a window sample to assess visibility, carton stiffness and whether the exposed jar needs additional protection."
    },
    {
      "q": "How do I keep candle lids secure inside the carton?",
      "a": "Include the lid profile and retention needs in the insert brief and test the fully packed jar for movement."
    },
    {
      "q": "What changes the cost of a luxury candle carton?",
      "a": "Board, foil, embossing, coatings and artwork variants affect the price."
    },
    {
      "q": "Should candle warning copy be supplied before the proof?",
      "a": "Provide all approved safety and product copy before proof approval so panel space and text placement can be checked."
    },
    {
      "q": "How should candle brands plan Canadian and US seasonal deliveries?",
      "a": "Work backward from the launch date, confirming sample, production and freight milestones."
    }
  ],
  "cigarette-boxes": [
    {
      "q": "Can cigarette cartons be sized for different stick lengths?",
      "a": "Provide exact stick and inner-bundle dimensions so the carton depth and opening clearance match the format."
    },
    {
      "q": "What should I test on a flip-top cigarette carton?",
      "a": "Check hinge durability, lid closure, inner-frame fit and repeated opening with a representative filled pack."
    },
    {
      "q": "Can cigarette packaging include a retail display tray?",
      "a": "Quote the display tray separately with its pack count, shelf footprint and approved presentation requirements."
    },
    {
      "q": "How do I keep cigarette-pack print versions separated?",
      "a": "Assign distinct artwork references and packing labels to every market, product size and approved design revision."
    },
    {
      "q": "Can a printed cigarette carton replace an inner barrier wrap?",
      "a": "Specify inner wrapping independently because a printed outer carton does not establish the required barrier performance."
    },
    {
      "q": "What production tolerances matter for cigarette packing lines?",
      "a": "Confirm carton dimensions, crease positions and feeding tolerances against the packing-line specification."
    },
    {
      "q": "What should a cigarette-box quotation state about regulated artwork changes?",
      "a": "Ask the supplier to state revision cutoffs and reprint costs before approving market-specific printed quantities."
    }
  ],
  "gift-boxes": [
    {
      "q": "Can gift packaging be personalized for corporate recipients?",
      "a": "Specify the names, message variations and quantities so variable print or separate cards can be priced accurately."
    },
    {
      "q": "How do I plan gift boxes for a fixed event date?",
      "a": "Confirm proof, sampling, production and delivery milestones with contingency time before accepting the event schedule."
    },
    {
      "q": "Should my supplier pack the gift contents or only supply boxes?",
      "a": "Agree explicitly who supplies, receives, assembles and dispatches the gift contents."
    },
    {
      "q": "Can I reduce the storage space needed for gift packaging?",
      "a": "Yes; compare flat-folding or collapsible gift boxes with assembled formats."
    },
    {
      "q": "What should I approve for a ribbon closure?",
      "a": "Approve ribbon length, colour, attachment method and tying instructions on a fully assembled gift sample."
    },
    {
      "q": "How do I compare gift-box quotations from Canadian and US suppliers?",
      "a": "Send dimensions, weight, quantity, materials, artwork, required date and delivery location."
    },
    {
      "q": "Can seasonal gift packaging reuse an existing box size?",
      "a": "Yes, if the contents still fit; update sleeves, cards or artwork as needed."
    }
  ],
  "jewelry-boxes": [
    {
      "q": "How can a necklace insert reduce tangling?",
      "a": "Specify chain retention points and a separate space for excess chain, then test the design with the necklace."
    },
    {
      "q": "Can ring boxes fit several band widths?",
      "a": "Test the widest and narrowest rings for secure retention without excessive pressure."
    },
    {
      "q": "What should I check before ordering velvet-style jewelry inserts?",
      "a": "Review fibre shedding, colour transfer, contact softness and fit using the jewelry finish."
    },
    {
      "q": "Will a jewelry presentation box protect an ecommerce shipment?",
      "a": "Add a suitable outer mailer and restraint to protect the retail box and jewelry during parcel handling."
    },
    {
      "q": "Can small jewelry logos be foil stamped clearly?",
      "a": "Submit vector artwork and approve a foil sample to confirm fine lines and small lettering remain legible."
    },
    {
      "q": "What drives the minimum order for custom jewelry packaging?",
      "a": "Minimums and pricing depend on the size, materials, printing, tooling and quantity per design."
    },
    {
      "q": "How should jewelry retailers compare CAD and USD box prices?",
      "a": "Compare matching specifications in one currency, including setup, freight, duties, taxes and delivery charges."
    }
  ],
  "product-boxes": [
    {
      "q": "How should I choose packaging for a retail shelf?",
      "a": "Design around the shelf footprint, display method and required information panels."
    },
    {
      "q": "Can product packaging include a tamper-evident seal?",
      "a": "Specify where opening evidence is needed so the seal placement and carton surface can be evaluated together."
    },
    {
      "q": "What should be included in a product-box reorder record?",
      "a": "Retain the approved dieline, materials, artwork, colour reference and packing instructions."
    },
    {
      "q": "How can I prevent unexpected product-box tooling charges?",
      "a": "Ask the quotation to separate cutting dies, printing plates and insert tooling from recurring unit prices."
    },
    {
      "q": "Can I approve product packaging with a digital proof alone?",
      "a": "No; physical fit, colour or structural performance may require representative samples."
    },
    {
      "q": "What should Canadian and US retailers supply for bilingual packaging layouts?",
      "a": "Provide the final approved language versions and panel priorities before the artwork proof is prepared."
    },
    {
      "q": "Can a product-box trial order use the final production materials?",
      "a": "Yes, if material and print equivalence are explicitly confirmed for the trial."
    }
  ],
  "sports-boxes": [
    {
      "q": "How should I package sports equipment with sharp or projecting parts?",
      "a": "Identify protrusions and contact points so protective guards and internal restraints can be included in the pack design."
    },
    {
      "q": "Can shoe boxes be sized for a full footwear range?",
      "a": "Provide the smallest and largest packed pairs so shared sizes can be compared with dedicated cartons."
    },
    {
      "q": "How do I package sports apparel with equipment in one kit?",
      "a": "Separate soft goods from hard components and sample the complete arrangement to check compression and movement."
    },
    {
      "q": "What should I specify for heavy fitness accessories?",
      "a": "Share the weight distribution and handling route so board strength, base support and lifting needs can be assessed."
    },
    {
      "q": "Can sports packaging include a hanging retail display?",
      "a": "Provide the loaded weight and retailer peg specification so the hang-tab structure can be tested."
    },
    {
      "q": "How can bulky sports packaging affect Canada–USA freight costs?",
      "a": "Request packed carton dimensions and weights because freight pricing can be affected by volume as well as actual weight."
    },
    {
      "q": "What should I approve before a tournament merchandise packaging run?",
      "a": "Approve team artwork, size allocations, kit contents and the delivery schedule against the event’s distribution plan."
    }
  ]
};

export function industryBuyerFaqs(slug: string): FAQ[] | undefined {
  const specific = productQuestions[slug];
  return specific ? [...specific, ...(additionalProductQuestions[slug] ?? []), ...(buyerFaqSupplements[`industries/${slug}`] ?? [])] : remainingBuyerFaqs(`industries/${slug}`);
}
