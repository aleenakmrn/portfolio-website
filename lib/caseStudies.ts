export type CaseStudy = {
  slug: string;
  meta: { label: string; value: string }[];
  intro: string;
  glance: { label: string; text: string }[];
  results: { value: string; label: string }[];
  resultsNote: string;
  context: {
    kicker: string;
    title: string;
    paragraphs: string[];
    quote?: { text: string; source: string };
  };
  research: {
    kicker: string;
    title: string;
    intro: string;
    insights: { marker: string; title: string; body: string }[];
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    steps: { title: string; body: string; artifacts: string[] }[];
  };
  solution: {
    kicker: string;
    title: string;
    intro: string;
    figureCaption: string;
    features: { title: string; body: string }[];
  };
  outcome: {
    kicker: string;
    quote: string;
    attribution: string;
    body: string;
  };
  learnings: {
    kicker: string;
    title: string;
    lessons: { title: string; body: string }[];
  };
  externalLinks?: { label: string; href: string }[];
};

export const caseStudies: Record<string, CaseStudy> = {
  blank: {
    slug: 'blank',
    intro:
      'A Chrome extension that reduces cognitive overload by turning overwhelming assignments into calm, achievable steps for students with executive dysfunction.',
    meta: [
      { label: 'Role', value: 'Lead UX/UI designer' },
      { label: 'Timeline', value: '8 months' },
      { label: 'Team', value: 'Solo · 15+ student interviews' },
      { label: 'Tools', value: 'Figma, React, AI prototyping' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Neurodivergent students stall at “where do I start?” when an assignment arrives as a dense page of instructions.',
      },
      {
        label: 'Approach',
        text: 'Co-design with 15+ Autistic and ADHD students, then prototype an AI breakdown that surfaces one clear next step.',
      },
      {
        label: 'Outcome',
        text: 'Testers reported far less cognitive load and completed more tasks without asking for help.',
      },
    ],
    results: [
      { value: '89%', label: 'lower reported cognitive load' },
      { value: '76%', label: 'task completion' },
      { value: '8/10', label: 'satisfaction' },
      { value: '92%', label: 'WCAG AA checklist passed' },
    ],
    resultsNote: 'Self-reported feedback from student testers and an accessibility audit of the prototype.',
    context: {
      kicker: 'Context',
      title: 'Assignments were built for reading, not starting.',
      paragraphs: [
        'Students with executive dysfunction often understand the work but freeze at the first step. Their learning platform shows every deadline, rubric and resource at once, with no hint of what to do first.',
        'Productivity tools assume the user can already plan. I wanted BLANK to do the planning with them, then get out of the way.',
      ],
    },
    research: {
      kicker: 'Research',
      title: 'Three things students told me',
      intro: 'Fifteen interviews with Autistic and ADHD students shaped every product decision.',
      insights: [
        {
          marker: '15+',
          title: 'The blank page problem',
          body: 'Students described a freeze response in front of long assignment briefs. The first step was never obvious.',
        },
        {
          marker: '12/15',
          title: 'Too much at once',
          body: 'Dashboards showed every deadline at the same time. Students wanted progressive disclosure, not another overview.',
        },
        {
          marker: '13/15',
          title: 'One next step',
          body: 'Testers asked for a single recommended action instead of a full plan they would have to prioritise themselves.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'From interviews to a working extension',
      intro: 'Four phases, each ending in something testable.',
      steps: [
        {
          title: 'Research & co-design',
          body: 'Interviewed 15+ students, mapped the assignment journey and set design principles with neurodivergent advocates.',
          artifacts: ['Interview synthesis', 'Journey map', 'Design principles'],
        },
        {
          title: 'Information architecture',
          body: 'Layered the experience from assignment to phase to micro-step, with priority tags and honest time estimates.',
          artifacts: ['IA map', 'Content model', 'Task taxonomy'],
        },
        {
          title: 'Prototype & test',
          body: 'Built the AI breakdown as a Chrome extension and ran three rounds of usability testing, tuning tone, pacing and copy.',
          artifacts: ['Figma prototypes', 'React extension', 'Usability reports'],
        },
        {
          title: 'Accessibility & polish',
          body: 'Raised contrast to WCAG AA, made the flow keyboard-first and checked every state with a screen reader.',
          artifacts: ['Accessibility checklist', 'Component inventory', 'Edge-case states'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'Calm on the outside, structured underneath',
      intro:
        'BLANK strips an assignment down to what matters, then turns it into steps small enough to start.',
      figureCaption: 'The assignment view pairs an AI breakdown with one highlighted next step.',
      features: [
        {
          title: 'An assignment, seen calmly',
          body: 'BLANK detects the assignment and removes everything that is not the title, the due date or your progress.',
        },
        {
          title: 'One next step at a time',
          body: 'Micro-steps arrive with realistic time estimates, always highlighting the easiest place to begin.',
        },
        {
          title: 'Progress you can feel',
          body: 'A checklist for focus and a roadmap view for the full picture, both readable at a glance.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“Instead of feeling paralyzed by complexity, I now have a clear path forward.”',
      attribution: 'User-testing participant',
      body: 'Across testing, 89% reported lower cognitive load and 76% completed tasks they had previously abandoned. BLANK is open source and built with React.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'What I would carry into the next product',
      lessons: [
        {
          title: 'Reduce before you add',
          body: 'Every feature had to earn its place. The calmest version tested best, so I kept cutting until only the next step remained.',
        },
        {
          title: 'Test the tone, not just the flow',
          body: 'Wording changed how safe students felt. A gentler sentence often did more than a new control.',
        },
        {
          title: 'Accessibility is the product',
          body: 'Keyboard flow, contrast and screen-reader states are not polish at the end. For neurodivergent users, they are the reason the tool works.',
        },
      ],
    },
    externalLinks: [{ label: 'View source on GitHub', href: 'https://github.com/aleenakmrn/blank' }],
  },

  'otter-wise': {
    slug: 'otter-wise',
    intro:
      'An educational platform that helps adults 40+ recognise and avoid romance scams through interactive learning, peer support and real-world incentives. Built on empathy, not fear.',
    meta: [
      { label: 'Role', value: 'Lead UX/UI & product' },
      { label: 'Timeline', value: '4 months' },
      { label: 'Team', value: 'Personal project · 80+ interviews & surveys' },
      { label: 'Tools', value: 'Figma, prototyping, research' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Romance scams cost billions every year, yet most victims never report them. Fear-based warnings only deepen the shame.',
      },
      {
        label: 'Approach',
        text: 'Researched with 80+ adults and fraud specialists, then designed interactive scenarios and peer support around empathy.',
      },
      {
        label: 'Outcome',
        text: 'Testers recognised red flags faster and felt more confident asking for a second opinion.',
      },
    ],
    results: [
      { value: '94%', label: 'red-flag recognition' },
      { value: '87%', label: 'confidence increase' },
      { value: '9.2/10', label: 'safety score' },
      { value: '71%', label: 'weekly engagement' },
    ],
    resultsNote: 'Beta-tester feedback after one learning session and four weeks of access.',
    context: {
      kicker: 'Context',
      title: 'Shame is the real barrier',
      paragraphs: [
        'Adults 40+ are a fast-growing target for romance scams, and the least likely to report them. Warnings lean on fear and cynicism, which makes victims feel foolish rather than prepared.',
        'Otter Wise reframes the problem: teach the scammer’s script, let people practise on realistic scenarios, and build a community where asking for help feels normal.',
      ],
    },
    research: {
      kicker: 'Research',
      title: 'What 80+ conversations taught me',
      intro: 'Interviews with adults and fraud specialists revealed a different set of needs than the warnings I started with.',
      insights: [
        {
          marker: '74%',
          title: 'Shame silences people',
          body: 'Seventy-four percent said they would not tell anyone if they were scammed, out of embarrassment or fear of judgement.',
        },
        {
          marker: '80+',
          title: 'Fear doesn’t teach',
          body: 'Warning lists were skimmed and forgotten. Participants wanted to see the playbook in action, in the scammer’s own words.',
        },
        {
          marker: '+87%',
          title: 'Confidence, not cynicism',
          body: 'The goal is not to distrust everyone online, it is to feel equipped when a conversation starts to turn.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'Research, learning design, community',
      intro: 'A four-phase process that moved from listening to testing a full learning loop.',
      steps: [
        {
          title: 'Empathy research',
          body: 'Interviewed 80+ adults and fraud specialists, ran a survey and mapped the moments where a scam escalates.',
          artifacts: ['Interview synthesis', 'Affinity map', 'Persona'],
        },
        {
          title: 'Learning model',
          body: 'Designed short lessons around realistic chat scenarios, each naming one red-flag pattern at a time.',
          artifacts: ['Curriculum map', 'Lesson flow', 'Quiz model'],
        },
        {
          title: 'Community & motivation',
          body: 'A peer hub of real stories, gentle check-ins and real-world rewards for completing safety goals.',
          artifacts: ['Community IA', 'Reward mechanics', 'Wireframes'],
        },
        {
          title: 'Test & refine',
          body: 'Ran two rounds with beta testers and rebalanced tone, pacing and the amount of text on screen.',
          artifacts: ['Test plans', 'Findings', 'Iteration log'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'Practise the moments that matter',
      intro: 'Lessons look like a conversation, not a lecture. Every step keeps the learner safe, informed and in control.',
      figureCaption: 'A scenario from Lesson 3: spot the script, then understand why it works.',
      features: [
        {
          title: 'Learn by spotting the script',
          body: 'Short interactive scenarios put common scam lines in front of users, with immediate, judgement-free feedback.',
        },
        {
          title: 'Someone has your back',
          body: 'A community hub pairs real stories with check-ins, so asking for a second opinion feels normal.',
        },
        {
          title: 'Rewards for real life',
          body: 'Small incentives encourage safe offline behaviour and keep learners returning week after week.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“Otter Wise gave me practical tools and community. I don’t feel cynical about dating anymore, I feel equipped.”',
      attribution: 'Beta tester, age 52',
      body: 'After a single session, 94% of testers recognised the red flags in simulated scenarios. Confidence rose for 87% and 71% returned weekly during beta.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'What I would carry into the next product',
      lessons: [
        {
          title: 'Empathy is the entry point',
          body: 'People do not learn when they feel judged. Designing for dignity first made the rest of the experience possible.',
        },
        {
          title: 'Design the first five minutes',
          body: 'A warm, practical first lesson did more for retention than any reward, so I rebuilt the intro around one quick win.',
        },
        {
          title: 'Measure confidence, not knowledge',
          body: 'Knowing the signs is only half the work. Asking testers whether they would act changed which scenarios I chose.',
        },
      ],
    },
  },

  halden: {
    slug: 'halden',
    intro:
      'A finance workspace for independent studios that answers the question owners actually ask every morning: how much can I safely pay myself?',
    meta: [
      { label: 'Role', value: 'Product designer, research to UI' },
      { label: 'Timeline', value: '6 weeks' },
      { label: 'Team', value: 'Solo · 6 studio owners' },
      { label: 'Tools', value: 'Figma, Maze, Notion' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Independent studios can see their totals, but not what is actually safe to pay themselves this month.',
      },
      {
        label: 'Approach',
        text: 'Interviewed six studio owners and built the dashboard around one decision instead of a wall of financial data.',
      },
      {
        label: 'Outcome',
        text: 'Testers answered “what’s safe to spend?” in 22 seconds instead of nearly three minutes.',
      },
    ],
    results: [
      { value: '22s', label: 'to answer “safe to spend?” (was 2m 40s)' },
      { value: '6/6', label: 'completed an invoice follow-up unassisted' },
      { value: '8.4/10', label: 'ease of use' },
      { value: '12 → 4', label: 'dashboard modules, after testing' },
    ],
    resultsNote: 'Moderated usability sessions with six independent studio owners.',
    context: {
      kicker: 'Context',
      title: 'A bank balance is not cashflow.',
      paragraphs: [
        'Independent studio owners run payroll, tax and invoices from spreadsheets. They can tell you what is in the bank, but not how much of it is already promised to the tax office, contractors or next month’s rent.',
        'Halden leads with the answer, then shows its reasoning. I designed it as a self-initiated concept project to practise data-heavy product design from research through handoff.',
      ],
    },
    research: {
      kicker: 'Research',
      title: 'The question behind the numbers',
      intro: 'Six interviews, a spreadsheet audit and a short survey of 24 studio owners.',
      insights: [
        {
          marker: '5/6',
          title: 'Bank balance is not cashflow',
          body: 'Owners tracked invoices in their heads. They knew their balance, not how long it would last.',
        },
        {
          marker: '3 tools',
          title: 'The answer lives in three places',
          body: 'Invoices, the bank app and a spreadsheet had to be reconciled manually every week.',
        },
        {
          marker: 'After due',
          title: 'Late invoices surprise them',
          body: 'Follow-ups started only after payment was overdue, because invoice aging was never visible at a glance.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'From spreadsheet audit to a four-module dashboard',
      intro: 'Short, focused phases with a usability test before any visual polish.',
      steps: [
        {
          title: 'Research & audit',
          body: 'Interviewed six studio owners, audited their spreadsheets and mapped the weekly cashflow routine.',
          artifacts: ['Interview notes', 'Workflow map', 'Jobs-to-be-done'],
        },
        {
          title: 'Decision model',
          body: 'Built the product around “safe to spend”, modelling tax set-aside and committed costs underneath.',
          artifacts: ['IA', 'Calculation rules', 'Low-fi wireframes'],
        },
        {
          title: 'Prototype & test',
          body: 'Tested a mid-fidelity prototype in Maze with six owners, cutting the dashboard from 12 modules to four.',
          artifacts: ['Figma prototype', 'Test scripts', 'Findings'],
        },
        {
          title: 'Design system & handoff',
          body: 'Defined type, colour, spacing and states, then documented components and edge cases for build.',
          artifacts: ['Tokens', 'Component library', 'Developer notes'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'One number first, everything else on demand',
      intro: 'The dashboard answers the most important question in the first glance and keeps the supporting detail one level down.',
      figureCaption: 'The overview: safe to spend, a six-week forecast and invoice aging in one view.',
      features: [
        {
          title: 'Safe to spend, explained',
          body: 'A single headline figure that accounts for tax set-aside and committed bills, with a plain-language breakdown.',
        },
        {
          title: 'A six-week forecast',
          body: 'Quiet weeks and tight months become visible before they arrive, so owners can plan hires or holidays.',
        },
        {
          title: 'Invoices that follow up',
          body: 'Aging is colour-coded and a reminder can be sent from the invoice row in one click.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“It’s the first time a dashboard told me what to do, not just what happened.”',
      attribution: 'Studio owner, usability study',
      body: 'In moderated testing, owners found the answer in 22 seconds on average, down from 2 minutes 40 seconds in their own spreadsheets. Every participant completed an invoice follow-up without help.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'Notes from designing with numbers',
      lessons: [
        {
          title: 'Design the decision, not the dashboard',
          body: 'The interface improved every time I asked what question it answered, and got worse every time I added a metric.',
        },
        {
          title: 'Prototype with real numbers',
          body: 'Fake figures made testers polite. Real invoices made them critical, which is where the useful feedback lived.',
        },
        {
          title: 'Simplicity is subtractive work',
          body: 'Reducing 12 modules to four took more judgement than designing them. The last four earned their place.',
        },
      ],
    },
  },

  kerb: {
    slug: 'kerb',
    intro:
      'A transit companion that plans journeys around accessibility instead of assuming every staircase is fine, built from field research with disabled riders.',
    meta: [
      { label: 'Role', value: 'UX researcher & designer' },
      { label: 'Timeline', value: '8 weeks' },
      { label: 'Team', value: 'Solo · 7 participants' },
      { label: 'Tools', value: 'Figma, Miro, VoiceOver, Stark' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Transit apps rank the fastest route, even when it ends at a staircase or an out-of-service lift.',
      },
      {
        label: 'Approach',
        text: 'Field research with disabled riders, then a route planner designed around step-free confidence.',
      },
      {
        label: 'Outcome',
        text: 'All five test participants planned a step-free journey unassisted and rated their confidence 4.6 out of 5.',
      },
    ],
    results: [
      { value: '4.6/5', label: 'route confidence (was 2.6/5)' },
      { value: '5/5', label: 'planned a step-free route unassisted' },
      { value: '0', label: 'critical screen-reader blockers' },
      { value: '44px', label: 'minimum touch target' },
    ],
    resultsNote: 'Task-based evaluation with five participants, including two VoiceOver users.',
    context: {
      kicker: 'Context',
      title: 'Fastest is not the same as possible.',
      paragraphs: [
        'For wheelchair users, people with strollers and low-vision riders, a journey fails the moment it meets a staircase or a broken lift. Mainstream transit apps optimise for time and bury accessibility in settings.',
        'Kerb is a concept companion that makes step-free travel the default. It shows uncertainty honestly, because knowing a lift is working matters as much as the route itself.',
      ],
    },
    research: {
      kicker: 'Research',
      title: 'What riders told me, and showed me',
      intro: 'Seven interviews, two ride-alongs and an accessibility audit of three stations.',
      insights: [
        {
          marker: '1 barrier',
          title: 'Fastest isn’t useful if it ends in stairs',
          body: 'Every participant rejected a route with a single barrier, even when it was ten minutes quicker.',
        },
        {
          marker: '7/7',
          title: 'Knowledge lives in memory and community',
          body: 'Riders kept their own lists of working lifts, entrances and staffed booths that no official app showed.',
        },
        {
          marker: '100m',
          title: 'Confidence drops at the last 100 metres',
          body: 'Finding the right entrance was harder than planning the route or riding it.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'Field research first, interface second',
      intro: 'Four phases that kept disabled riders involved from the first interview to the final spec.',
      steps: [
        {
          title: 'Field research',
          body: 'Interviewed seven riders, joined two journeys and audited three stations for entrances, lifts and signage.',
          artifacts: ['Field notes', 'Audit matrix', 'Journey map'],
        },
        {
          title: 'Route model & IA',
          body: 'Made step-free a first-class control, with honest status states for lifts: open, closed or unknown.',
          artifacts: ['Route logic', 'IA', 'Content guidelines'],
        },
        {
          title: 'Inclusive testing',
          body: 'Tested with VoiceOver, keyboard and large text over two rounds, rewriting status copy and tap targets.',
          artifacts: ['Prototype', 'Test script', 'Issue log'],
        },
        {
          title: 'Specs & annotations',
          body: 'Annotated accessibility behaviour, motion preferences and fallback states for engineering handoff.',
          artifacts: ['Annotated specs', 'Accessibility checklist', 'States guide'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'A route you can trust before you leave home',
      intro: 'Results are ranked by what is possible, not only what is fastest, and every status is written to be understood.',
      figureCaption: 'Route options prioritise step-free journeys; station pages surface live lift status and accessible entrances.',
      features: [
        {
          title: 'Step-free by default',
          body: 'Routes are ordered by accessibility first, with the time trade-off shown clearly instead of hidden.',
        },
        {
          title: 'Honest live status',
          body: 'Lift and entrance states are labelled open, closed or unknown, so the interface never promises more than it knows.',
        },
        {
          title: 'Confident last 100 metres',
          body: 'Station pages show accessible entrances, distances and guidance that works with VoiceOver and large text.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“I could actually tell whether the station would work before I left home.”',
      attribution: 'Wheelchair user, study participant',
      body: 'All five participants planned a step-free route without assistance. Confidence ratings rose from 2.6 to 4.6 out of five, and the revised flow removed every critical screen-reader blocker.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'Notes from designing for confidence',
      lessons: [
        {
          title: 'Accessibility is information design',
          body: 'The biggest barriers were unclear status and missing context, not a lack of features. Writing clearly was the design work.',
        },
        {
          title: 'Field context changes the problem',
          body: 'Two ride-alongs reframed the project: planning the route mattered less than trusting the last 100 metres.',
        },
        {
          title: 'Design the fallback, not just the happy path',
          body: 'A broken lift is normal, not an error. Handling “unknown” honestly became the core of the product.',
        },
      ],
    },
  },
};

export function getCaseStudy(slug: string): CaseStudy {
  const study = caseStudies[slug];
  if (!study) {
    throw new Error(`Unknown case study: ${slug}`);
  }
  return study;
}
