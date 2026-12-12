export interface Industry {
  id: string;
  name: string;
  photo: string;
  alt: string;
  lead: string;
  body: string;
  camera: string;
  watch: string;
}

/** Use cases the product is being built for. None of these are customers. */
export const industries: Industry[] = [
  {
    id: "restaurants",
    name: "Restaurants",
    photo: "restaurant",
    alt: "Crew in masks and caps behind the counter of a fast food kitchen",
    lead: "Keep the standard when the orders pile up.",
    body: "Gloves and masks slip during the rush, which is exactly when the manager is busiest. A log that fills itself means the conversation after service is about what happened, not about who remembers what.",
    camera: "Over the line and the pass",
    watch: "Gloves, masks, phones",
  },
  {
    id: "hotels",
    name: "Hotels",
    photo: "hotel",
    alt: "A chef in whites, tall hat and mask at a steel cooking range",
    lead: "One standard for breakfast, banquets and room service.",
    body: "Hotel kitchens change crews several times a day. The same five checks apply to every shift, so the night team and the banquet team are held to the rules the morning team follows.",
    camera: "Main kitchen, pastry, banquet prep",
    watch: "Hairnets, aprons, masks",
  },
  {
    id: "commercial-kitchens",
    name: "Commercial kitchens",
    photo: "commercial",
    alt: "Steam rising from a pan on a working kitchen counter",
    lead: "Proof for the people who can’t see in.",
    body: "Delivery and shared kitchens have no dining room. Customers and partner brands take hygiene on trust. Dated records with screenshots give an operator something better to show them.",
    camera: "Each prep station",
    watch: "Gloves, hairnets, phones",
  },
  {
    id: "catering",
    name: "Catering services",
    photo: "catering",
    alt: "Trays of prepared food stacked on a rack",
    lead: "Big batches leave no room for a small lapse.",
    body: "One prep session can feed hundreds of guests. Reviewing a recording of the prep before the van leaves is far cheaper than hearing about a problem after the event.",
    camera: "Prep and packing tables",
    watch: "Gloves, masks, hairnets",
  },
  {
    id: "food-manufacturing",
    name: "Food manufacturing",
    photo: "manufacturing",
    alt: "Workers in hairnets, masks and blue gloves packing chocolates",
    lead: "Audits ask for records. Make them as you go.",
    body: "Protective wear is standard on production floors, and quality teams often document it by hand. Continuous monitoring adds a timestamped trail that exports to a spreadsheet.",
    camera: "Packing lines and entry points",
    watch: "All four PPE items",
  },
  {
    id: "institutional-kitchens",
    name: "Institutional kitchens",
    photo: "institutional",
    alt: "A clean, empty stainless steel kitchen",
    lead: "The people you feed may be the most at risk.",
    body: "Schools, hospitals and care homes cook for children, patients and older people. Small supervision teams cover large kitchens, and a second pair of eyes goes a long way.",
    camera: "Serving line and bulk prep",
    watch: "Masks, gloves, hairnets",
  },
];
