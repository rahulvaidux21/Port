import type { Metadata } from "next";
import { FileSignature, LayoutList, Save, UsersRound } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MoreCases } from "@/components/case-study/MoreCases";
import { BackToWork } from "@/components/case-study/BackToWork";
import { socialLinks } from "@/lib/data";
import {
  Band,
  Hero,
  ProjectTitle,
  BrandingStyle,
  Inputs,
  PaperSection,
  NumberGrid,
  PhoneCard,
  ContextScene,
  Plate,
  DesignGoals,
  OverlayPhoto,
  ResearchTable,
  Process,
  FlowRows,
  Wireframes,
  BeforeAfter,
  TypeAndColour,
  InkStatement,
  PhoneShowcase,
  RoleDashboards,
  BrowserShowcase,
  Impact,
  NextChapter,
  Thanks,
} from "@/components/case-study/survey-setu/sections";
import { PersonaStory } from "@/components/case-study/survey-setu/PersonaStory";
import { Cine } from "@/components/case-study/survey-setu/cinematic";
import { OfflineStory } from "@/components/case-study/survey-setu/interactive";
import {
  ChapterRail,
  ReadingProgress,
  ScriptCycle,
  SignalBars,
} from "@/components/case-study/survey-setu/motion";

export const metadata: Metadata = {
  title:
    "Survey Setu — Field survey app and officer portals for the Ministry of Tribal Affairs — Rahul Vaid",
  description:
    "I designed the Android app field surveyors use to record tribal household surveys, 10+ lakh so far — offline, in 21 languages — and the web portals officers use to onboard and track them. 8 days of design against a 15-day deadline.",
};

/* Survey Setu — an editorial long-scroll case study.

   Story order, in six acts: Setup (overview, context, what I was handed)
   → Problem (how-might-we, offline story, goals) → Process (timeline,
   desk research, the personas it produced) → Design (user flows,
   wireframes, what changed after feedback, the brand that feedback asked
   for) → Solution (field app, portals, accessibility and language) →
   Outcome (results, reflection).

   Ownership, as Rahul describes it: the whole surveyor app, the Admin and
   the State Officer portals are his; a second designer, from day 3,
   designed the District Officer flow and the login screens. There is no
   Supervisor role in the final product — the District Officer acts as the
   surveyors' supervisor. "10+ lakh" counts surveys recorded.

   Screens are 2× exports from the MoTA Survey App Figma file —
   "✒️Hi-Fidelity Design" for finals, "Playground" for wireframes (wf-*).
   All names and numbers in the screens are dummy data. Device mockups
   and scenes come from the file's "Real Mockups" section (mock-*.webp,
   scene-*.jpg). Every section is wrapped in <Cine>, which scrubs its own
   entrance and exit (components/case-study/survey-setu/cinematic.tsx). */

const ASSETS = "/case-studies/survey-setu";
const APP = {
  splash: {
    src: `${ASSETS}/app-splash.jpg`,
    alt: "Survey Setu splash screen — the सर्वे सेतु wordmark on Ministry green",
  },
  language: {
    src: `${ASSETS}/app-language.jpg`,
    alt: "Language picker — 21 Indian languages as large buttons, each written in its own script, English selected",
  },
  home: {
    src: `${ASSETS}/app-home.jpg`,
    alt: "Surveyor home — You're Online badge, the current survey, and counts of completed, reviewed, draft and flagged forms",
  },
  flagged: {
    src: `${ASSETS}/app-flagged.jpg`,
    alt: "Survey forms filtered to Flagged — each household card shows the family head, village and surveyor, with a Flagged label",
  },
  geo: {
    src: `${ASSETS}/app-geo.jpg`,
    alt: "Survey section 1 of 11 — location and geo-tagging with a map pin, a Recapture Location button and an auto-saving indicator",
  },
  consent: {
    src: `${ASSETS}/app-consent.jpg`,
    alt: "Survey section 11 of 11 — the consent declaration in full, with the head of family's name, date and signature",
  },
};
const WF = {
  role: {
    src: `${ASSETS}/wf-role.jpg`,
    alt: "Wireframe — Select your role: Field Surveyor, Supervisor or Auditor",
  },
  mission: {
    src: `${ASSETS}/wf-mission.jpg`,
    alt: "Wireframe — My Mission dashboard in purple, with overall progress and a list of assigned villages",
  },
  areas: {
    src: `${ASSETS}/wf-areas.jpg`,
    alt: "Wireframe — Area assignments: each village with households surveyed and a Start New Survey button",
  },
  consent: {
    src: `${ASSETS}/wf-consent.jpg`,
    alt: "Wireframe — Data consent as step 1 of 5, with audio consent or a digital signature",
  },
  geo: {
    src: `${ASSETS}/wf-geo.jpg`,
    alt: "Wireframe — Location and geo-tagging as step 2 of 5, with captured coordinates and Recapture Location",
  },
  scheme: {
    src: `${ASSETS}/wf-scheme.jpg`,
    alt: "Wireframe — Scheme mapping: welfare schemes the household is enrolled in, with a tip on local terms",
  },
  review: {
    src: `${ASSETS}/wf-review.jpg`,
    alt: "Wireframe — Review survey: every section summarised with edit links before submitting",
  },
  saved: {
    src: `${ASSETS}/wf-saved.jpg`,
    alt: "Wireframe — Survey saved, with an offline-mode note that it will send when back online",
  },
};

const PORTAL = {
  admin: {
    src: `${ASSETS}/portal-admin-dash.jpg`,
    alt: "Ministry Admin dashboard — summary cards for surveys, state officers, district officers and surveyors, quick actions, and survey-wise progress",
    height: 1686,
  },
  state: {
    src: `${ASSETS}/portal-so-dash.jpg`,
    alt: "State Officer dashboard for Rajasthan — district officer and surveyor counts, quick actions, and survey-wise progress",
    height: 1685,
  },
  district: {
    src: `${ASSETS}/portal-do-dash.jpg`,
    alt: "District Officer dashboard — active surveys, surveyors with 85% currently in the field, quick actions to add surveyors, and survey-wise progress",
    height: 1685,
  },
};

/* Straight phone mockups from Figma's "Real Mockups" section. */
const MOCK = {
  language: { src: `${ASSETS}/mock-language.webp`, alt: APP.language.alt },
  home: { src: `${ASSETS}/mock-home.webp`, alt: APP.home.alt },
  select: {
    src: `${ASSETS}/mock-select.webp`,
    alt: "Select survey — a searchable list of surveys",
  },
  family: { src: `${ASSETS}/mock-family.webp`, alt: "Head of family details, section 2 of 11" },
  geo: { src: `${ASSETS}/mock-geo.webp`, alt: APP.geo.alt },
  consent: {
    src: `${ASSETS}/mock-consent.webp`,
    alt: "Survey section 11 of 11 — the consent declaration in full, with an “I have read and understood” checkbox",
  },
  submitted: {
    src: `${ASSETS}/mock-submitted.webp`,
    alt: "Form submitted successfully, with a summary",
  },
  forms: {
    src: `${ASSETS}/mock-forms.webp`,
    alt: "Survey forms list — each household card labelled Completed, Reviewed, Draft or Flagged in words, not just colour",
  },
};

/* Photographed device scenes from the same section. */
const SCENE = {
  village: {
    src: `${ASSETS}/scene-village.jpg`,
    alt: "A hand holding a phone with the Survey Setu home screen, in a tribal village street at dusk",
    width: 1600,
    height: 1067,
  },
  hand: {
    src: `${ASSETS}/scene-hand.webp`,
    alt: "A hand holding a phone open at the household survey — head of family details, section 2 of 11",
    width: 1194,
    height: 1696,
  },
  realme: {
    src: `${ASSETS}/scene-realme.webp`,
    alt: "A phone showing the language picker with 21 Indian languages, each in its own script",
    width: 1452,
    height: 1414,
  },
  nokia: {
    src: `${ASSETS}/scene-nokia.webp`,
    alt: "Two phones side by side — the सर्वे सेतु splash screen and the surveyor home screen",
    width: 1126,
    height: 1226,
  },
  wooden: {
    src: `${ASSETS}/scene-wooden.webp`,
    alt: "Wooden mannequin hands holding a phone at the location and geo-tagging section",
    width: 1514,
    height: 1491,
  },
  macbook: {
    src: `${ASSETS}/scene-macbook.webp`,
    alt: "Two laptops — the front one open at the Ministry Admin dashboard",
    width: 1600,
    height: 1200,
  },
  ipad: {
    src: `${ASSETS}/scene-ipad.webp`,
    alt: "A hand holding a tablet showing an officer dashboard with quick actions and survey-wise progress",
    width: 1361,
    height: 1443,
  },
  dell: {
    src: `${ASSETS}/scene-dell.webp`,
    alt: "A laptop showing the submitted-forms table, filterable by district, block, village and tribe",
    width: 1600,
    height: 749,
  },
  zenbook: {
    src: `${ASSETS}/scene-zenbook.webp`,
    alt: "A laptop showing the State Officer dashboard",
    width: 1600,
    height: 916,
  },
};

/* The story in six acts — each a wrapper around a run of sections, so the
   chapter rail can tell which act is on screen and jump between them. */
const CHAPTERS = [
  { id: "setup", label: "Setup" },
  { id: "problem", label: "Problem" },
  { id: "process", label: "Process" },
  { id: "design", label: "Design" },
  { id: "solution", label: "Solution" },
  { id: "outcome", label: "Outcome" },
];

export default function SurveySetuPage() {
  const linkedin = socialLinks.find((link) => link.icon === "linkedin")?.href ?? "#";

  return (
    <div className="relative overflow-x-clip bg-sv-band">
      <ReadingProgress />
      <Navbar />
      <ChapterRail chapters={CHAPTERS} />

      <main>
        <Band>
          <BackToWork />
        </Band>

        {/* 1 · Hero */}
        <Cine preset="hero">
          <Hero
            leftLabel="Field survey app + officer portals"
            rightLabel="Ministry of Tribal Affairs"
            back="Survey"
            front="Setu"
            screens={[
              { src: `${ASSETS}/screen-splash.webp` },
              { src: `${ASSETS}/screen-language.webp`, press: [5, 92.8, 90, 5.8], cuts: [5.6, 15, 22.5, 32, 40.7, 49.4, 58.1, 66.8, 75.5, 90, 100] },
              { src: `${ASSETS}/screen-home.webp`, press: [5, 92, 90, 5.8], cuts: [5.6, 13, 21, 35, 40, 57, 72, 90, 100] },
              { src: `${ASSETS}/screen-select.webp`, press: [5, 24, 90, 8.2], cuts: [5.6, 12, 23, 33, 42, 52, 100] },
              { src: `${ASSETS}/screen-geo.webp`, effect: "locate", press: [34, 92.2, 60, 5], cuts: [5.6, 13, 25, 36, 50, 67, 77, 89, 100] },
              { src: `${ASSETS}/screen-family.webp`, press: [34, 92.2, 60, 5], cuts: [5.6, 13, 25, 36, 47, 57, 67, 77, 89, 100] },
              { src: `${ASSETS}/screen-consent.webp`, effect: "consent", press: [34, 92.2, 60, 5], cuts: [5.6, 13, 25, 36, 55, 66, 77, 89, 100] },
              { src: `${ASSETS}/screen-submitted.webp`, effect: "success", cuts: [5.6, 13, 26, 39, 69, 85, 100] },
            ]}
            device={{
              src: `${ASSETS}/hero-splash.webp`,
              alt: "Survey Setu splash screen on a phone — the सर्वे सेतु wordmark and “Survey Setu” on Ministry green, with the Ministry of Tribal Affairs emblem",
              width: 975,
              height: 2000,
            }}
          />
        </Cine>

        {/* Act · Setup */}
        <div id="setup">
          {/* 2 · Overview — the TL;DR */}
          <Cine preset="rise">
            <ProjectTitle
              quote="I designed the **offline, 21-language field app** that has recorded **10+ lakh tribal household surveys** — and the **officer portals** that run it."
              about="A survey platform for **Particularly Vulnerable Tribal Groups.** Surveyors fill an **11-section form** on Android; officers **track progress** on the web."
              meta={[
                { label: "My role", value: "Lead Product Designer" },
                {
                  label: "What I designed",
                  value: "Surveyor app; Admin and State Officer portals",
                },
                {
                  label: "Team",
                  value:
                    "Me + a second designer, from day 3",
                },
                { label: "Timeline", value: "8 days, against a 15-day deadline" },
                { label: "Platforms", value: "Android · Web" },
                {
                  label: "Outcome",
                  value: "No rework · live in 3 months · 10+ lakh surveys recorded",
                },
              ]}
              features={[
                "Works offline",
                "Auto-save",
                "21 languages",
                "Geo-tagging",
                "Consent at the door",
                "Flagged forms",
                "Role-based portals",
                "Bulk onboarding",
              ]}
            />
          </Cine>

          {/* 3 · Context & constraints */}
          <Cine preset="iris">
            <PaperSection
              label={["The", "Context"]}
              headline="**One day of training,** no signal, and an 11-section form at every door"
              bubble={{ glyph: "हिं", label: "Hindi script" }}
              caption="Remote tribal villages, often hours from a network."
            >
              <ContextScene
                image={SCENE.village}
                caption="The app's real workplace: a doorway in a tribal village."
                stats={[
                  {
                    value: "1 day",
                    label: "of training",
                    body: "Many are new to smartphones.",
                  },
                  {
                    value: "0 bars",
                    label: "of signal, for days",
                    body: "It has to work fully offline.",
                    art: <SignalBars />,
                  },
                ]}
              />
            </PaperSection>
          </Cine>

          {/* 4 · What I was handed — the inputs, before any design */}
          <Cine preset="tilt">
            <PaperSection
              label={["What I was", "Handed"]}
              headline="Two inputs, **and no brief**"
              bubble={{ glyph: "ਪੰ", label: "Punjabi script" }}
              caption="All the design had to start from."
              side="right"
            >
              <Inputs
                form={{
                  src: `${ASSETS}/client-html-form.jpg`,
                  alt: "The client's approved HTML survey form, PVTG Government Scheme Verification, with all 8 sections open: demographic and family details, health and nutrition, employment and social security, agriculture, energy, food security, disability, then the declaration and consent",
                  width: 2000,
                  height: 9397,
                  url: "https://gov-scheme-scout.lovable.app/",
                  label: "gov-scheme-scout.lovable.app",
                }}
                items={[
                  {
                    kind: "From the client",
                    title: "The approved survey form",
                    body: "8 sections and a declaration, already signed off. The questions couldn't change.",
                  },
                  {
                    kind: "From the technical team",
                    title: "A 40-page technical document",
                    body: "Roles, offline rules, consent and location needs.",
                  },
                ]}
              />
            </PaperSection>
          </Cine>
        </div>

        {/* Act · Problem */}
        <div id="problem">
          {/* 5 · The problem, as user problems */}
          <Cine preset="curtain">
            <DesignGoals
              label={["The", "Problem"]}
              headline="What happens when a doorstep visit **gets lost**"
              chain={{
                title: "The cost of one lost visit",
                steps: [
                  {
                    title: "A form is lost",
                    body: "The battery dies and the answers are gone.",
                  },
                  {
                    title: "Or it comes back",
                    body: "Rejected, with no reason given.",
                  },
                  {
                    title: "40 km back",
                    body: "Back to the same door to fix it.",
                  },
                  {
                    title: "The household waits",
                    body: "Same questions again, and a late record.",
                  },
                ],
              }}
              hmw={[
                {
                  who: "surveyors",
                  text: "How might we help someone with one day of training fill an 11-section household form correctly, at the door, in their language — even with no signal?",
                },
                {
                  who: "officers",
                  text: "How might officers at three levels add their teams and follow survey progress without learning three different tools?",
                },
              ]}
              story={
                <OfflineStory
                  title="The signal comes and goes. The form doesn't."
                  body="Every section saves on the phone, so losing the network never costs any work."
                  steps={[
                    {
                      chip: "You're Online",
                      tone: "green",
                      section: 1,
                      status: "New household form",
                      note: "The surveyor starts at the door",
                    },
                    {
                      chip: "No signal",
                      tone: "red",
                      section: 3,
                      status: "Still working offline",
                      note: "Each section saves on the phone",
                    },
                    {
                      chip: "Draft saved",
                      tone: "amber",
                      section: 5,
                      status: "Interrupted at the door",
                      note: "The draft waits on the home screen",
                    },
                    {
                      chip: "Back online",
                      tone: "green",
                      section: 11,
                      status: "Finished, then sent",
                      note: "The saved form goes when the network returns",
                    },
                    {
                      chip: "Submitted",
                      tone: "green",
                      section: 11,
                      status: "Counted as completed",
                      note: "It moves from Drafts to Completed",
                    },
                  ]}
                />
              }
              goals={[
                {
                  title: "Never lose a form, even with no signal.",
                  icon: <Save className="h-5 w-5" />,
                },
                {
                  title: "Show at a glance what's done, drafted and flagged.",
                  icon: <LayoutList className="h-5 w-5" />,
                },
                {
                  title: "Ask for consent in words a household understands.",
                  icon: <FileSignature className="h-5 w-5" />,
                },
                {
                  title: "Give every officer one place to add and track their team.",
                  icon: <UsersRound className="h-5 w-5" />,
                },
              ]}
            />
          </Cine>
          <Cine preset="expand">
            <OverlayPhoto
              image={SCENE.hand}
              bubbles={[
                {
                  chip: "Auto-saving",
                  tone: "green",
                  text: "Head of family details · section 2 of 11",
                },
                {
                  chip: "Location captured",
                  tone: "saffron",
                  text: "Confirm only when you're at the household.",
                },
              ]}
            />
          </Cine>
        </div>

        {/* Act · Process */}
        <div id="process">
          {/* 6 · Process */}
          <Cine preset="slide">
            <PaperSection
              className="pt-section"
              label={["The", "Process"]}
              headline="15 days given, **8 days used**"
              bubble={{ glyph: "ଓ", label: "Odia script" }}
              caption="Anything not leading to build-ready screens was cut."
            >
              <Process
                given={15}
                used={8}
                steps={[
                  {
                    title: "Decode the inputs",
                    time: "½ day",
                    body: "Turned every rule and question into what the user needs on screen.",
                  },
                  {
                    title: "Desk research",
                    time: "½ day",
                    body: "The five sources below.",
                  },
                  {
                    title: "Wireframes",
                    body: "The surveyor flow and first dashboards, with an AI-assisted first pass.",
                  },
                  {
                    title: "Peer review",
                    body: "Flows reviewed with the design team.",
                  },
                  {
                    title: "Stakeholder review",
                    body: "Direction approved; branding and minor UI changes.",
                  },
                  {
                    title: "High fidelity",
                    body: "Build-ready screens. A second designer took the District Officer flow and logins.",
                  },
                ]}
              />
            </PaperSection>
          </Cine>

          {/* 7 · Desk research */}
          <Cine preset="wipe">
            <PaperSection
              label={["Desk", "Research"]}
              headline="**What I studied** before drawing a screen"
              bubble={{ glyph: "த", label: "Tamil script" }}
              caption="Half a day of desk research, each source tied to a decision."
              side="right"
            >
              <ResearchTable
                rows={[
                  {
                    source: "The approved HTML survey form",
                    looked:
                      "Every approved question and required field.",
                    led: "**11 short sections** around the approved questions.",
                  },
                  {
                    source: "The 40-page technical document",
                    looked:
                      "Roles, permissions and system rules.",
                    led: "**Four personas** and the role chain.",
                  },
                  {
                    source: "Videos of field survey apps in use",
                    looked: "How long forms are filled mid-conversation.",
                    led: "**Auto-save,** with progress always visible.",
                  },
                  {
                    source: "Workflows of similar platforms",
                    looked: "Dashboards for different officer levels.",
                    led: "**One portal layout for every officer,** scoped to their region.",
                  },
                  {
                    source: "Web search",
                    looked: "Consent and multilingual patterns.",
                    led: "**Language first,** and plain-word consent.",
                  },
                ]}
              />
            </PaperSection>
          </Cine>

          {/* 8 · Who I designed for */}
          <Cine preset="rise">
            <PaperSection
              still
              label={["Who I", "Designed for"]}
              headline="Four people use Survey Setu, **each one level above the last**"
              bubble={{ glyph: "ಕ", label: "Kannada script" }}
              caption="Personas drawn from the 40-page technical document."
            >
              <PersonaStory
                people={[
                  {
                    role: "Field Surveyor",
                    scope: "1 village",
                    platform: "Android app",
                    credit: "me",
                    goal: "Finish each household form correctly, in one visit.",
                    context:
                      "Door to door in remote villages, often offline, after one day of training.",
                    pain: "Losing a half-filled form, or having to go back to fix one.",
                    does: "Picks a survey, fills 11 short sections, takes consent, submits.",
                    device: { kind: "phone", ...MOCK.home },
                  },
                  {
                    role: "District Officer",
                    scope: "1 district",
                    aka: "Also the surveyors' supervisor",
                    platform: "Web portal",
                    credit: "shared",
                    goal: "Keep the district's surveyors working and on target.",
                    context: "Manages the surveyors working across the blocks of one district.",
                    pain: "Not knowing who is in the field, or how far a survey has got.",
                    does: "Adds surveyors one at a time or in bulk, and tracks progress.",
                    device: { kind: "browser", ...PORTAL.district },
                  },
                  {
                    role: "State Officer",
                    scope: "1 state",
                    platform: "Web portal",
                    credit: "me",
                    goal: "See how every district in the state is doing.",
                    context: "Oversees the district officers of one state.",
                    pain: "Spotting a district that's falling behind before it's too late.",
                    does: "Adds district officers and checks submitted forms by district, block and village.",
                    device: { kind: "browser", ...PORTAL.state },
                  },
                  {
                    role: "Ministry Admin",
                    scope: "All of India",
                    platform: "Web portal",
                    credit: "me",
                    goal: "Run national surveys with the right people in every state.",
                    context:
                      "Ministry of Tribal Affairs, across 28 states and 8 union territories.",
                    pain: "Setting up officers state by state, by hand.",
                    does: "Creates surveys, adds state and district officers (also in bulk), tracks national progress.",
                    device: { kind: "browser", ...PORTAL.admin },
                  },
                ]}
                nodes={[
                  { role: "Ministry Admin", sub: "Creates surveys" },
                  { role: "State Officer", sub: "One state" },
                  { role: "District Officer", sub: "One district" },
                  { role: "Field Surveyor", sub: "Assigned villages" },
                  { role: "Household", sub: "Never uses the app" },
                ]}
                down="Each level adds the one below and assigns a region."
                up="Forms and progress flow back up."
              />
            </PaperSection>
          </Cine>
        </div>

        {/* Act · Design */}
        <div id="design">
          {/* 9 · User flows */}
          <Cine preset="rise">
            <PaperSection
              label={["User", "Flows"]}
              headline="Two flows: **one for the field,** one for the office"
              bubble={{ glyph: "म", label: "Marathi script" }}
              caption="A short, linear path in the field. One portal in the office."
              side="right"
            >
              <FlowRows
                rows={[
                  {
                    title: "Field Surveyor · Android app",
                    sub: "From opening the app to a submitted household form.",
                    device: "phone",
                    steps: [
                      { label: "Choose language", note: "21 options", screen: MOCK.language.src },
                      { label: "Log in", note: "Mobile number + OTP", icon: "login" },
                      { label: "Home", note: "Form counts", screen: MOCK.home.src },
                      { label: "Pick a survey", screen: MOCK.select.src },
                      {
                        label: "Sections 1–10",
                        note: "Household questions, auto-saved",
                        key: true,
                        screen: MOCK.family.src,
                      },
                      { label: "Section 11", note: "Consent", key: true, screen: MOCK.consent.src },
                      { label: "Submit", note: "Or keep as draft", screen: MOCK.submitted.src },
                    ],
                  },
                  {
                    title: "Officers · Web portal",
                    sub: "One navigation for all three officer roles.",
                    device: "browser",
                    steps: [
                      { label: "Log in", icon: "login" },
                      {
                        label: "Dashboard",
                        note: "Summary + quick actions",
                        key: true,
                        screen: PORTAL.admin.src,
                      },
                      {
                        label: "Surveys",
                        note: "Overview, submitted forms",
                        screen: `${ASSETS}/portal-so-forms.jpg`,
                      },
                      {
                        label: "Users",
                        note: "Add one, or bulk upload",
                        key: true,
                        screen: `${ASSETS}/portal-so-create-do.jpg`,
                      },
                      { label: "Analytics", icon: "analytics" },
                      { label: "Settings", icon: "settings" },
                    ],
                  },
                ]}
              />
            </PaperSection>
          </Cine>

          {/* 10 · Wireframes → feedback → final */}
          <Cine preset="rise">
            <Wireframes
              headline="**Low-fidelity first,** reviewed twice before any polish"
              frames={[
                { ...WF.role, label: "Select role" },
                { ...WF.mission, label: "My mission" },
                { ...WF.areas, label: "Area assignments" },
                { ...WF.consent, label: "Data consent" },
                { ...WF.geo, label: "Location" },
                { ...WF.scheme, label: "Scheme mapping" },
                { ...WF.review, label: "Review" },
                { ...WF.saved, label: "Saved offline" },
              ]}
              footnote="The purple was a placeholder theme, not a brand colour."
            />
          </Cine>
          <Cine preset="flip">
            <PaperSection
              className="pt-section"
              label={["Wireframe to", "Final"]}
              headline="What changed **after feedback**"
              bubble={{ glyph: "తె", label: "Telugu script" }}
            >
              <BeforeAfter
                pairs={[
                  {
                    title: "Consent moved from the first step to the last",
                    before: WF.consent,
                    after: APP.consent,
                    body: "From step 1 of 5 to section 11 of 11.",
                    why: "The common pattern, and the client asked for it.",
                  },
                  {
                    title: "A purple draft became the Ministry's green",
                    before: WF.mission,
                    after: APP.home,
                    body: "Ministry green, the सर्वे सेतु wordmark, and form counts instead of a village list.",
                    why: "The app had to carry the Ministry's identity.",
                  },
                  {
                    title: "Five draft steps became eleven short sections",
                    before: WF.geo,
                    after: APP.geo,
                    body: "The full question set went in, with auto-save shown on screen.",
                    why: "Short sections are easier to resume.",
                  },
                  {
                    title: "The role picker was dropped",
                    before: WF.role,
                    after: APP.language,
                    body: "The app now opens by asking for a language, not a role.",
                    why: "Officers assign roles when they add you.",
                  },
                ]}
              />
            </PaperSection>
          </Cine>

          {/* 11 · Branding */}
          <Cine preset="pop">
            <BrandingStyle
              note="My wordmark, सर्वे सेतु (“Survey Bridge”), in two weights of Ministry green."
              photo={SCENE.nokia}
            />
          </Cine>

          {/* 12 · Branding: type and colour, from the MoTA design system */}
          <Cine preset="spin">
            <TypeAndColour
              note="From the MoTA design system: Noto Sans for Indian scripts, and Ministry green."
              swatches={[
                [
                  { hex: "#057724", name: "Primary" },
                  { hex: "#222223", name: "Secondary", ring: true },
                  { hex: "#FFFFFF", name: "Neutral 0", dark: true },
                  { hex: "#727272", name: "Text hint" },
                ],
                [
                  { hex: "#3C9718", name: "Success" },
                  { hex: "#B77224", name: "Warning" },
                  { hex: "#B7131A", name: "Danger" },
                ],
              ]}
            />
          </Cine>
        </div>

        {/* Act · Solution */}
        <div id="solution">
          {/* 13 · Design decisions — field app */}
          <Cine preset="rise">
            <InkStatement
              label={["Design decisions ·", "Field app"]}
              headline="Every screen answers **one question for the surveyor**"
              caption="What am I doing, is it saved, and what's next?"
              bubble={{ glyph: "বা", label: "Bengali script" }}
            />
          </Cine>
          <Cine preset="stand">
            <PhoneShowcase
              word="Home"
              phone={MOCK.home}
              left={[
                {
                  title: "Online status",
                  body: "“You're Online” at the top, so surveyors know when their forms can be sent.",
                  pin: [46, 9],
                },
                {
                  title: "Current survey",
                  body: "Shown first, with a switch — most surveyors work on one survey at a time.",
                  pin: [94, 36],
                },
              ]}
              right={[
                {
                  title: "Form counts",
                  body: "Completed, reviewed, draft and flagged: the four things a surveyor acts on.",
                  pin: [50, 62],
                },
                {
                  title: "One main button",
                  body: "Start a new form. Nothing else competes for attention.",
                  pin: [93, 94],
                },
              ]}
            />
          </Cine>
          <Cine preset="stand">
            <PhoneShowcase
              word="Location"
              wordAt="bottom"
              phone={MOCK.geo}
              left={[
                {
                  title: "Place first",
                  body: "The household is pinned before any question, so every form is tied to a place.",
                  pin: [62, 45],
                },
                {
                  title: "Auto-saving",
                  body: "Shown on every section, so closing the app never feels risky.",
                  pin: [66, 23],
                },
              ]}
              right={[
                {
                  title: "Recapture",
                  body: "One tap to try again when the GPS signal is weak.",
                  pin: [93, 61],
                },
                {
                  title: "Section progress",
                  body: "“1/11 sections” and a bar, so the surveyor always knows how far is left.",
                  pin: [14, 19],
                },
              ]}
            />
          </Cine>
          <Cine preset="stand">
            <PhoneShowcase
              word="Consent"
              phone={MOCK.consent}
              left={[
                {
                  title: "Plain declaration",
                  body: "What's collected and why, in full, before anyone signs.",
                  pin: [96, 48],
                },
                {
                  title: "The law, in words",
                  body: "India's data-protection law, explained without legal language.",
                  pin: [96, 64],
                },
              ]}
              right={[
                {
                  title: "Read and agreed",
                  body: "A checkbox confirms the household has heard and understood the declaration.",
                  pin: [7, 93],
                },
                { title: "Last section", body: "Nothing submits without it.", pin: [63, 18] },
              ]}
            />
          </Cine>

          {/* 14 · Design decisions — portals */}
          <Cine preset="tilt">
            <PaperSection
              className="pt-section"
              label={["Design decisions ·", "Portals"]}
              headline="One portal, **three levels of scope**"
              bubble={{ glyph: "ગુ", label: "Gujarati script" }}
              caption="One layout; each officer sees only their own region."
            >
              <RoleDashboards
                hero={SCENE.macbook}
                items={[
                  {
                    role: "Ministry Admin",
                    scope:
                      "All of India: 28 states and 8 UTs.",
                    credit: "me",
                    screen: PORTAL.admin,
                  },
                  {
                    role: "State Officer",
                    scope:
                      "One state: its district officers and surveyors.",
                    credit: "me",
                    screen: PORTAL.state,
                  },
                  {
                    role: "District Officer",
                    scope: "One district: who is in the field right now.",
                    credit: "shared",
                    screen: PORTAL.district,
                  },
                ]}
                shared={[
                  {
                    title: "Summary first",
                    body: "“How are we doing?” answered at the top.",
                  },
                  {
                    title: "Quick actions",
                    body: "Adding the level below is one click.",
                  },
                  {
                    title: "Same progress table",
                    body: "Every level reads progress the same way.",
                  },
                ]}
              />
            </PaperSection>
          </Cine>
          <Cine preset="swing">
            <BrowserShowcase
              word="Onboard"
              screen={{
                src: `${ASSETS}/portal-so-create-do.jpg`,
                alt: "State Officer portal — Create New District Officer: personal details, then Assign Region with state and district",
                height: 1685,
                label: "Survey Setu · State Officer",
              }}
              inset={{
                src: `${ASSETS}/portal-bulk-upload.jpg`,
                alt: "Bulk upload dialog — a CSV template, a drop zone, and how-to steps for adding many officers at once",
                width: 1740,
                height: 1030,
              }}
              notes={[
                {
                  title: "Assign a region",
                  body: "Set at creation, using official location codes.",
                },
                {
                  title: "One or many",
                  body: "A short form, or a CSV for hundreds.",
                },
              ]}
            />
          </Cine>

          {/* 15 · Accessibility & language */}
          <Cine preset="pop">
            <PaperSection
              className="pt-section"
              label={["Accessibility", "& Language"]}
              headline="Built for **21 languages** and first-time smartphone users"
              bubble={{ glyph: "हिं", label: "Hindi script" }}
            >
              <NumberGrid
                cells={[
                  {
                    title: "21 languages",
                    body: "Chosen on the very first screen, **each written in its own script.**",
                    art: <ScriptCycle />,
                  },
                  {
                    title: "Plain words",
                    body: "No technical terms in the app; **consent written for a household,** not a lawyer.",
                  },
                  {
                    title: "Large targets",
                    body: "**Big buttons and one main action** per screen.",
                  },
                  {
                    title: "Status in words",
                    body: "Every status has a label, **not just a colour:** Completed, Draft, Flagged.",
                  },
                ]}
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div data-cine-media>
                  <Plate
                    {...SCENE.realme}
                    className="aspect-[1/1.02]"
                    sizes="(min-width: 768px) 560px, 92vw"
                  />
                </div>
                <PhoneCard {...MOCK.forms} className="aspect-[1/1.02]" />
              </div>
            </PaperSection>
          </Cine>
        </div>

        {/* Act · Outcome */}
        <div id="outcome">
          {/* 16 · Outcome */}
          <Cine preset="lift">
            <Impact
              title="Signed off first time, live three months later"
              metrics={[
                { value: "0 rework rounds", label: "At Ministry sign-off" },
                { value: "3 months", label: "From sign-off to live" },
                { value: "10+ lakh", label: "Surveys recorded (1 million+)" },
              ]}
              devices={[SCENE.zenbook, SCENE.dell, SCENE.ipad]}
            />
          </Cine>

          {/* 17 · Reflection */}
          <Cine preset="rise">
            <NextChapter
              headline="What I'd **do differently** next time"
              bubble={{ glyph: "ಕ", label: "Kannada script" }}
              items={[
                {
                  title: "Test with surveyors",
                  body: "There was no time to watch them work a village. I'd close that first.",
                },
                {
                  title: "Oversight vs. surveillance",
                  body: "Field tracking helps data quality but can feel like surveillance.",
                },
              ]}
            />
          </Cine>
        </div>

        <Band className="pt-section">
          <MoreCases />
        </Band>

        {/* 18 · Thanks */}
        <Cine preset="stand">
          <Thanks
            linkedin={linkedin}
            scene={SCENE.wooden}
            body="Happy to walk you through the trade-offs."
          />
        </Cine>
      </main>

      <Footer />
    </div>
  );
}
