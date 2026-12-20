import { Agent, Person, SearchablePerson, SuggestedAgent } from "./types";
import person01 from "./assets/people/person-01.png";
import person02 from "./assets/people/person-02.png";
import person03 from "./assets/people/person-03.png";
import person04 from "./assets/people/person-04.png";
import person05 from "./assets/people/person-05.png";
import person06 from "./assets/people/person-06.png";
import person07 from "./assets/people/person-07.png";
import person08 from "./assets/people/person-08.png";
import person09 from "./assets/people/person-09.png";
import agent01 from "./assets/agents/agent-01.png";
import agent02 from "./assets/agents/agent-02.png";
import agent03 from "./assets/agents/agent-03.png";
import agent04 from "./assets/agents/agent-04.png";
import agent05 from "./assets/agents/agent-05.png";
import agent06 from "./assets/agents/agent-06.png";

export const SUGGESTABLE_PEOPLE: SearchablePerson[] = [
  {
    id: "ron-yakov",
    name: "Ron Yakov",
    title: "Corporate Controller Group Lead",
    initials: "RY",
    avatarColor: "done-green",
    photoUrl: person01,
  },
  {
    id: "maya-cohen",
    name: "Maya Cohen",
    title: "Product Manager",
    initials: "MC",
    avatarColor: "bright-blue",
    photoUrl: person08,
  },
  {
    id: "alex-kim",
    name: "Alex Kim",
    title: "Design Ops",
    initials: "AK",
    avatarColor: "purple",
    photoUrl: person09,
  },
];

const BASE_PEOPLE: Person[] = [
  {
    id: "ron-yakar",
    name: "Ron Yakar (you)",
    title: "Senior UX Writer",
    initials: "RY",
    avatarColor: "grass_green",
    photoUrl: person01,
    role: "owner",
    isYou: true,
  },
  {
    id: "gabriella-diaz",
    name: "gabriella.diaz@studio.co",
    title: "gabriella.diaz@studio.co",
    initials: "GD",
    avatarColor: "bright-blue",
    photoUrl: person02,
    role: "viewer",
    isExternal: true,
  },
  {
    id: "naama",
    name: "Naama Yeffet",
    title: "Experienced Product Designer",
    initials: "NY",
    avatarColor: "done-green",
    photoUrl: person04,
    role: "editor",
  },
  {
    id: "dana-levi",
    name: "Dana Levi",
    title: "Product Designer",
    initials: "DL",
    avatarColor: "done-green",
    photoUrl: person03,
    role: "viewer",
  },
  {
    id: "sam-carter",
    name: "Sam Carter",
    title: "Software Engineer",
    initials: "SC",
    avatarColor: "teal",
    photoUrl: person05,
    role: "editor",
  },
];

const EXTRA_PEOPLE: Person[] = [
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    title: "Engineering Manager",
    initials: "JL",
    avatarColor: "bright-blue",
    photoUrl: person05,
    role: "editor",
  },
  {
    id: "priya-shah",
    name: "Priya Shah",
    title: "Customer Success",
    initials: "PS",
    avatarColor: "purple",
    photoUrl: person06,
    role: "contributor",
  },
  {
    id: "omar-hassan",
    name: "Omar Hassan",
    title: "Solutions Architect",
    initials: "OH",
    avatarColor: "dark_indigo",
    photoUrl: person07,
    role: "viewer",
  },
  {
    id: "lisa-chen",
    name: "Lisa Chen",
    title: "Marketing Lead",
    initials: "LC",
    avatarColor: "lipstick",
    photoUrl: person08,
    role: "editor",
  },
  {
    id: "ben-ross",
    name: "Ben Ross",
    title: "Data Analyst",
    initials: "BR",
    avatarColor: "egg_yolk",
    photoUrl: person09,
    role: "viewer",
  },
];

/**
 * Source pool for the no-scroll list variant (up to 7).
 * InviteShareModal slices by screen height + access footer extras,
 * then −1 when People/Agents tabs are on:
 * - 720: 5 / 4 / 3 / 2  (tabs: 4 / 3 / 2 / 1)
 * - 800: 6 / 5 / 4 / 3  (tabs: 5 / 4 / 3 / 2)
 * - 900+: 7 / 6 / 5 / 4 (tabs: 6 / 5 / 4 / 3)
 */
export const PEOPLE_MAX_NO_SCROLL: Person[] = [...BASE_PEOPLE, ...EXTRA_PEOPLE.slice(0, 3)];

/** Overflows the list area so the people list scrolls. */
export const PEOPLE_WITH_SCROLL: Person[] = [...BASE_PEOPLE, ...EXTRA_PEOPLE];

/** Empty-state people list: only the current user. */
export const PEOPLE_EMPTY: Person[] = BASE_PEOPLE.filter(person => person.isYou);

/** Empty-state Agents tab: suggested agents to invite. */
export const SUGGESTED_AGENTS: SuggestedAgent[] = [
  {
    id: "suggest-jessica",
    name: "Jessica, Personal assistant",
    description: "I'll help you organise all of your tasks and thoughts",
    avatarUrl: agent01,
  },
  {
    id: "suggest-lori-analyst",
    name: "Lori, Analyst",
    description: "I'll help you organise all of your tasks and thoughts",
    avatarUrl: agent02,
  },
  {
    id: "suggest-lori-pm",
    name: "Lori, Product manager",
    description: "I'll help you organise all of your tasks and thoughts",
    avatarUrl: agent03,
  },
];

export const INITIAL_AGENTS: Agent[] = [
  {
    id: "jessica",
    name: "Jessica, Personal assistant",
    ownerName: "Naama Yeffet",
    role: "owner",
    avatarUrl: agent01,
  },
  {
    id: "lori",
    name: "Lori, Analyst",
    ownerName: "Ron Yakar",
    role: "viewer",
    avatarUrl: agent02,
  },
  {
    id: "nova",
    name: "Nova, Research agent",
    ownerName: "Dana Levi",
    role: "editor",
    avatarUrl: agent03,
  },
  {
    id: "atlas",
    name: "Atlas, Ops agent",
    ownerName: "Sam Carter",
    role: "contributor",
    avatarUrl: agent04,
  },
  {
    id: "mira",
    name: "Mira, Writing agent",
    ownerName: "Maya Cohen",
    role: "viewer",
    avatarUrl: agent05,
  },
  {
    id: "kite",
    name: "Kite, Support agent",
    ownerName: "Alex Kim",
    role: "viewer",
    avatarUrl: agent06,
  },
];
