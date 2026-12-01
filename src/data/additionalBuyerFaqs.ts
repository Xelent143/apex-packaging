// FAQ-only coverage added following the December 1, 2026 buyer review.
export const additionalBuyerFaqs: Record<string, { q: string; a: string }[]> = {
  "/blog/barcode-verification-custom-retail-boxes": [
    {
      "q": "Is a phone scan enough to approve a retail carton barcode?",
      "a": "A successful scan shows that one device read one sample; it does not establish print quality for a retailer's scanning environment. Agree the required symbol, placement and verification evidence with the retailer. Review a representative finished carton, including its board, ink, coating and assembly, and retain the report with the exact artwork revision."
    },
    {
      "q": "Can foil or a window sit next to the barcode?",
      "a": "Reserve the required quiet zones and avoid folds, seams, windows or reflective effects interfering with the symbol. Confirm the layout with current GS1 and retailer requirements before tooling. Test the finished construction, since moving a code on a PDF does not establish readability after printing and conversion."
    },
    {
      "q": "Can the same barcode artwork be used for Canada and the USA?",
      "a": "The brand owner must confirm the product identifier and retailer requirements for each item and market. Do not change or reuse an identifier solely because the box dimensions match. Include the approved code file, size, position and version in the packaging brief, and verify the final printed pack."
    }
  ],
  "/blog/box-assembly-labour-cost-break-even": [
    {
      "q": "How do I decide whether an auto-bottom carton is worth the extra price?",
      "a": "Time the complete packing task with the same contents, workers and acceptance standard for both structures. Convert the measured saving into cost per usable pack, then compare the quoted carton premium, setup, freight and rejects. Faster assembly may release capacity without reducing paid labour, so distinguish those two benefits before approving the purchase."
    },
    {
      "q": "What should a packing-time trial include?",
      "a": "Include opening, loading, inserting leaflets, closing, labelling and handling rejects wherever those steps are part of the finished task. Trial representative product sizes and awkward configurations rather than only the easiest pack. Record conditions and sample counts so suppliers and packing teams can compare the same process."
    },
    {
      "q": "What else should Canadian and US buyers compare besides labour savings?",
      "a": "Compare the same delivered quantity, currency, tooling, freight, storage space and damage performance. Confirm CAD or USD and the destination's delivery and customs responsibilities. A labour-saving structure still needs approved fit, closure and print; an estimated assembly saving is not evidence that the full packout will survive delivery."
    }
  ],
  "/blog/box-sealing-tape-cost-per-carton": [
    {
      "q": "Why is the cheapest tape roll not always the cheapest carton seal?",
      "a": "Compare usable roll length, tape width, strips per carton, overlaps, waste and the number of acceptable seals produced. Include dispenser compatibility and rework. Confirm common units and CAD or USD before comparing quotations; price per roll alone can hide a shorter roll or a different sealing pattern."
    },
    {
      "q": "How should I test tape for cold or recycled-board cartons?",
      "a": "Use the proposed tape on the actual carton surface with the intended application equipment. Agree application temperature, storage exposure, dwell time and acceptance checks. A tape that bonds in a warm office may behave differently on cold or dusty board, so approve the complete tape-and-carton combination."
    },
    {
      "q": "What should a repeat tape order specify?",
      "a": "Record tape construction, width, usable length, thickness basis, adhesive reference and approved application settings. Retain the trial and carton specification, and require review of substitutions. Recheck performance when board coatings, recycled-content stock, warehouse conditions or sealing equipment change rather than assuming the same roll colour means equivalent tape."
    }
  ],
  "/blog/corrugated-box-fit-dimensional-tolerances": [
    {
      "q": "Should I quote internal or external box dimensions?",
      "a": "Identify both when relevant, label length, width and depth consistently, and state whether measurements refer to a flat blank, erected empty box or sealed pack. Use one unit system or an agreed conversion. Internal clearance controls product fit; sealed external dimensions affect case packing, storage and carrier billing."
    },
    {
      "q": "How do I approve a box for products that vary in size?",
      "a": "Compare the largest allowed product with the smallest allowed usable cavity, including wraps and inserts. Also check the smallest product in the largest box for excess movement. Use representative samples and an agreed tolerance record; fitting one nominal product into one prototype does not establish fit across the production range."
    },
    {
      "q": "Do Canada and US orders need different dimensional specifications?",
      "a": "The fit requirement follows the product and construction, rather than the country alone. Agree inches or millimetres, conversion precision, tolerances and measurement method before tooling. Separately check the destination's carrier dimensions and receiving requirements, because a rounded freight dimension is not an engineering fit tolerance."
    }
  ],
  "/blog/corrugated-box-order-warehouse-capacity": [
    {
      "q": "How many flat cartons can I safely order for my warehouse?",
      "a": "Start with usable receiving and storage capacity after allowing for access, segregation, working stock and other materials. Obtain the supplier's bundle and pallet dimensions and stacking limits. Compare the proposed delivery against that capacity rather than dividing an empty room's volume by the nominal box size."
    },
    {
      "q": "Can scheduled releases solve a storage shortage?",
      "a": "They may help if the supplier confirms production quantity, storage location, release quantities, notice periods and responsibility for stock in writing. Compare the full commercial arrangement, including freight per release and ownership of unused stock. Do not assume a blanket purchase order automatically includes free storage or guaranteed release dates."
    },
    {
      "q": "What should a multi-location carton quote include?",
      "a": "List quantities and receiving details for each Canadian postal code or US ZIP code, plus dock access and appointment requirements. Ask for delivered pricing and currency by destination. Keep stock revisions and receiving status identifiable so cartons reserved for one location or artwork version are not counted as available everywhere."
    }
  ],
  "/blog/corrugated-box-sample-approval-checklist": [
    {
      "q": "Can a digital proof replace a corrugated box sample?",
      "a": "A digital proof is useful for layout and copy, but does not demonstrate usable clearance, loaded closure or packing-line operation. Request a structural sample for fit and an appropriate printed or finished reference where appearance matters. Confirm what each sample represents, its limitations, charges and the approvals required before production."
    },
    {
      "q": "What must be included in a loaded sample approval?",
      "a": "Use the final product, cushioning, inserts, leaflets, closure and labels. Check measurement, packing, removal and the intended handling route, retaining the exact material and artwork revisions. Agree who signs off and which tests are separate; passing a fit check does not establish parcel or pallet performance."
    },
    {
      "q": "What should Canadian and US buyers retain after sample approval?",
      "a": "Keep the signed specification, drawing, material grade, artwork revision, sample identifier and agreed acceptance criteria. Attach any test or print-verification evidence to that revision. Confirm the quoted production and destination delivery milestones, and require review if the supplier proposes a substitute material or the product changes."
    }
  ],
  "/blog/corrugated-shipping-boxes-for-heavy-ecommerce-orders-2026-09-14": [
    {
      "q": "Does a higher ECT rating guarantee protection for a heavy parcel?",
      "a": "No. The completed pack also depends on box geometry, board construction, cushioning, closure, product restraint and distribution conditions. Use ECT as one specified property and validate the actual loaded packout. Heavy or concentrated loads may require blocking or reinforcement that a higher rating alone cannot provide."
    },
    {
      "q": "Can one heavy-duty carton be used for parcel and pallet shipping?",
      "a": "Assess both routes explicitly. Individual parcels and stacked pallet loads face different handling and compression conditions. Document the final packed weight, orientation, closure and cushioning, then agree the relevant validation scope; approval for warehouse stacking should not be treated as proof for courier delivery."
    },
    {
      "q": "What information is needed to quote heavy shipping boxes for Canada or the USA?",
      "a": "Provide usable dimensions, packed weight, concentrated or sharp loads, current damage evidence, packing method and route. Include quantity, print requirements and receiving postal or ZIP code. Compare material grade, inserts, tooling, samples, currency and full delivery responsibilities rather than selecting solely on price per empty carton."
    }
  ],
  "/blog/custom-mailer-boxes-for-subscription-brands-2026-09-12": [
    {
      "q": "How can a subscription mailer accommodate changing monthly products?",
      "a": "Map the permitted product combinations and their dimensional and weight ranges before fixing the box. Trial the smallest, largest and most fragile combinations with the proposed insert or restraint. Keep a rule for when a new assortment needs a revised packout rather than relying on extra loose fill each month."
    },
    {
      "q": "Should subscription packaging include a return closure?",
      "a": "Include it when the return process requires the customer to reuse the package. Trial opening, repacking, reclosing and return-label placement with the actual contents. Confirm whether adhesive strips or tear features are included in the quotation; an easy-opening mailer is not automatically suitable for a second journey."
    },
    {
      "q": "How should I plan subscription-box reorders across Canada and the USA?",
      "a": "Forecast consumption by approved box and insert revision, including trial use and reserve stock. Separate artwork approval, production and freight milestones, and provide each receiving postal or ZIP code. Confirm currency and release terms; changing an insert or product assortment may require a new approval even when the exterior artwork stays the same."
    }
  ],
  "/blog/custom-packaging-rfq-template-12-specs-buyers-include": [
    {
      "q": "What should I send if I do not know the correct board grade?",
      "a": "Send the actual product dimensions, weight, fragility, packing process, delivery route and any current packaging sample or failure evidence. Mark board selection as a supplier proposal rather than guessing. Ask competing suppliers to identify their proposed construction and validation assumptions so their quotations can be compared fairly."
    },
    {
      "q": "How should an RFQ compare Canadian and US delivered prices?",
      "a": "Use one line per SKU and destination, with identical quantities, dimensions, materials and print scope. Confirm CAD or USD and separate tooling, samples, freight, clearance, duties, taxes and final-delivery services. State who is responsible for each item; supplier location alone does not determine origin or preferential tariff eligibility."
    },
    {
      "q": "Should I include regulatory and sustainability requirements in the first brief?",
      "a": "Yes. State the product, intended contact or use, destination markets, required evidence and the exact claim or retailer rule to be met. Have the responsible reviewer confirm these requirements before print. Generic terms such as food-grade, eco-friendly or compliant do not identify the construction or documents the supplier must quote."
    }
  ],
  "/blog/ect-explained": [
    {
      "q": "Is ECT a maximum product-weight rating?",
      "a": "No. ECT describes edgewise compression performance of the corrugated board under a specified test. It does not establish the maximum safe content weight or guarantee the strength of the finished pack. Box geometry, board construction, humidity, stacking, closure and product support also need review for the actual use."
    },
    {
      "q": "Should I automatically upgrade from ECT-32 to ECT-44?",
      "a": "First identify the observed failure and intended handling conditions. A higher board rating may help some compression requirements, but cannot substitute for correctly sized packaging, load restraint or a suitable closure. Request a specification comparison and validate the final packed construction rather than choosing from a weight table alone."
    },
    {
      "q": "What should a corrugated-strength quotation record?",
      "a": "Specify the agreed test property and grade, flute, wall construction, liner or print surface, dimensions and loaded configuration. Include storage and route conditions and any buyer-required validation. For Canadian and US deliveries, compare the same construction and destination terms; similar ECT values do not make all other packaging properties identical."
    }
  ],
  "/blog/folding-carton-crease-cracking-approval": [
    {
      "q": "Will heavier paperboard always stop cracking at a carton fold?",
      "a": "No. Board construction, grain direction, scoring, ink coverage, coating and folding conditions can all contribute. Ask for a controlled comparison that identifies the proposed change. Evaluate production-representative folded samples on the actual artwork rather than assuming a heavier stock or a plain white mockup resolves the defect."
    },
    {
      "q": "What should a carton crease trial show before approval?",
      "a": "Record the board, grain direction, crease tooling, print and finish, folding method and conditioning. Compare the affected panels under agreed viewing conditions and retain acceptable and unacceptable references. A visual prototype may not reproduce the production converting process, so establish what the trial does and does not demonstrate."
    },
    {
      "q": "How should buyers specify fold appearance for repeat orders?",
      "a": "Tie appearance limits and inspection points to the approved material and artwork revision, including prominent dark panels. Agree sampling and review responsibilities before ordering. Canadian and US receiving teams should use the same accepted reference; a general instruction such as no cracking is less reviewable than documented boundary samples."
    }
  ],
  "/blog/how-to-choose-material-for-a-stand-up-pouch": [
    {
      "q": "Can I choose a pouch material from fill weight alone?",
      "a": "No. Fill volume, product density, moisture or oxygen sensitivity, light exposure, filling conditions, seals and shelf-life targets also matter. Request the proposed laminate structure and relevant barrier data with test conditions. A pouch sold as Mylar or paper-look does not identify its complete construction or performance."
    },
    {
      "q": "What should I test on a filled stand-up pouch?",
      "a": "Check standing stability, usable fill area, seal clearance, zipper operation, tear opening and any window or valve. Use the intended product and filling equipment. Shelf-life or barrier decisions need separate evidence for the actual product and storage conditions; a pouch that stands well is not necessarily a validated barrier pack."
    },
    {
      "q": "What food-contact evidence should Canadian and US pouch buyers request?",
      "a": "Describe the food, filling temperature, contact duration and storage conditions, and identify every contact layer. Request documentation for that proposed use and have the responsible food-safety reviewer confirm market requirements. A generic food-grade statement, recycled-content claim or approval for a different laminate is not a substitute."
    }
  ],
  "/blog/low-moq-custom-packaging-for-test-launches-artwork-and-print-guide-2026-11-25": [
    {
      "q": "How small should a packaging pilot order be?",
      "a": "Define the uncertainty first: product fit, print appearance, packing labour, shipping performance or demand. Choose enough representative packs to answer that question and retain records, while respecting the supplier's specification-dependent minimum. A small print run cannot validate a different future construction unless its limitations are understood."
    },
    {
      "q": "What should a low-volume pilot quotation separate?",
      "a": "Ask for unit cost, setup and tooling, artwork preparation, samples, testing scope and destination freight. Confirm CAD or USD and quantities per size or design. Compare the cost of usable evidence and acceptable packs rather than assuming the lowest unit price produces the best launch decision."
    },
    {
      "q": "Can a pilot sample guarantee that the scaled-up order will be identical?",
      "a": "Only the agreed specification and change controls define what carries forward. Record board, print process, finish, insert, artwork and acceptance criteria. Confirm differences between the pilot and proposed production method, and approve substitutions or new tooling before the larger run rather than treating a successful prototype as a universal production guarantee."
    }
  ],
  "/blog/luxury-rigid-boxes-premium-products-structure-inserts-finishes": [
    {
      "q": "What should a rigid-box sample demonstrate beyond its appearance?",
      "a": "Pack the actual product and accessories, then review insert restraint, lid or drawer fit, opening effort, removal and decorative surface marking. Confirm whether the sample represents final production materials and finishes. A digital rendering cannot establish opening feel, material compatibility or transport protection."
    },
    {
      "q": "Can a premium rigid box be shipped without an outer carton?",
      "a": "Treat it as presentation packaging unless the complete loaded system has been validated for the intended route. Assess an outer shipper, cushioning and secure closure as needed to protect the box and contents. Keep carrier labels away from presentation surfaces and agree the tested configuration before parcel dispatch."
    },
    {
      "q": "How should Canadian and US buyers compare rigid-box prices?",
      "a": "Compare identical usable dimensions, board, wrap, finish, insert, accessories and assembly format. Separate tooling and sample costs and include storage volume and freight. Confirm quote currency and cross-border responsibilities; a flat-pack magnetic box and an assembled rigid box may have different packing labour and delivered-volume costs."
    }
  ],
  "/blog/matched-packaging-components-complete-kits": [
    {
      "q": "Why can equal box and insert quantities produce fewer complete kits?",
      "a": "Usable kits depend on every required component, its quantity per kit and its accepted condition. A two-piece insert, rejected sleeves or components held for inspection can become the limiting item. Count accepted matched components by revision rather than assuming equal delivery totals equal the same number of ready-to-pack kits."
    },
    {
      "q": "What should a component-based packaging purchase order specify?",
      "a": "List the bill of packaging for one finished kit, quantity per component, approved revisions, usable delivery commitment and treatment of shortages or rejects. Confirm whether components arrive assembled or separate. Agree how mismatches will be identified at receiving before the packing team discovers them during a launch."
    },
    {
      "q": "How should multi-location buyers plan complete-kit deliveries?",
      "a": "Allocate matched usable quantities to each Canadian or US receiving location, including reserve and trial stock. Confirm release dates, destination delivery terms and responsibilities for component assembly. Keep quarantined, damaged or obsolete revisions separate from available stock so one location's apparent surplus does not hide another location's kit shortage."
    }
  ],
  "/blog/one-shipping-box-size-or-several": [
    {
      "q": "Is one standard shipping-box size always cheaper?",
      "a": "No. A simpler carton range can reduce purchasing and storage complexity but increase empty space, cushioning, packing labour and freight on smaller orders. Compare the actual order mix using final sealed dimensions and carrier rates. Retain an exception size where its repeated savings justify its setup and storage costs."
    },
    {
      "q": "What should an order-to-carton comparison include?",
      "a": "Use representative order configurations, their frequency, packed weight and actual external carton dimensions. Include carton price, cushioning, labour, rejects and freight using current service-specific rules. Compare acceptable packouts; a small carton that crushes contents is not a valid low-cost alternative."
    },
    {
      "q": "How do Canadian and US delivery locations affect a carton-size decision?",
      "a": "Destination, carrier, service, rounding rules and billing terms affect freight, so use the actual postal or ZIP-code mix. Confirm currency and receiving charges separately. Do not assume a dimensional-weight divisor or tariff treatment from one route applies to every Canadian and US shipment."
    }
  ],
  "/blog/packaging-artwork-changeover-stock-plan": [
    {
      "q": "Can I simply use up old cartons before changing artwork?",
      "a": "Only if the responsible brand, retailer or regulatory reviewer approves that switching rule for the product and market. Identify the effective date and permitted stock use before ordering replacements. A cosmetic design refresh and a required label correction may need different changeover controls."
    },
    {
      "q": "What should an artwork changeover stock ledger include?",
      "a": "Record usable stock by SKU, artwork revision and location, including supplier-held, in-transit, work-in-progress and quarantined quantities. Name who can release each revision. Do not count obsolete or held cartons as usable merely because the physical box dimensions match the new version."
    },
    {
      "q": "What should a replacement-artwork quotation confirm?",
      "a": "List the new approved files, changeover quantities, tooling or plate changes, sample scope and destination dates. Confirm treatment of remaining stock and repeat-order controls. For Canada and the USA, approve the relevant market copy separately and check language, warnings and retailer instructions before production release."
    }
  ],
  "/blog/parcel-box-size-dimensional-weight-check": [
    {
      "q": "Can I estimate parcel freight from the internal box dimensions?",
      "a": "Use the final sealed external dimensions and packed weight under the chosen carrier's current measurement and billing rules. Internal dimensions help product fit, but do not include the board, closure bulges or other external features that may affect billable size. Check representative production packouts before final approval."
    },
    {
      "q": "Does a smaller carton always save parcel freight?",
      "a": "Only if the acceptable loaded pack crosses a relevant billing boundary or reduces another charge. Compare current quotes for the actual destinations, service and order mix, preserving the required protection. Removing cushioning to reduce dimensions can increase product losses and is not an equivalent packout comparison."
    },
    {
      "q": "Can Canadian and US shipments use the same dimensional-weight calculation?",
      "a": "Confirm each carrier, service, unit system, rounding rule, divisor and minimum charge rather than assuming one formula applies everywhere. Use current contracted rates and the actual postal or ZIP codes. Record those assumptions with the packout so a rate change can be reviewed without confusing it with a structural change."
    }
  ],
  "/blog/poly-bag-thickness-guide": [
    {
      "q": "Is a thicker polybag automatically stronger for my product?",
      "a": "No. Film type, formulation, seams, bag geometry, closures and the product's sharp edges affect performance alongside thickness. Compare the specified construction with an actual loaded trial. A thicker bag may still fail at a seal or be unsuitable for the bagging equipment."
    },
    {
      "q": "How should thickness be stated on a Canadian or US polybag quote?",
      "a": "Identify the unit and tolerance explicitly. A mil is one-thousandth of an inch; millimetres and micrometres are different units. Agree any conversion and whether the stated thickness refers to one film wall. Compare the same usable bag dimensions, material and thickness basis before comparing price or weight."
    },
    {
      "q": "What should I test before ordering polybags in bulk?",
      "a": "Use the actual product and intended packing equipment to check loading, puncture resistance, seam integrity and closure. Identify direct food contact, static protection or retailer-warning requirements separately where applicable. Confirm quantity basis, print versions, CAD or USD and destination delivery terms in the quotation."
    }
  ],
  "/blog/printed-carton-scuff-resistance-approval": [
    {
      "q": "Does a matte or soft-touch finish guarantee scuff resistance?",
      "a": "No. Finish names describe broad appearance or feel, not a universal resistance rating. Specify the actual board, ink, treatment and expected contact. Compare representative finished samples using an agreed method and acceptable appearance limits before choosing a more expensive coating or film."
    },
    {
      "q": "What should a carton rub-test report identify?",
      "a": "Identify the sample construction and artwork revision, test method and edition, rubbing surface, load, cycles or strokes, conditioning and evaluation criteria. Record deviations from the agreed procedure. A claim that a sample passed a rub test is not enough to compare suppliers or define acceptance of production cartons."
    },
    {
      "q": "Can better case packing reduce marks without changing the finish?",
      "a": "It may reduce surface contact, but evaluate the packing arrangement separately from the finish. Trial the actual cartons, dividers, orientation and delivery conditions, retaining comparable evidence. Include any added materials and packing labour in the cost comparison, and agree the accepted configuration for repeat orders."
    }
  ],
  "/blog/rsc-vs-fol-box-styles": [
    {
      "q": "Should fragile products use an RSC or full-overlap carton?",
      "a": "Select the style around load shape, vulnerable areas, access, closure and handling route. Full-overlap flaps can change the construction, but the completed pack still needs suitable board and internal protection. Trial the actual product; a style name alone does not establish damage resistance."
    },
    {
      "q": "When should I consider a telescoping or wraparound box?",
      "a": "Consider it where product geometry, loading access or height variation makes a standard slotted carton awkward. Specify usable overlap, clearance, closure and removal requirements, then test the loaded construction. Confirm tooling, assembly steps and storage volume when comparing it with an RSC."
    },
    {
      "q": "What should Canadian and US buyers compare between box styles?",
      "a": "Quote the same product configuration, required protection, print scope and delivered quantity. Compare board, tooling, closure materials, assembly labour, flat or assembled volume and destination freight. Confirm CAD or USD and delivery responsibilities rather than treating empty-carton unit price as the total cost."
    }
  ],
  "/blog/spare-cartons-order-quantity": [
    {
      "q": "Is there one standard spare-carton percentage I should order?",
      "a": "No. Separate saleable demand from setup trials, expected handling loss, approved reserve and replacement needs. Use documented experience for the same packaging and process, and avoid counting reserve stock twice. New structures or uncertain forecasts may justify a trial before choosing a large reserve."
    },
    {
      "q": "Should spare cartons replace a clear defect and shortage agreement?",
      "a": "No. The purchase specification should separately address delivered quantities, inspection, rejects, shortages and the agreed resolution process. Reserve stock serves operational continuity; it does not establish acceptance of defective packaging. Keep quarantined cartons out of the usable-stock count until the responsible reviewer releases them."
    },
    {
      "q": "What should a spare-stock quotation include for multiple destinations?",
      "a": "List usable demand, trial allowance and reserve by SKU, artwork revision and Canadian or US receiving location. Confirm delivery format, storage capacity, release schedule and currency. Compare freight and setup at the intended quantities, and approve how obsolete or changed artwork affects stock that may remain unused."
    }
  ],
  "/about": [
    {
      "q": "Where is Apex based, and does a delivery city mean there is a local factory?",
      "a": "Apex is based in London, Ontario and coordinates project-specific packaging through overseas production facilities. A Canadian or US service area describes delivery coverage, not a claim that a factory or staffed office exists in every listed city. Confirm production origin, manufacturing arrangements and freight responsibilities for the actual quotation."
    },
    {
      "q": "What should I confirm before selecting Apex for a packaging project?",
      "a": "Provide the product specification, quantities, destination and required in-hand date, then request a written quotation covering materials, printing, tooling, samples and delivery terms. Check the scope and limitations of supporting documents for your particular pack. Minimums, availability and schedules should be confirmed for the project rather than inferred from a general capability statement."
    },
    {
      "q": "Can Canadian and US buyers follow the same approval process?",
      "a": "Both should approve the structure, materials, artwork and any required performance evidence before production. Destination-specific labels, regulatory review, receiving details, customs responsibilities and taxes may differ. Keep the final specification and named approvals together so the production and delivery teams use the same revision."
    }
  ],
  "/contact": [
    {
      "q": "What information should I send to receive a useful packaging quote?",
      "a": "Send product photos, usable dimensions with units, packed weight, quantity per size or design, materials, printing, insert needs and any required documentation. Include a Canadian postal code or US ZIP code and the required in-hand date. If a detail is unknown, identify it as a requirement to resolve rather than guessing."
    },
    {
      "q": "Does submitting an enquiry confirm the price or delivery date?",
      "a": "No. The enquiry starts a specification review. Confirm the written quote, currency, sample and tooling scope, approval milestones, production schedule and destination delivery responsibilities before committing to a launch or purchase order. A requested date or indicative figure is not a confirmed manufacturing or freight booking."
    },
    {
      "q": "How can I request comparable quotes for several products or locations?",
      "a": "Use a separate line for each structural size, artwork version and receiving location, with consistent units and required quantities. Ask for CAD or USD and separate setup, samples and freight. Confirm who handles customs clearance, duties, taxes and special receiving services so the offers cover the same delivered scope."
    }
  ],
  "/sustainability": [
    {
      "q": "Does a kraft appearance or FSC claim mean a finished pack is recyclable?",
      "a": "No. Appearance and fibre-sourcing claims do not establish acceptance in a local recycling program. Review the finished board, coatings, windows, adhesives and inserts, including any separation steps. Request evidence for the specific claim and confirm collection access for the Canadian or US audience before printing disposal instructions."
    },
    {
      "q": "What evidence should support a recycled-content or compostability claim?",
      "a": "Identify the component, claimed percentage or property and the documentation supporting it for the actual supplied construction. Recycled content, recyclability and compostability are separate claims. Compostability evidence also needs the intended conditions and relevant collection or processing route; do not extend a material-level statement to a mixed finished pack without support."
    },
    {
      "q": "Can I change materials to improve disposal without another packaging trial?",
      "a": "Reassess fit, print, sealing, closure and protection when the construction changes. A paper-based substitute may behave differently from foam or film, and a mono-material pouch may need different sealing conditions. Approve the complete system and destination-appropriate claims before reordering rather than treating sustainability and pack performance as interchangeable approvals."
    }
  ],
  "/blog": [
    {
      "q": "Which packaging guide should a Canadian or US buyer start with?",
      "a": "Start with the product and sales channel, then review structure and fit, materials, print approval and delivery planning. Use the guide relevant to the actual packout rather than choosing from a generic price or strength table. For quotations, provide the final packed specification, quantity per version and receiving postal or ZIP code."
    },
    {
      "q": "Are the examples in these guides firm Apex prices or delivery promises?",
      "a": "No. Worked examples explain a comparison and do not establish your quotation, material availability, minimum quantity or delivery date. Confirm the actual construction, currency, tooling, samples, production schedule and freight terms with Apex. Use current carrier and market requirements for the specific project rather than reusing illustrative numbers as an order commitment."
    },
    {
      "q": "Can I use one guide as proof that my packaging meets Canadian and US rules?",
      "a": "No. Guides help prepare a brief and identify evidence to request. The responsible brand, quality or regulatory reviewer must confirm the product's destination-specific requirements and the proposed materials and artwork. A packaging style, decorative finish or generic certification statement does not establish compliance for every product and market."
    }
  ]
};
