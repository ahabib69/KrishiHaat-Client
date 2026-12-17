// The home page

export const home = {
  heroEyebrow: "Farm-to-home harvest pre-order",
  heroTitle: "Pre-order this season's harvest, straight from the farmer",
  heroText:
    "KrishiHaat is a marketplace where families reserve mangoes, rice, honey and more in kilograms before the harvest, pay securely online, and receive it from farmer groups across Bangladesh.",
  browseHarvest: "Browse Harvest",
  exploreBatches: "Explore Batches",
  heroPoints: ["Order in whole kilograms", "Pay online in taka", "Stock is reserved only after payment"],
  heroImageAlt: "A pile of freshly picked green and red mangoes",
  heroBadgeTitle: "Reserved by the kilogram",
  heroBadgeText: "before the harvest is picked",

  latestEyebrow: "Just listed",
  latestTitle: "Latest open batches",
  latestText: "The newest harvests that operators have opened for pre-order.",
  latestError: "We could not load the latest batches",
  noOpenBatchesTitle: "No batches are open right now",
  noOpenBatchesText: "Operators add new batches as each harvest gets closer. Please check again soon.",
  viewAll: (total: number) => `View all ${total} open batches`,

  categoriesEyebrow: "Shop by category",
  categoriesTitle: "What would you like to reserve?",
  // In the order of CATEGORIES in lib/batch.ts
  categoryTexts: [
    "Mango, litchi and other orchard fruit",
    "Potato, tomato and winter vegetables",
    "Freshly milled rice from the new harvest",
    "River fish, iced soon after the catch",
    "Raw honey and dairy from small producers",
    "Sun-dried chilli, turmeric and more",
  ],

  howEyebrow: "How KrishiHaat works",
  howTitle: "From the field to your door in four steps",
  steps: [
    {
      title: "An operator lists a batch",
      text: "A verified farmer group announces a harvest before it is ready: the crop, the district, the harvest date, the price per kg and how many kilograms there are.",
    },
    {
      title: "You pre-order in kilograms",
      text: "Choose a batch, enter how many kilograms your family needs and where it should be delivered.",
    },
    {
      title: "You pay online",
      text: "You pay in taka on the SSLCommerz payment page. Your kilograms are taken from the batch only after the payment is verified.",
    },
    {
      title: "The harvest comes to you",
      text: "After the harvest date the operator dispatches the batch, and the order is marked as delivered when it reaches you.",
    },
  ],

  benefitsEyebrow: "Why pre-order",
  benefitsTitle: "Good for the family that eats it and the farmer who grows it",
  forBuyers: "For buyers",
  buyerBenefits: [
    "You know which farm group and which district your food comes from",
    "The price per kg, the delivery charge and the harvest date are shown before you order",
    "Your share of the harvest is reserved in your name before it is picked",
    "An order that was not paid does not hold any stock and costs you nothing",
  ],
  forOperators: "For farmers and operators",
  operatorBenefits: [
    "Orders arrive before the harvest, so you know how much is already sold",
    "You set your own price per kg, minimum order and delivery charge",
    "Buyers pay in advance, online, in taka",
    "Each batch shows how many kilograms are reserved and how many are left",
  ],
  registerAsOperator: "Register as an operator",

  trustEyebrow: "Trust and transparency",
  trustTitle: "Rules that protect both sides of every order",
  trustText: "These are not promises on a poster. They are how the marketplace is built.",
  trustPoints: [
    {
      title: "Verified operators",
      text: "A new operator account cannot list a batch until the KrishiHaat admin has verified it.",
    },
    {
      title: "Totals calculated by the server",
      text: "The amount you pay is calculated from the price saved with the batch, never from a number sent by the browser.",
    },
    {
      title: "No overselling",
      text: "Stock goes down only when a payment is verified, and never below zero. A sold-out batch is clearly marked.",
    },
    {
      title: "Everything on the page",
      text: "Harvest date, available kilograms, minimum order and delivery charge are public on every batch.",
    },
  ],

  calendarEyebrow: "Harvest calendar",
  calendarTitle: "Every crop has its season",
  calendarText:
    "Food tastes best when it is picked in its own season. These are the crops in the KrishiHaat catalog and when each one is harvested.",
  calendarHint: "Choose a crop to see the batches that are open for it.",
  calendarLoading: "Loading crops",
  calendarError: "We could not load the crops",
  calendarEmpty: "The crop catalog is empty at the moment.",
};
