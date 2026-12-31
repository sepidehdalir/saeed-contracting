export type ServiceSeo = {
  title: string;
  description: string;
  sections: { heading: string; text: string }[];
  faqs: [string, string][];
};
export const serviceSeo: Record<string, ServiceSeo> = {
  "general-repairs": {
    title: "Home Repairs & Handyman Help in North Vancouver",
    description:
      "Need home repairs in North Vancouver? Get help with doors, drywall patches, cabinet hardware and trim. Send your repair list to Saeed Contracting.",
    sections: [
      {
        heading: "A repair list that fits the property",
        text: "For a homeowner, the priority might be a door that catches on the frame or damaged trim in a busy hallway. For a strata representative, it may be several small common-area items that need approval together. A small business may need repairs planned around customer access. Separate the essential fixes from cosmetic improvements so the agreed visit addresses the right items first.",
      },
      {
        heading: "Sticking interior doors and loose hardware",
        text: "Tell us whether the door rubs at the top, catches on the floor, swings out of position or closes but will not latch. Include whether the issue began suddenly or developed over time. An isolated hinge or latch adjustment may be straightforward; repeated movement, a damaged frame or a door that affects fire separation may need a different assessment. For cabinet doors, show the hinge and its fixing points before ordering replacement parts.",
      },
      {
        heading: "Small drywall patches and damaged trim",
        text: "Describe whether the damage is a small dent, a hole left by a fitting or a longer damaged edge. Note the approximate dimensions, whether the surface is smooth or textured and whether matching paint is available. Patching, sanding, priming and repainting are distinct parts of the scope. Water stains, recurring cracks, soft drywall or suspected hazardous materials need further assessment before cosmetic repair. We will confirm what can be handled as a small repair.",
      },
      {
        heading: "What affects the repair scope?",
        text: "The number of items is only part of the job. Matching existing hardware, finding a sound fixing point and preparing a damaged surface can affect the approach. Include the age or model of fittings when known, whether a previous repair has failed, and whether the problem changes with use. A photograph supports an initial discussion; it cannot establish the condition behind a wall.",
      },
    ],
    faqs: [
      [
        "Do you take on small handyman jobs in North Vancouver?",
        "Yes, enquiries for small repairs are welcome. Describe each item and its location; we will confirm suitability, access, materials and availability before agreeing on a visit.",
      ],
    ],
  },
  "home-maintenance": {
    title: "Home Maintenance in North Vancouver",
    description:
      "Plan home maintenance in North Vancouver: weatherstripping, caulking touch-ups, door hardware and seasonal upkeep. Request a clearly scoped visit.",
    sections: [
      {
        heading: "Build a seasonal list, not an open-ended visit",
        text: "Start with the places you use every day: entrances, interior doors, accessible seals and frequently used storage. Note what has changed, such as a new draught, a loose handle or a gap in a finish. We can discuss which items fit one maintenance visit and which need further assessment. A list helps homeowners choose priorities without treating every task as equally urgent.",
      },
      {
        heading: "Planning around occupants and shared spaces",
        text: "For a rented home, identify who authorizes the work and who arranges access. In a strata unit, distinguish the owner’s maintenance responsibilities from common property before scheduling. Small workplaces should flag rooms that must stay usable during the visit. We confirm the tasks rather than promising an inspection, a fixed maintenance package or an emergency response.",
      },
    ],
    faqs: [
      [
        "What should go on a home maintenance checklist?",
        "List the location, the symptom and your priority for each item. Add photos of worn weatherstripping, gaps or loose fittings, and identify any recurring moisture issue so the scope can be assessed before work is booked.",
      ],
    ],
  },
  "furniture-assembly": {
    title: "Furniture Assembly in North Vancouver",
    description:
      "Furniture assembly in North Vancouver for beds, desks, dressers and storage. Share product links and access details to request a quote.",
    sections: [
      {
        heading: "Prepare for assembly before delivery day",
        text: "Product details make a better starting point than a box count. Send a link or model number for each item, quantities and whether all packages have arrived. Note the room where each piece will be used and the route from the delivery point. A bed frame, wardrobe and small desk can require very different floor space, tools and handling arrangements.",
      },
      {
        heading: "Homes, rental units and small offices",
        text: "For an apartment move-in, confirm elevator and loading arrangements with the building. For an office, identify where assembled desks and storage should sit so access routes remain clear. Manufacturer-required anchoring needs a suitable wall and permission to fix into it. Missing hardware, damaged panels or an unsuitable anchoring location must be resolved before the item is considered ready for use.",
      },
    ],
    faqs: [
      [
        "Can you assemble several items during a move-in?",
        "Send the complete product list, quantities and delivery dates. We will review the assembly scope and building access together before confirming whether the work can be grouped into one appointment.",
      ],
    ],
  },
  "tv-mounting-installations": {
    title: "TV Mounting in North Vancouver",
    description:
      "TV mounting in North Vancouver for homes and condos. Plan bracket fit, wall permissions and furniture layout before requesting an installation quote.",
    sections: [
      {
        heading: "Plan the screen position before drilling",
        text: "Include the TV model, bracket model, screen size and a straight-on photo of the wall. Think about seated viewing height, nearby furniture and how a moving bracket will be used. A preferred location still needs suitable support and fixings. We review the actual wall rather than assuming that every drywall, masonry or fireplace location can accept the same installation.",
      },
      {
        heading: "Permission and cable planning matter",
        text: "In a North Vancouver condo or strata building, check drilling rules and permissions before arranging work. A small workplace may also need the screen positioned around desks or customer seating. Our current scope includes surface cable organization, not changes to power outlets or concealed power wiring. Identify the existing outlet and equipment locations so a realistic mounting plan can be discussed.",
      },
      {
        heading: "Condo move-in installation checklist: plan the whole wall",
        text: "Before the TV, console and shelving arrive, make a simple sketch of the intended arrangement. Mark the widths of the furniture, open door and drawer space, nearby windows, existing outlet positions and the clear walking route. Include a photo of the empty wall where possible. If the console is not yet assembled, share its product dimensions instead of guessing the final height. This helps the installer plan the TV position around the furniture rather than discover a conflict after mounting.",
      },
      {
        heading: "Make mounting and furniture anchoring part of the same plan",
        text: "List each item that needs wall fixing separately from the items that only need assembly. Keep the manufacturer instructions, TV bracket details, anti-tip hardware and product labels available. Young children can pull or climb on unsecured furniture, so treat the required anti-tip work as part of completing the installation, not an optional finishing task. Health Canada's furniture and television tip-over guidance recommends securing furniture and TVs appropriately. If the wall, hardware or permission is unsuitable, resolve that issue before using the affected item.",
      },
      {
        heading: "Check what is ready before booking a combined visit",
        text: "Confirm that the building permits the intended fixings and when noisy work is allowed; if you rent, also confirm the owner's permission where needed. Tell us which products have arrived, which still need delivery, and whether installation areas will be clear when we visit. In the quote form, select TV Mounting & Installations and include any furniture assembly or minor wall repair on the same list. We will review the scope, suitability and timing, and confirm whether the tasks can be coordinated or need separate visits.",
      },
    ],
    faqs: [
      [
        "Can you mount a TV in a condo or on a concrete wall?",
        "Suitability depends on the wall, TV and bracket, fixing requirements and building permissions. Share those details before booking. A site assessment may be needed, and some locations may not be suitable.",
      ],
      [
        "Can I request furniture assembly and TV mounting together when moving in?",
        "Yes. Include the item list, TV and bracket models, furniture dimensions, delivery dates and building permissions. We will review each task and confirm whether the approved installations can be grouped into one visit; readiness and suitable fixings matter more than a fixed appointment promise.",
      ],
    ],
  },
  "painting-finishing": {
    title: "Interior Painting & Finishing in North Vancouver",
    description:
      "Interior painting in North Vancouver for rooms, doors and trim. Discuss surface preparation, paint matching and rental refreshes with Saeed Contracting.",
    sections: [
      {
        heading: "Define surfaces, preparation and finish together",
        text: "A room refresh may include walls only, while another job also needs ceilings, doors, baseboards or repairs. List those surfaces separately and provide approximate dimensions and ceiling heights. Tell us about staining, flaking or earlier moisture damage before selecting paint. Painting over a visible symptom does not address an unresolved source of damage.",
      },
      {
        heading: "Work around the people using the space",
        text: "For homeowners, identify furniture that cannot be moved and rooms that must remain accessible. Rental turnover work depends on access between occupants and the agreed finish standard. Strata common areas and small businesses may have limited work windows or surfaces that need to remain in use. Preparation, protection, drying conditions and a review of the finished surfaces belong in the scope discussion.",
      },
    ],
    faqs: [
      [
        "What details help you quote interior painting?",
        "Send the rooms and surfaces to be painted, approximate sizes, ceiling heights, photographs of damage and any existing paint labels. Let us know about furniture, access and timing so preparation and painting can be considered together.",
      ],
    ],
  },
  "deck-fence-repairs": {
    title: "Deck & Fence Repair in North Vancouver",
    description:
      "Deck and fence repair in North Vancouver for damaged boards, leaning fence sections and sticking gates. Learn what to report after wet weather.",
    sections: [
      {
        heading: "Deck repairs: look beyond the top surface",
        text: "A split or soft board may be the visible part of a larger condition. Share photos of the affected boards and accessible surrounding areas, and report movement without testing an unsafe section. A small board repair is different from work involving supports, connections or a larger structure. We confirm what falls within the repair scope before proposing work.",
      },
      {
        heading: "Fence and gate repairs: identify the source of movement",
        text: "For a gate that drags or a loose fence section, photograph the hinges, latch, posts and surrounding ground where visible. Fixing a latch alone may not resolve movement elsewhere. Tell us whether the boundary is shared and who can authorize the work. For strata properties, confirm responsibility for the fence or deck before scheduling; weather and material condition also affect suitable repair timing.",
      },
      {
        heading: "After heavy rain: what to note from a safe location",
        text: "North Vancouver's wet weather can reveal changes that are less obvious on a dry day. Once conditions are safe, note when you first noticed the problem, whether it appears only after rain and whether water collects near the affected board, gate or fence post. Take a wider photo showing where the damage sits and a closer photo only if you can reach the area safely. A ground-level view is enough to start; do not climb, enter unstable ground or move heavy objects for a photograph. A dark patch or standing water alone does not establish rot or its cause.",
      },
      {
        heading: "Decide what needs an assessment before repair",
        text: "A damaged surface board or gate latch may be a manageable repair, but visible sagging, a displaced support, unexpected separation or a railing that moves are reasons to keep people away from the affected structure and arrange a qualified assessment. Do not walk on a suspect deck or lean on the railing to check it. For a leaning fence section near a path, keep people clear of the area. For shared or strata property, notify the authorized property representative before arranging work. We review the reported condition and distinguish minor repairs from work needing separate specialist assessment.",
      },
      {
        heading: "Make a wet-weather repair request useful",
        text: "Choose Deck & Fence Repairs on the quote form. Include the city, whether the deck is at ground level or elevated, the affected section, material if known, recent changes, a safe-access route and photos taken from safe locations. Note any shared boundary, restrictions and preferred timing. Rain, surface condition and material requirements may affect when a specific task can be carried out; we will discuss the proposed scope and suitable timing before scheduling.",
      },
    ],
    faqs: [
      [
        "Do you offer complete deck rebuilds or new fence installations?",
        "This page covers clearly scoped repairs to existing decks, fences and gates. Send the condition and extent of the problem so we can confirm whether a repair is appropriate; a larger replacement or structural project needs a separate assessment.",
      ],
      [
        "Can I request a deck or fence repair during the rainy season?",
        "Yes, you can send a request with a description, photos from a safe position and the timing you have in mind. Whether a particular repair can proceed depends on the conditions, material and scope; we will discuss suitable timing rather than promise work in every weather condition.",
      ],
    ],
  },
  "yard-exterior-work": {
    title: "Yard Cleanup & Exterior Work in North Vancouver",
    description:
      "Small yard cleanup and exterior maintenance jobs in North Vancouver. Share photos, access and disposal needs for a practical project quote.",
    sections: [
      {
        heading: "Make the cleanup boundary clear",
        text: "Photograph the areas you want included and distinguish loose leaves or debris from items that should stay. Describe the route to the yard, steps, gates and any limited working space. A small paved area with easy access is a different task from several areas on a sloped property. The quote should identify collection areas and what happens to the material afterward.",
      },
      {
        heading: "Exterior tasks for shared and occupied properties",
        text: "A homeowner may want patio furniture assembled alongside a light tidy-up; a strata representative may need an approved list for accessible common areas. Small businesses should identify customer routes that must stay open. Confirm site bins or disposal arrangements before work begins. Major landscaping, large tree work and tasks outside the agreed accessible area are not assumed to be included.",
      },
    ],
    faqs: [
      [
        "Can yard cleanup be combined with minor outdoor repairs?",
        "Include both lists and photos in your request. We can review access, materials and disposal together, then confirm which tasks fit the agreed visit and which need separate planning.",
      ],
    ],
  },
  "property-maintenance": {
    title: "Property Maintenance in North Vancouver",
    description:
      "Property maintenance in North Vancouver for rental turnover repairs, strata and small businesses. Plan touch-ups, minor repairs and an approved work list.",
    sections: [
      {
        heading: "Turn a maintenance list into an approved scope",
        text: "For a strata council or property manager, clear authorization matters as much as the task list. Identify the person who approves work, the location of each item and any spending or documentation requirements to discuss before scheduling. Distinguish common-area repairs from work inside individual units. We confirm the agreed tasks instead of assuming a request covers an entire building.",
      },
      {
        heading: "Plan rental turnover and business access",
        text: "For a rental turnover, share the access window, repair priorities and surfaces that need touch-ups. For a small business, flag opening hours, customer access and work areas that cannot be interrupted. Photographs, product details and a contact on site help the scope discussion. Repeat visits can be discussed, but frequency, availability and reporting arrangements need agreement for the specific property.",
      },
      {
        heading: "Rental turnover repair checklist: start room by room",
        text: "Before a new tenant moves in, walk the unit when you have authorized access. At the entry and in bedrooms, note sticking doors, damaged trim, loose handles and small wall damage. In living areas, list wall patches, scuffed paint and damaged baseboards. In kitchens and bathrooms, note loose cabinet hardware and visible damage to finishes; flag active leaks, persistent dampness or other conditions that need assessment rather than covering them up. Record the room, the specific item, its condition and a clear photo. Keep personal items, tenant information and access codes out of quote attachments.",
      },
      {
        heading: "Schedule repairs before the final touch-ups",
        text: "Group the list into items that need assessment, repairs that can be scoped now and finish touch-ups. For example, discuss damaged trim or door adjustments before the final paint work, and allow time for surface preparation and drying. Include the intended handover date, any building work-hour restrictions and the person authorized to approve changes. This order helps avoid repainting an area that still needs repair. Use the BC Residential Tenancy Branch condition inspection report separately as applicable; a contractor's repair list does not replace it or decide who is responsible for damage.",
      },
      {
        heading: "Put the repair list into your quote request",
        text: "Choose Property Maintenance in the quote form and describe the unit or common-area location, task list, priorities, photos, access window and proposed completion date. If the work includes small drywall patches, doors, trim or interior paint touch-ups, itemize those rather than requesting a generic turnover package. We can review which tasks fit the agreed scope and which need a separate assessment. The repair list is useful even when the final scope or schedule has not yet been confirmed.",
      },
    ],
    faqs: [
      [
        "What information should a strata council send with a maintenance request?",
        "Send an approved task list, photos, the authorized contact and the property’s access and working-hour rules. Identify common versus private areas and any documentation requirements before scheduling.",
      ],
      [
        "Can I request several minor rental turnover repairs together?",
        "Yes. Send a room-by-room list of repair and finish items, photos, access details and the handover date. We will review the scope and discuss which items can be coordinated before confirming availability and a quote.",
      ],
    ],
  },
};
