export const booking = "https://cal.com/fathom-0k6zpk/30min";
export const services = [
  {
    id: "voice",
    scenario: "A caller wants to move tomorrow’s appointment",
    example:
      "The assistant checks which appointment the caller means, offers available times and asks for confirmation. If the calendar stops responding, it offers a callback instead of promising a slot.",
    deliverables:
      "A call flow in your brand’s voice, an approved answer library, a calendar connection and a clear path to a person.",
    test: "Test interruptions, background noise, ambiguous dates and requests to speak to staff. Review a sample of calls with the people who usually answer them.",
    measure:
      "Track confirmed bookings, incorrect changes and transfers that reached a person. Review abandoned calls separately.",
    question: "Can callers still talk to a person?",
    answer:
      "Yes. We agree on transfer rules and a fallback for out-of-hours calls before opening the line.",

    companion: "search",
    line: "Turn calls into bookings.",
    name: "AI Voice",
    description:
      "Give callers a way to book a visit, move an appointment or ask about pricing. We design the conversation and route exceptions to a person.",
  },
  {
    id: "agents",
    scenario: "A new enquiry lands in a shared inbox",
    example:
      "An agent reads the request, checks for an existing contact and prepares a reply using approved service details. A salesperson can edit it, send it or take over.",
    deliverables:
      "A mapped inbox workflow, CRM connection, permissions for each action and a queue for exceptions.",
    test: "Run past enquiries through a review-only version. Check duplicates, missing details and conflicting prices before allowing an agent to update records.",
    measure:
      "Compare time to first useful reply, corrections per draft and qualified enquiries that reach a salesperson.",
    question: "How much authority does the agent get?",
    answer:
      "We start with drafts. Your team chooses which actions can run automatically and which always need approval.",

    companion: "web",
    line: "Follow up while leads are warm.",
    name: "AI Agents",
    description:
      "We connect your inbox, CRM and calendar so an agent can qualify a lead, draft a reply and put it in front of the right person for approval.",
  },
  {
    id: "search",
    scenario: "A buyer asks which supplier serves their area",
    example:
      "We test variations of that question, inspect the sources that appear and check whether your site clearly explains coverage, availability and next steps.",
    deliverables:
      "A repeatable set of buyer questions, a dated source review and a prioritised list of changes to pages and business listings.",
    test: "Check proposed answers against approved business facts. Repeat the same questions in the same market and record changes in the sources.",
    measure:
      "Review mentions alongside qualified enquiries and visits to the relevant pages. An appearance in an answer alone does not establish a sale.",
    question: "Can you guarantee a mention?",
    answer:
      "No. Answers vary across tools and over time. We document what we observe and help you improve the sources you control.",

    companion: "agents",
    line: "Get found in AI answers.",
    name: "AI Search & Visibility",
    description:
      "We test the questions buyers ask in AI search, trace which sources appear and improve the pages that explain your offer.",
  },
  {
    id: "web",
    scenario: "A visitor is ready to book from a phone",
    example:
      "We follow the steps from a search result to the booking screen. If the customer has to call to check basic details, we bring those answers into the page.",
    deliverables:
      "A responsive site, reusable page templates, connected forms or checkout, and a guide for the people updating the content.",
    test: "Test small screens, keyboards, slow connections and failed submissions. Confirm the right team receives an enquiry once, even after a retry.",
    measure:
      "Compare completed bookings with started bookings, then check how many resulted in attended appointments.",
    question: "Will we be able to edit the site?",
    answer:
      "We agree on which content changes often and give your team an editing workflow for those pages.",

    companion: "apps",
    line: "Turn visits into action.",
    name: "Web Development",
    description:
      "We design and build storefronts, booking flows and campaign pages, then track where visitors move forward or drop off.",
  },
  {
    id: "apps",
    scenario: "A field team needs to finish a job with patchy reception",
    example:
      "We prototype the shortest path from opening an assignment to recording the outcome. The user can see what is saved locally and what still needs to sync.",
    deliverables:
      "An interactive prototype, a working mobile or desktop release and a rollout plan that covers support and feedback.",
    test: "Watch someone complete the task on their own device. Test lost connectivity, interrupted sessions and conflicting updates.",
    measure:
      "Measure task completion, repeat use and the time staff spend resolving failed submissions.",
    question: "Do we need a native app?",
    answer:
      "We check whether a mobile website can handle the task first. Frequent offline use or device integrations may justify a dedicated app.",

    companion: "voice",
    line: "Make everyday tasks easier.",
    name: "App Development",
    description:
      "We work with your users on the task they do every day, prototype it, then build and refine the mobile or desktop app around it.",
  },
];
export const projects = [
  {
    name: "My Farm Trip",
    url: "https://www.myfarmtrip.com/",
    type: "Web",
    label: "Farm stays",
    image: "farm",
  },
  {
    name: "Secrets by B",
    url: "https://secretsbyb.com/",
    type: "Web",
    label: "Fashion",
    image: "fashion",
  },
  {
    name: "Gaon",
    url: "https://play.google.com/store/apps/details?id=com.parthgrow.gaon&pcampaignid=web_share",
    type: "Apps",
    label: "Android · Agriculture",
    image: "gaon",
  },
  {
    name: "Notch",
    url: "https://trynotchy.in/",
    type: "Apps",
    label: "macOS · Voice teleprompter",
    image: "notch",
  },
  {
    name: "Art Village Naggar",
    url: "https://www.artvillagenaggar.com/",
    type: "Web",
    label: "Rural tourism",
    image: "naggar",
  },
  {
    name: "Fryd og Gammen",
    url: "https://frydoggammen.no/",
    type: "Web",
    label: "Home decor",
    image: "fryd",
  },
  {
    name: "Miss Poster",
    url: "https://missposter.shop/",
    type: "Web",
    label: "Art prints",
    image: "miss-poster",
  },
  {
    name: "ProBrush",
    url: "https://probrush.dk/",
    type: "Web",
    label: "Hair styling",
    image: "probrush",
  },
  {
    name: "The Fleece Brand",
    url: "https://thefleecebrand.com/",
    type: "Web",
    label: "Shawls & blankets",
    image: "the-fleece-brand",
  },
  {
    name: "Norela",
    url: "https://norela.no/",
    type: "Web",
    label: "Coming soon",
    image: "norela",
  },
  {
    name: "Georgina Auto Glass",
    url: "https://georginautoglass.ca/",
    type: "Web",
    label: "Auto glass repair",
    image: "georgina",
  },
  {
    name: "Vaughan Auto Glass",
    url: "https://vaughan-autoglass.ca/",
    type: "Web",
    label: "Auto glass repair",
    image: "vaughan",
  },
  {
    name: "Barrie Auto Glass",
    url: "https://barrieautoglass.ca/",
    type: "Web",
    label: "Auto glass repair",
    image: "barrie",
  },
  {
    name: "Northern Quick Chip Auto Glass",
    url: "https://northernautoglasslondon.ca/",
    type: "Web",
    label: "Mobile windshield repair · London, Ontario",
    image: "northern",
  },
];
