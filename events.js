const YES_EVENTS = [
  {
    id: "quiet-coffee",
    title: "Quiet Coffee Catch-Up",
    date: "2026-06-24",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    type: ["in-person", "quiet", "social", "free", "beginner"],
    format: "in-person",
    location: "YES community room, Brisbane",
    cost: "Free",
    groupSize: "6-10 people",
    noiseLevel: "low",
    structureLevel: "lightly guided",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A small, quiet morning catch-up with optional conversation prompts and no pressure to talk.",
    whatToExpect: "Arrive any time in the first 20 minutes, choose a seat, get a drink if you want one, and join in as much or as little as feels right. Quiet attendance is welcome.",
    whoItMaySuit: "People trying YES for the first time, people with low social energy, or anyone who prefers smaller groups.",
    accessibility: {
      parking: "Street parking nearby; two accessible bays beside the venue.",
      publicTransport: "Bus stop within 180 metres.",
      toilets: "Accessible toilet on the same floor.",
      wheelchairAccess: "Step-free entry from the side entrance.",
      lighting: "Soft indoor lighting, no flashing effects.",
      quietSpace: "Adjacent quiet room available.",
      foodDrink: "Coffee, tea, and water available. Bringing your own drink is fine.",
      photos: "No photos unless everyone present opts in.",
      leaveEarly: "Yes. You can leave at any time without explaining."
    },
    contactQuestionLabel: "Ask about the coffee catch-up"
  },
  {
    id: "online-check-in",
    title: "Online Community Check-In",
    date: "2026-06-26",
    startTime: "6:30 PM",
    endTime: "7:15 PM",
    type: ["online", "support", "free", "beginner"],
    format: "online",
    location: "Online link sent after interest form",
    cost: "Free",
    groupSize: "Up to 12 people",
    noiseLevel: "low",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A short online session with cameras optional, chat welcome, and clear turn-taking.",
    whatToExpect: "The host explains the format first. You can use chat, speak, listen only, or leave early. There is no expectation to share personal information.",
    whoItMaySuit: "People who want to connect online before attending in person, or who prefer structured participation.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports keyboard navigation.",
      lighting: "Camera optional.",
      quietSpace: "You can join from any space that suits you.",
      foodDrink: "Bring whatever you need at home.",
      photos: "No recording or screenshots.",
      leaveEarly: "Yes. Leaving early is okay."
    },
    contactQuestionLabel: "Ask about the online check-in"
  },
  {
    id: "beginner-workshop",
    title: "Beginner-Friendly Workshop",
    date: "2026-07-03",
    startTime: "1:00 PM",
    endTime: "2:30 PM",
    type: ["in-person", "workshop", "beginner", "free"],
    format: "in-person",
    location: "Local library meeting room",
    cost: "Free",
    groupSize: "8-14 people",
    noiseLevel: "medium",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: false,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A guided session on preparing for your first YES event, with scripts, checklists, and practical questions.",
    whatToExpect: "The workshop has a clear agenda, short activities, optional pair discussion, and a break halfway through.",
    whoItMaySuit: "People who like structure, want a script before attending, or support someone who is joining YES.",
    accessibility: {
      parking: "Library car park onsite.",
      publicTransport: "Train station 7 minutes away.",
      toilets: "Accessible toilets in the library foyer.",
      wheelchairAccess: "Step-free access and lift available.",
      lighting: "Standard library lighting.",
      quietSpace: "Quiet reading room nearby.",
      foodDrink: "Water available; snacks not provided.",
      photos: "No event photography.",
      leaveEarly: "Yes. Materials are available if you need to leave early."
    },
    contactQuestionLabel: "Ask about the workshop"
  },
  {
    id: "low-sensory-social",
    title: "Low-Sensory Social Afternoon",
    date: "2026-07-08",
    startTime: "2:00 PM",
    endTime: "4:00 PM",
    type: ["in-person", "quiet", "social", "beginner"],
    format: "in-person",
    location: "Community hall quiet room",
    cost: "$5 suggested contribution",
    groupSize: "10-16 people",
    noiseLevel: "low",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A calm social afternoon with board games, quiet tables, and optional conversation prompts.",
    whatToExpect: "There will be separate quiet and activity tables. You can sit alone, join a game, read, or talk one-on-one.",
    whoItMaySuit: "People who want an in-person option without a loud or high-energy atmosphere.",
    accessibility: {
      parking: "Street parking and nearby paid lot.",
      publicTransport: "Bus and ferry options nearby.",
      toilets: "Gender-neutral and accessible toilets onsite.",
      wheelchairAccess: "Ramp entry at front door.",
      lighting: "Natural light and lamps, no fluorescent overheads where possible.",
      quietSpace: "Dedicated quiet table available throughout.",
      foodDrink: "Tea, water, and simple snacks available. BYO is welcome.",
      photos: "Photos only of materials, not attendees.",
      leaveEarly: "Yes. Drop in and leave whenever needed."
    },
    contactQuestionLabel: "Ask about low-sensory social"
  },
  {
    id: "resources-session",
    title: "Support & Resources Session",
    date: "2026-07-15",
    startTime: "5:30 PM",
    endTime: "6:45 PM",
    type: ["online", "support", "workshop", "free"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 20 people",
    noiseLevel: "low",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A practical online session sharing scripts, planning tools, and guides for lower-pressure participation.",
    whatToExpect: "The host will walk through resources. Questions can be asked in chat or after the session by email.",
    whoItMaySuit: "People who want support without attending a social event yet.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports captions and keyboard use.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Not provided; bring what you need.",
      photos: "No recording.",
      leaveEarly: "Yes. Resource links are shared afterwards."
    },
    contactQuestionLabel: "Ask about the resources session"
  },
  {
    id: "family-meet-up",
    title: "Family-Friendly Community Meet-Up",
    date: "2026-07-19",
    startTime: "9:30 AM",
    endTime: "11:00 AM",
    type: ["in-person", "social", "family", "beginner"],
    format: "in-person",
    location: "Accessible park shelter",
    cost: "Free",
    groupSize: "12-25 people",
    noiseLevel: "medium",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: false,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A gentle outdoor meet-up for families, carers, support people, and community members.",
    whatToExpect: "There will be a visible host, a picnic table meeting point, optional introductions, and space for kids or support people.",
    whoItMaySuit: "People who prefer outdoor spaces, families, or anyone who wants to bring someone with them.",
    accessibility: {
      parking: "Accessible parking beside the park entrance.",
      publicTransport: "Bus stop 5 minutes away.",
      toilets: "Public accessible toilets nearby.",
      wheelchairAccess: "Paved path to shelter.",
      lighting: "Outdoor daylight.",
      quietSpace: "Quiet grassed area nearby, weather permitting.",
      foodDrink: "BYO picnic items. Water refill nearby.",
      photos: "No photos of people without explicit consent.",
      leaveEarly: "Yes. It is fine to leave whenever you need."
    },
    contactQuestionLabel: "Ask about the family meet-up"
  },
  {
    id: "body-doubling-online",
    title: "Online Body-Doubling Session",
    date: "2026-07-22",
    startTime: "7:00 PM",
    endTime: "8:00 PM",
    type: ["online", "support", "quiet", "free", "beginner"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 18 people",
    noiseLevel: "low",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A quiet online co-working hour for admin, study, tidying, or any task that is easier with company.",
    whatToExpect: "The host opens with a two-minute check-in, then everyone works quietly. Cameras are optional. Chat is available for quick check-ins and the session ends with an optional wrap-up.",
    whoItMaySuit: "People who want gentle accountability, people with executive dysfunction, or anyone who finds tasks easier alongside others.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports keyboard navigation and captions.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Bring whatever you need.",
      photos: "No recording or screenshots.",
      leaveEarly: "Yes. You can leave whenever you need."
    },
    contactQuestionLabel: "Ask about online body-doubling"
  },
  {
    id: "quiet-craft-table",
    title: "Quiet Craft Table",
    date: "2026-07-25",
    startTime: "1:00 PM",
    endTime: "3:00 PM",
    type: ["in-person", "quiet", "social", "beginner"],
    format: "in-person",
    location: "YES community room, Brisbane",
    cost: "$5 materials contribution",
    groupSize: "8-12 people",
    noiseLevel: "low",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A low-pressure craft afternoon with simple materials, quiet tables, and no requirement to finish anything.",
    whatToExpect: "Materials are set out on shared tables. You can bring your own project, use what is provided, sit quietly, or just observe for a while before joining.",
    whoItMaySuit: "People who connect better through side-by-side activity than direct conversation.",
    accessibility: {
      parking: "Street parking nearby; two accessible bays beside the venue.",
      publicTransport: "Bus stop within 180 metres.",
      toilets: "Accessible toilet on the same floor.",
      wheelchairAccess: "Step-free entry from the side entrance.",
      lighting: "Soft indoor lighting.",
      quietSpace: "Adjacent quiet room available.",
      foodDrink: "Tea, water, and simple snacks available. BYO is welcome.",
      photos: "Photos of projects only, and only with permission.",
      leaveEarly: "Yes. You can pack up and leave at any time."
    },
    contactQuestionLabel: "Ask about quiet craft table"
  },
  {
    id: "first-time-walkthrough",
    title: "First-Time Walkthrough",
    date: "2026-07-29",
    startTime: "5:30 PM",
    endTime: "6:15 PM",
    type: ["online", "support", "beginner", "free"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 10 people",
    noiseLevel: "low",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A short orientation for people who want to understand YES before attending anything.",
    whatToExpect: "The host explains how events work, what information is listed, how to ask questions, and what your options are if you are unsure.",
    whoItMaySuit: "People who are curious but not ready to attend, people who like to know the process first, or support people helping someone prepare.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports captions and keyboard use.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Not provided; bring what you need.",
      photos: "No recording.",
      leaveEarly: "Yes. Questions can also be sent afterwards."
    },
    contactQuestionLabel: "Ask about the first-time walkthrough"
  },
  {
    id: "sensory-friendly-games",
    title: "Sensory-Friendly Games Afternoon",
    date: "2026-08-02",
    startTime: "2:00 PM",
    endTime: "4:00 PM",
    type: ["in-person", "quiet", "social", "beginner"],
    format: "in-person",
    location: "Community hall quiet room",
    cost: "$5 suggested contribution",
    groupSize: "8-16 people",
    noiseLevel: "low",
    structureLevel: "lightly guided",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "Board and card games chosen for low noise, clear rules, and easy opt-in participation.",
    whatToExpect: "The host explains available games and helps people join tables. Watching first is fine. There are quiet games and short-round options.",
    whoItMaySuit: "People who like structured interaction, shared activity, or a reason to be around others without open-ended mingling.",
    accessibility: {
      parking: "Street parking and nearby paid lot.",
      publicTransport: "Bus and ferry options nearby.",
      toilets: "Gender-neutral and accessible toilets onsite.",
      wheelchairAccess: "Ramp entry at front door.",
      lighting: "Natural light and lamps, no flashing effects.",
      quietSpace: "Dedicated quiet table available throughout.",
      foodDrink: "Tea, water, and simple snacks available.",
      photos: "No photos of people without consent.",
      leaveEarly: "Yes. You can leave between rounds or any time you need."
    },
    contactQuestionLabel: "Ask about sensory-friendly games"
  },
  {
    id: "support-person-briefing",
    title: "Support Person Briefing",
    date: "2026-08-05",
    startTime: "12:30 PM",
    endTime: "1:15 PM",
    type: ["online", "support", "workshop", "free", "family"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 20 people",
    noiseLevel: "low",
    structureLevel: "structured",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A practical session for friends, family, carers, and workers supporting someone to attend YES.",
    whatToExpect: "The host covers consent, pacing, not taking over, exit plans, and how to help someone feel prepared without adding pressure.",
    whoItMaySuit: "Support people, parents, carers, peer workers, or anyone helping someone attend a community activity.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports captions and keyboard use.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Not provided; bring what you need.",
      photos: "No recording.",
      leaveEarly: "Yes. Resource links are shared afterwards."
    },
    contactQuestionLabel: "Ask about support person briefing"
  },
  {
    id: "park-walk-and-sit",
    title: "Park Walk & Sit",
    date: "2026-08-09",
    startTime: "8:30 AM",
    endTime: "10:00 AM",
    type: ["in-person", "social", "beginner", "free"],
    format: "in-person",
    location: "Accessible park path",
    cost: "Free",
    groupSize: "6-14 people",
    noiseLevel: "medium",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: false,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A slow outdoor meet-up with the option to walk, sit, talk, or simply share space.",
    whatToExpect: "The group meets at a clear landmark. People can walk a short loop, stay seated, or leave after saying hello. The pace is slow and flexible.",
    whoItMaySuit: "People who prefer outdoor spaces, light movement, or less direct face-to-face interaction.",
    accessibility: {
      parking: "Accessible parking near the path entrance.",
      publicTransport: "Bus stop 6 minutes away.",
      toilets: "Public accessible toilets near the meeting point.",
      wheelchairAccess: "Paved path with some gentle slopes.",
      lighting: "Outdoor daylight.",
      quietSpace: "Several quieter benches nearby.",
      foodDrink: "BYO water or drink. Cafe nearby after the walk.",
      photos: "No photos without consent.",
      leaveEarly: "Yes. You can leave, pause, or sit out at any point."
    },
    contactQuestionLabel: "Ask about park walk and sit"
  },
  {
    id: "gentle-dinner-planning",
    title: "Gentle Dinner Planning Session",
    date: "2026-08-13",
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    type: ["online", "social", "support", "free"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 12 people",
    noiseLevel: "low",
    structureLevel: "lightly guided",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "An online planning session for people interested in a future low-pressure shared meal.",
    whatToExpect: "The host gathers access needs, food preferences, budget comfort, location ideas, and what would make dinner feel less stressful.",
    whoItMaySuit: "People who want social plans to be shaped with them before committing.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports captions and keyboard use.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Not provided; bring what you need.",
      photos: "No recording.",
      leaveEarly: "Yes. You can also submit preferences by message."
    },
    contactQuestionLabel: "Ask about gentle dinner planning"
  },
  {
    id: "low-energy-sunday",
    title: "Low-Energy Sunday Space",
    date: "2026-08-16",
    startTime: "3:00 PM",
    endTime: "4:30 PM",
    type: ["in-person", "quiet", "social", "beginner"],
    format: "in-person",
    location: "YES community room, Brisbane",
    cost: "Free",
    groupSize: "6-12 people",
    noiseLevel: "low",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A very low-pressure Sunday session for quiet company, reading, parallel activity, or gentle conversation.",
    whatToExpect: "There is no agenda. A host is present, soft seating is available, and there are optional prompt cards if you want help starting a conversation.",
    whoItMaySuit: "People who want company but do not have much social energy.",
    accessibility: {
      parking: "Street parking nearby; two accessible bays beside the venue.",
      publicTransport: "Bus stop within 180 metres.",
      toilets: "Accessible toilet on the same floor.",
      wheelchairAccess: "Step-free entry from the side entrance.",
      lighting: "Soft indoor lighting.",
      quietSpace: "Adjacent quiet room available.",
      foodDrink: "Tea, water, and simple snacks available. BYO is welcome.",
      photos: "No event photography.",
      leaveEarly: "Yes. Leaving early is normal."
    },
    contactQuestionLabel: "Ask about low-energy Sunday space"
  },
  {
    id: "access-questions-drop-in",
    title: "Access Questions Drop-In",
    date: "2026-08-20",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    type: ["online", "support", "free", "beginner"],
    format: "online",
    location: "Online",
    cost: "Free",
    groupSize: "Up to 8 people",
    noiseLevel: "low",
    structureLevel: "casual",
    beginnerFriendly: true,
    lowSensory: true,
    familyFriendly: true,
    supportPeopleWelcome: true,
    rsvpRequired: false,
    summary: "A small online drop-in for asking practical questions about access, events, support people, and what to expect.",
    whatToExpect: "You can ask questions by voice or chat, listen only, or send a question ahead of time. The host answers practical questions without asking for personal disclosure.",
    whoItMaySuit: "People who need one or two details before they feel ready to attend.",
    accessibility: {
      parking: "Not applicable.",
      publicTransport: "Not applicable.",
      toilets: "Not applicable.",
      wheelchairAccess: "Online platform supports captions and keyboard use.",
      lighting: "Camera optional.",
      quietSpace: "Join from your own space.",
      foodDrink: "Not provided; bring what you need.",
      photos: "No recording.",
      leaveEarly: "Yes. Drop in and out as needed."
    },
    contactQuestionLabel: "Ask about access questions drop-in"
  },
  {
    id: "creative-planning-circle",
    title: "Creative Planning Circle",
    date: "2026-08-26",
    startTime: "6:00 PM",
    endTime: "7:30 PM",
    type: ["in-person", "workshop", "social", "free"],
    format: "in-person",
    location: "Local library meeting room",
    cost: "Free",
    groupSize: "8-14 people",
    noiseLevel: "medium",
    structureLevel: "structured",
    beginnerFriendly: false,
    lowSensory: false,
    familyFriendly: false,
    supportPeopleWelcome: true,
    rsvpRequired: true,
    summary: "A guided session for shaping future YES activities with community input.",
    whatToExpect: "The host uses written prompts and small-group options to gather ideas for future events. Speaking is optional; written notes are welcome.",
    whoItMaySuit: "People who want to help shape YES, suggest activities, or make future events more accessible.",
    accessibility: {
      parking: "Library car park onsite.",
      publicTransport: "Train station 7 minutes away.",
      toilets: "Accessible toilets in the library foyer.",
      wheelchairAccess: "Step-free access and lift available.",
      lighting: "Standard library lighting.",
      quietSpace: "Quiet reading room nearby.",
      foodDrink: "Water available; snacks not provided.",
      photos: "No event photography.",
      leaveEarly: "Yes. Written prompts can be taken home if needed."
    },
    contactQuestionLabel: "Ask about creative planning circle"
  }
];

const YES_FILTERS = [
  ["in-person", "In-person"],
  ["online", "Online"],
  ["quiet", "Quiet / low sensory"],
  ["social", "Social"],
  ["workshop", "Workshop"],
  ["support", "Support"],
  ["family", "Family friendly"],
  ["free", "Free"],
  ["beginner", "Beginner friendly"]
];

const fmtDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("en-AU", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric"
});

const byDate = (a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime);
const EVENT_STATE_KEY = "yes-event-prototype-states";

function readEventStates() {
  try {
    return JSON.parse(localStorage.getItem(EVENT_STATE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeEventStates(states) {
  localStorage.setItem(EVENT_STATE_KEY, JSON.stringify(states));
}

function eventStateLabel(state) {
  if (state === "saved") return "Saved for later";
  if (state === "maybe") return "Maybe Another Time";
  if (state === "remind") return "Reminder set";
  return "";
}

function prototypeActions(event) {
  return `
    <div class="prototype-actions" data-event-state="${event.id}">
      <button class="prototype-action" type="button" data-event-action="saved" data-event-id="${event.id}" aria-pressed="false">Save for later</button>
      <button class="prototype-action" type="button" data-event-action="maybe" data-event-id="${event.id}" aria-pressed="false">Maybe Another Time</button>
      <button class="prototype-action" type="button" data-event-action="remind" data-event-id="${event.id}" aria-pressed="false">Remind Me Later</button>
      <p class="prototype-state" data-event-state-output="${event.id}" aria-live="polite"></p>
    </div>
  `;
}

function refreshEventStateUI(root = document) {
  const states = readEventStates();
  root.querySelectorAll("[data-event-state]").forEach((wrap) => {
    const eventId = wrap.dataset.eventState;
    const state = states[eventId];
    wrap.querySelectorAll("[data-event-action]").forEach((button) => {
      const active = button.dataset.eventAction === state;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  });
  root.querySelectorAll("[data-event-state-output]").forEach((output) => {
    const label = eventStateLabel(states[output.dataset.eventStateOutput]);
    output.textContent = label ? `${label}. Prototype state saved in this browser.` : "";
  });
}

function eventMatches(event, activeFilters) {
  if (!activeFilters.length) return true;
  return activeFilters.every((filter) => event.type.includes(filter));
}

function eventCard(event, featured = false) {
  return `
    <article class="event-card" data-featured="${featured}">
      <p class="label label--sage">${fmtDate(event.date)} · ${event.startTime}-${event.endTime}</p>
      <h3 class="event-card__title">${event.title}</h3>
      <p class="event-card__summary">${event.summary}</p>
      <div class="event-card__meta">
        <span class="pill">${event.format}</span>
        <span class="pill">${event.cost}</span>
        <span class="pill">${event.groupSize}</span>
        <span class="pill">Noise: ${event.noiseLevel}</span>
      </div>
      <div class="event-card__facts">
        <span class="fact"><span class="fact__label">Location</span><span class="fact__value">${event.location}</span></span>
        <span class="fact"><span class="fact__label">Structure</span><span class="fact__value">${event.structureLevel}</span></span>
        <span class="fact"><span class="fact__label">RSVP</span><span class="fact__value">${event.rsvpRequired ? "Required" : "Not required"}</span></span>
        <span class="fact"><span class="fact__label">Support people</span><span class="fact__value">${event.supportPeopleWelcome ? "Welcome" : "Check first"}</span></span>
      </div>
      <div class="detail-actions mt-3">
        <a class="btn btn--ghost btn--small" href="calendar.html?event=${event.id}">View details</a>
        <a class="btn btn--ghost btn--small" href="contact.html?subject=${encodeURIComponent(event.contactQuestionLabel)}">Ask a question</a>
      </div>
      ${prototypeActions(event)}
      <p class="next-step-note">Asking a question or showing interest does not commit you to attend.</p>
    </article>
  `;
}

function eventDetailCard(event, label = "Event details") {
  return `
    <article class="event-card event-card--compact" data-featured="true">
      <p class="label label--accent">${label} · ${fmtDate(event.date)} · ${event.startTime}-${event.endTime}</p>
      <h3 class="event-card__title">${event.title}</h3>
      <p class="event-card__summary">${event.summary}</p>
      <div class="event-card__facts event-card__facts--compact">
        <span class="fact"><span class="fact__label">Location</span><span class="fact__value">${event.location}</span></span>
        <span class="fact"><span class="fact__label">Cost</span><span class="fact__value">${event.cost}</span></span>
        <span class="fact"><span class="fact__label">Noise</span><span class="fact__value">${event.noiseLevel}</span></span>
        <span class="fact"><span class="fact__label">Structure</span><span class="fact__value">${event.structureLevel}</span></span>
      </div>
      <details class="event-disclosure" open>
        <summary>What to expect</summary>
        <p class="detail-card__text">${event.whatToExpect}</p>
      </details>
      <details class="event-disclosure">
        <summary>Who it may suit</summary>
        <p class="detail-card__text">${event.whoItMaySuit}</p>
      </details>
      <details class="event-disclosure">
        <summary>Access and practical details</summary>
        <div class="event-card__facts event-card__facts--compact">
          <span class="fact"><span class="fact__label">Group size</span><span class="fact__value">${event.groupSize}</span></span>
          <span class="fact"><span class="fact__label">RSVP</span><span class="fact__value">${event.rsvpRequired ? "Required" : "Not required"}</span></span>
          <span class="fact"><span class="fact__label">Support people</span><span class="fact__value">${event.supportPeopleWelcome ? "Welcome" : "Check first"}</span></span>
          <span class="fact"><span class="fact__label">Leave early</span><span class="fact__value">${event.accessibility.leaveEarly}</span></span>
          <span class="fact"><span class="fact__label">Lighting</span><span class="fact__value">${event.accessibility.lighting}</span></span>
          <span class="fact"><span class="fact__label">Quiet space</span><span class="fact__value">${event.accessibility.quietSpace}</span></span>
          <span class="fact"><span class="fact__label">Parking</span><span class="fact__value">${event.accessibility.parking}</span></span>
          <span class="fact"><span class="fact__label">Public transport</span><span class="fact__value">${event.accessibility.publicTransport}</span></span>
          <span class="fact"><span class="fact__label">Toilets</span><span class="fact__value">${event.accessibility.toilets}</span></span>
          <span class="fact"><span class="fact__label">Wheelchair access</span><span class="fact__value">${event.accessibility.wheelchairAccess}</span></span>
          <span class="fact"><span class="fact__label">Food / drink</span><span class="fact__value">${event.accessibility.foodDrink}</span></span>
          <span class="fact"><span class="fact__label">Photos</span><span class="fact__value">${event.accessibility.photos}</span></span>
        </div>
      </details>
      <div class="detail-actions mt-3">
        <a class="btn btn--primary btn--small" href="contact.html?subject=${encodeURIComponent(event.contactQuestionLabel)}">I'm interested</a>
        <a class="btn btn--ghost btn--small" href="contact.html?subject=${encodeURIComponent(event.contactQuestionLabel)}">Ask a question</a>
      </div>
      ${prototypeActions(event)}
      <div class="next-step-box">
        <h4>What happens next</h4>
        <p>Clicking "I'm interested" opens the Ask a Question form with this event prefilled. It is not a commitment to attend and does not reserve a place unless the event clearly says RSVP is required. The message goes to YES first; during pilot development, we aim to reply within 3-5 working days and only share details with a host when needed to answer your question, support access, or manage attendance.</p>
      </div>
      <div class="next-step-box">
        <h4>Bringing someone with you</h4>
        <p>${event.supportPeopleWelcome ? "Support people are welcome for this event. You can still ask about arrival, seating, role expectations, or whether the support person needs to RSVP." : "Support people may need to be checked with the host for this event. Ask before deciding if bringing someone would make participation possible."}</p>
        <p><a href="resources.html#support-person">Read support-person guidance</a> or <a href="contact.html?subject=${encodeURIComponent("Ask about bringing someone to " + event.title)}">ask about bringing someone</a>.</p>
      </div>
    </article>
  `;
}

function renderFilters(container, onChange) {
  const active = new Set();
  container.innerHTML = YES_FILTERS.map(([id, label]) => `
    <button class="filter-chip" type="button" data-filter="${id}" aria-pressed="false">${label}</button>
  `).join("") + `<button class="filter-chip filter-chip--reset" type="button" data-reset-filters>Reset filters</button>`;

  function resetFilters() {
    active.clear();
    container.querySelectorAll("[data-filter]").forEach((button) => {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    });
    onChange([]);
  }

  container.addEventListener("click", (event) => {
    if (event.target.closest("[data-reset-filters]")) {
      resetFilters();
      return;
    }
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;
    if (active.has(filter)) active.delete(filter);
    else active.add(filter);
    button.classList.toggle("active", active.has(filter));
    button.setAttribute("aria-pressed", active.has(filter) ? "true" : "false");
    onChange(Array.from(active));
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-reset-event-filters]")) resetFilters();
  });
}

function renderEventList(target, events, emptyText = "No events match those filters yet.") {
  if (!events.length) {
    target.innerHTML = `<div class="empty-state"><p>${emptyText}</p><button class="btn btn--ghost btn--small" type="button" data-reset-event-filters>Reset filters</button></div>`;
    return;
  }
  target.innerHTML = events.map((event, index) => eventCard(event, index === 0)).join("");
  refreshEventStateUI(target);
}

function renderWhatsOn() {
  const list = document.querySelector("[data-event-list]");
  const filters = document.querySelector("[data-event-filters]");
  if (!list || !filters) return;
  const sorted = [...YES_EVENTS].sort(byDate);
  renderEventList(list, sorted);
  renderFilters(filters, (active) => renderEventList(list, sorted.filter((event) => eventMatches(event, active)), "No events match those filters yet. Try fewer filters or reset to see everything."));
}

function renderCalendar() {
  const grid = document.querySelector("[data-calendar-grid]");
  const title = document.querySelector("[data-calendar-title]");
  const selectedList = document.querySelector("[data-selected-events]");
  const detail = document.querySelector("[data-event-detail]");
  const filters = document.querySelector("[data-event-filters]");
  if (!grid || !title || !selectedList || !detail) return;

  let visibleDate = new Date();
  visibleDate = new Date(visibleDate.getFullYear(), visibleDate.getMonth(), 1);
  const active = new Set();

  function filteredEvents() {
    return YES_EVENTS.filter((event) => eventMatches(event, Array.from(active))).sort(byDate);
  }

  function clearDetailRegion() {
    detail.classList.remove("open");
    detail.innerHTML = "";
  }

  function nextUpcomingEvent(events) {
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    return events.find((event) => event.date >= todayKey) || events[0];
  }

  function selectDate(dateString) {
    const dayEvents = filteredEvents().filter((event) => event.date === dateString);
    clearDetailRegion();
    selectedList.innerHTML = dayEvents.length
      ? dayEvents.map((event) => eventDetailCard(event, "Selected date")).join("")
      : `<div class="empty-state"><p>Nothing listed for this date with the current filters. You can reset filters, browse other days, or ask what is coming next.</p><button class="btn btn--ghost btn--small" type="button" data-reset-event-filters>Reset filters</button></div>`;
    refreshEventStateUI(selectedList);
  }

  function paint() {
    const query = new URLSearchParams(window.location.search);
    const requestedEvent = !paint.hasUsedQuery ? YES_EVENTS.find((event) => event.id === query.get("event")) : null;
    if (requestedEvent) {
      visibleDate = new Date(`${requestedEvent.date.slice(0, 7)}-01T12:00:00`);
      paint.hasUsedQuery = true;
    }
    const year = visibleDate.getFullYear();
    const month = visibleDate.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const events = filteredEvents();
    title.textContent = visibleDate.toLocaleDateString("en-AU", { month: "long", year: "numeric" });

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      .map((day) => `<div class="calendar-weekday">${day}</div>`).join("");
    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(`<button class="calendar-day is-empty" type="button" disabled aria-hidden="true"></button>`);
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayEvents = events.filter((event) => event.date === dateString);
      cells.push(`
        <button class="calendar-day" type="button" data-date="${dateString}" aria-label="${dayEvents.length ? `${dayEvents.length} event on ${fmtDate(dateString)}` : `No events on ${fmtDate(dateString)}`}">
          <span class="calendar-day__number">${day}</span>
          ${dayEvents.slice(0, 2).map((event) => `<span class="calendar-day__event">${event.title}</span>`).join("")}
        </button>
      `);
    }
    grid.innerHTML = weekdays + cells.join("");

    if (requestedEvent) {
      clearDetailRegion();
      selectedList.innerHTML = eventDetailCard(requestedEvent, "Selected event");
      refreshEventStateUI(selectedList);
    } else {
      const upcoming = nextUpcomingEvent(events);
      clearDetailRegion();
      selectedList.innerHTML = upcoming
        ? eventDetailCard(upcoming, "Next upcoming")
        : `<div class="empty-state"><p>No events match those filters. Reset filters to see the full calendar.</p><button class="btn btn--ghost btn--small" type="button" data-reset-event-filters>Reset filters</button></div>`;
      refreshEventStateUI(selectedList);
    }
  }

  document.querySelector("[data-prev-month]")?.addEventListener("click", () => {
    visibleDate = new Date(visibleDate.getFullYear(), visibleDate.getMonth() - 1, 1);
    paint();
  });
  document.querySelector("[data-next-month]")?.addEventListener("click", () => {
    visibleDate = new Date(visibleDate.getFullYear(), visibleDate.getMonth() + 1, 1);
    paint();
  });
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-date]");
    if (!button) return;
    grid.querySelectorAll(".calendar-day").forEach((day) => day.classList.remove("selected"));
    button.classList.add("selected");
    selectDate(button.dataset.date);
  });
  if (filters) renderFilters(filters, (nextActive) => {
    active.clear();
    nextActive.forEach((filter) => active.add(filter));
    paint();
  });
  paint();
}

document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event-action]");
    if (!button) return;
    const states = readEventStates();
    const eventId = button.dataset.eventId;
    const action = button.dataset.eventAction;
    states[eventId] = states[eventId] === action ? "" : action;
    if (!states[eventId]) delete states[eventId];
    writeEventStates(states);
    refreshEventStateUI(document);
  });
  renderWhatsOn();
  renderCalendar();
});
