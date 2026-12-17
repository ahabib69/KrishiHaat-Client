// The About page

export const about = {
  eyebrow: "About KrishiHaat",
  title: "A haat where the harvest is sold before it is picked",
  intro:
    "“Krishi” means farming and a “haat” is a village market. KrishiHaat is an online version of that market for Bangladesh: farmer groups list the harvest that is coming, and families pre-order their share of it in kilograms.",

  problemEyebrow: "The problem",
  problemTitle: "Two sides that never meet",
  problemText: [
    "A farmer usually learns how much of a harvest will sell, and at what price, only after it has been picked. Fresh produce cannot wait, so whatever is offered on that day often has to be accepted.",
    "A family in the city is on the other side of the same problem. The food on the table has passed through several hands, and it is hard to know which field it came from or when it was harvested.",
  ],
  answerEyebrow: "Our answer",
  answerTitle: "Let the buyer order before the harvest",
  answerText: [
    "KrishiHaat puts the two sides on one page. The operator of a farmer group publishes the harvest in advance with a price, a date and a quantity. Buyers reserve what they need and pay for it online.",
    "The farmer goes into harvest day knowing what is already sold. The buyer knows who grew the food, where, and on which day it leaves the field.",
  ],

  modelEyebrow: "The pre-order model",
  modelTitle: "How a batch works",
  modelText: "Everything on KrishiHaat is sold in batches, and every batch follows the same four rules.",
  modelSteps: [
    {
      title: "A batch is one harvest",
      text: "An operator lists one harvest of one crop as a batch: so many kilograms, at a fixed price per kg, ready on a stated harvest date.",
    },
    {
      title: "Buyers reserve part of it",
      text: "A buyer orders a whole number of kilograms, at least the minimum order of the batch and never more than what is left.",
    },
    {
      title: "Payment confirms the order",
      text: "The buyer pays online through SSLCommerz. The order is confirmed and the kilograms leave the batch only when that payment is verified.",
    },
    {
      title: "The batch closes on harvest day",
      text: "Ordering stops when the batch is sold out or the harvest date arrives. The operator then dispatches and delivers the orders.",
    },
  ],

  benefitsEyebrow: "Who it is for",
  benefitsTitle: "What each side gets",
  buyers: "Buyers",
  buyerBenefits: [
    "See the farm group, the district and the harvest date before you pay",
    "Buy the quantity your household needs, in kilograms",
    "The price and the delivery charge are fixed when you place the order",
    "A failed or cancelled payment reserves nothing and confirms nothing",
  ],
  operators: "Farmers and operators",
  operatorBenefits: [
    "Know how much of the harvest is sold before it is picked",
    "Decide your own price, minimum order and delivery charge",
    "Receive orders that are already paid online",
    "Manage only your own batches and their orders",
  ],

  transparencyEyebrow: "Transparency",
  transparencyTitle: "How the marketplace keeps orders honest",
  transparencyPoints: [
    {
      title: "Operators are verified first",
      text: "Anyone can register as an operator, but the account cannot list a batch until the admin has verified it.",
    },
    {
      title: "The server does the arithmetic",
      text: "The total of an order is quantity times the saved price per kg plus the delivery charge of the batch, calculated on the server.",
    },
    {
      title: "Stock is counted once",
      text: "Kilograms are taken from a batch one time for one verified payment, and a batch can never go below zero.",
    },
    {
      title: "Status is always visible",
      text: "Every batch shows whether it is open, sold out, dispatched, delivered or cancelled, and how much stock is left.",
    },
  ],

  missionLabel: "Mission and vision",
  missionTitle: "Our mission",
  missionText:
    "To give farmer groups a simple way to sell a harvest before it is picked, and to give families a clear, fair way to buy it directly.",
  visionTitle: "Our vision",
  visionText:
    "A Bangladesh where every household can know the farmer behind its food, and every harvest has a buyer waiting for it.",

  ctaTitle: "See what is being harvested next",
  createAccount: "Create an account",
};
