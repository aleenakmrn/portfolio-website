export type ResearchMapBranch = {
  label: string;
  leaves: string[];
  accent?: boolean;
};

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
    caption: string;
    map: { center: string[]; meta: string; branches: ResearchMapBranch[] };
    insights: { marker: string; title: string; body: string }[];
  };
  process: {
    kicker: string;
    title: string;
    intro: string;
    caption: string;
    steps: { title: string; body: string; artifacts: string[] }[];
  };
  solution: {
    kicker: string;
    title: string;
    intro: string;
    figureCaption: string;
    diagramCaption: string;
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
      'A Chrome extension that turns overwhelming assignments into calm, achievable steps for students with executive dysfunction.',
    meta: [
      { label: 'Role', value: 'Lead UX/UI designer' },
      { label: 'Timeline', value: '8 months' },
      { label: 'Team', value: 'Solo · 15+ student interviews' },
      { label: 'Tools', value: 'Figma, React, AI prototyping' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Neurodivergent students stall at “where do I start?” when assignments arrive as a dense wall of instructions.',
      },
      {
        label: 'Approach',
        text: 'Co-design with 15+ Autistic and ADHD students, then prototype an AI breakdown led by one clear next step.',
      },
      {
        label: 'Outcome',
        text: 'Testers reported far less cognitive load and finished work they had previously abandoned.',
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
        'Students with executive dysfunction understand the work but freeze at the first step. Their platform shows every deadline, rubric and resource at once.',
        'BLANK does the planning with them, then gets out of the way.',
      ],
      quote: {
        text: '“I open the assignment, read the same sentence five times, and close the tab.”',
        source: 'Interview participant, P4',
      },
    },
    research: {
      kicker: 'Research',
      title: 'Three things students told me',
      intro: 'Fifteen interviews with Autistic and ADHD students shaped every product decision.',
      caption: 'Affinity map from 15+ interviews — four barriers, and the one thing that helped.',
      map: {
        center: ['Where do', 'I start?'],
        meta: '15+ interviews',
        branches: [
          {
            label: 'Freeze at the brief',
            leaves: ['Long briefs read as a wall', 'First step was never obvious'],
          },
          {
            label: 'Everything at once',
            leaves: ['Deadlines, rubric, resources', 'No sense of priority'],
          },
          {
            label: 'Tools assume a plan',
            leaves: ['To-do apps ask for a plan first', 'Plans get abandoned by week 2'],
          },
          {
            label: 'Tone changes safety',
            leaves: ['Harsh copy deepens the shame', 'Gentle wording felt doable'],
          },
          {
            label: 'What actually helps',
            accent: true,
            leaves: ['One recommended next step', 'Honest time estimates'],
          },
        ],
      },
      insights: [
        {
          marker: '15+',
          title: 'The blank page problem',
          body: 'Students freeze in front of long briefs. The first step was never obvious.',
        },
        {
          marker: '12/15',
          title: 'Too much at once',
          body: 'Dashboards showed every deadline at once. They wanted one thing at a time.',
        },
        {
          marker: '13/15',
          title: 'One next step',
          body: 'Testers asked for a single recommended action, not a plan to prioritise themselves.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'From interviews to a working extension',
      intro: 'Four phases, each ending in something testable.',
      caption: 'Process map — four phases from 15+ interviews to a working Chrome extension.',
      steps: [
        {
          title: 'Research & co-design',
          body: 'Interviewed 15+ students, mapped the assignment journey and set principles with neurodivergent advocates.',
          artifacts: ['Interview synthesis', 'Journey map', 'Design principles'],
        },
        {
          title: 'Information architecture',
          body: 'Layered assignment → phase → micro-step, with priority tags and honest time estimates.',
          artifacts: ['IA map', 'Content model', 'Task taxonomy'],
        },
        {
          title: 'Prototype & test',
          body: 'Built the AI breakdown as a Chrome extension; three rounds of testing tuned tone, pacing and copy.',
          artifacts: ['Figma prototypes', 'React extension', 'Usability reports'],
        },
        {
          title: 'Accessibility & polish',
          body: 'WCAG AA contrast, keyboard-first flow and every state checked with a screen reader.',
          artifacts: ['Accessibility checklist', 'Component inventory', 'Edge-case states'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'Calm on the outside, structured underneath',
      intro: 'BLANK strips an assignment down to what matters, then turns it into steps small enough to start.',
      figureCaption: 'The assignment view pairs an AI breakdown with one highlighted next step.',
      diagramCaption: 'One essay becomes three phases and a ladder of micro-steps, with the easiest next step picked for you.',
      features: [
        {
          title: 'An assignment, seen calmly',
          body: 'BLANK hides everything that is not the title, due date or your progress.',
        },
        {
          title: 'One next step at a time',
          body: 'Micro-steps with realistic time estimates, always highlighting where to begin.',
        },
        {
          title: 'Progress you can feel',
          body: 'A focus checklist and a roadmap view, both readable at a glance.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“Instead of feeling paralyzed by complexity, I now have a clear path forward.”',
      attribution: 'User-testing participant',
      body: 'In testing, 89% reported lower cognitive load and 76% finished tasks they had abandoned. BLANK is open source and built with React.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'What I would carry into the next product',
      lessons: [
        {
          title: 'Reduce before you add',
          body: 'The calmest version tested best. I kept cutting until only the next step remained.',
        },
        {
          title: 'Test the tone, not just the flow',
          body: 'A gentler sentence often did more than a new control.',
        },
        {
          title: 'Accessibility is the product',
          body: 'For neurodivergent users, keyboard flow, contrast and screen-reader states are the reason the tool works.',
        },
      ],
    },
    externalLinks: [{ label: 'View source on GitHub', href: 'https://github.com/aleenakmrn/blank' }],
  },

  'otter-wise': {
    slug: 'otter-wise',
    intro:
      'An empathy-led platform that helps adults 40+ recognise and avoid romance scams through practice and peer support.',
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
        'Adults 40+ are a fast-growing target for romance scams — and the least likely to report them. Warnings lean on fear, which makes victims feel foolish rather than prepared.',
        'Otter Wise teaches the scammer’s script, lets people practise, and makes asking for help feel normal.',
      ],
      quote: {
        text: '“I didn’t want to admit it had happened to me. I thought everyone would say I should have known.”',
        source: 'Interview participant, 58',
      },
    },
    research: {
      kicker: 'Research',
      title: 'What 80+ conversations taught me',
      intro: 'Interviews with adults and fraud specialists overturned the warnings I started with.',
      caption: 'Affinity map from 80+ conversations — shame, not ignorance, keeps people silent.',
      map: {
        center: ['Why do they', 'stay silent?'],
        meta: '80+ conversations',
        branches: [
          {
            label: 'Shame keeps it quiet',
            leaves: ['74% would tell no one', 'Fear of being judged'],
          },
          {
            label: 'Warnings don’t teach',
            leaves: ['Lists get skimmed, then forgotten', 'They want to see the playbook'],
          },
          {
            label: 'Isolation helps scammers',
            leaves: ['“Who would I even ask?”', 'A second opinion feels awkward'],
          },
          {
            label: 'Fear makes cynics',
            leaves: ['“Trust no one” is not a skill', 'Confidence beats suspicion'],
          },
          {
            label: 'What builds confidence',
            accent: true,
            leaves: ['Practising realistic scenarios', 'Understanding the scammer’s script'],
          },
        ],
      },
      insights: [
        {
          marker: '74%',
          title: 'Shame silences people',
          body: 'Most said they would tell no one if they were scammed, for fear of judgement.',
        },
        {
          marker: '80+',
          title: 'Fear doesn’t teach',
          body: 'Warning lists were skimmed and forgotten. People wanted to see the scammer’s playbook.',
        },
        {
          marker: '+87%',
          title: 'Confidence, not cynicism',
          body: 'The goal is to feel equipped when a conversation turns, not to distrust everyone.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'Research, learning design, community',
      intro: 'A four-phase process that moved from listening to testing a full learning loop.',
      caption: 'Process map — four phases from empathy research to a tested learning loop.',
      steps: [
        {
          title: 'Empathy research',
          body: 'Interviewed 80+ adults and fraud specialists, ran a survey and mapped where a scam escalates.',
          artifacts: ['Interview synthesis', 'Affinity map', 'Persona'],
        },
        {
          title: 'Learning model',
          body: 'Short lessons on realistic chat scenarios, each naming one red-flag pattern at a time.',
          artifacts: ['Curriculum map', 'Lesson flow', 'Quiz model'],
        },
        {
          title: 'Community & motivation',
          body: 'A peer hub of real stories, gentle check-ins and rewards for real-world safety goals.',
          artifacts: ['Community IA', 'Reward mechanics', 'Wireframes'],
        },
        {
          title: 'Test & refine',
          body: 'Two beta rounds rebalanced tone, pacing and the amount of text on screen.',
          artifacts: ['Test plans', 'Findings', 'Iteration log'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'Practise the moments that matter',
      intro: 'Lessons look like a conversation, not a lecture. Every step keeps the learner safe, informed and in control.',
      figureCaption: 'A scenario from Lesson 3: spot the script, then understand why it works.',
      diagramCaption: 'The scammer’s five moves — and the Otter Wise feature that answers each one.',
      features: [
        {
          title: 'Learn by spotting the script',
          body: 'Short interactive scenarios with immediate, judgement-free feedback.',
        },
        {
          title: 'Someone has your back',
          body: 'Real stories and peer check-ins make a second opinion feel normal.',
        },
        {
          title: 'Rewards for real life',
          body: 'Small incentives for safe offline behaviour keep learners coming back.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“Otter Wise gave me practical tools and community. I don’t feel cynical about dating anymore, I feel equipped.”',
      attribution: 'Beta tester, age 52',
      body: 'After one session, 94% of testers recognised the red flags in simulated scenarios. Confidence rose for 87%, and 71% returned weekly during beta.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'What I would carry into the next product',
      lessons: [
        {
          title: 'Empathy is the entry point',
          body: 'People don’t learn when they feel judged. Designing for dignity first made everything else possible.',
        },
        {
          title: 'Design the first five minutes',
          body: 'A warm, practical first lesson did more for retention than any reward.',
        },
        {
          title: 'Measure confidence, not knowledge',
          body: 'Asking whether testers would act changed which scenarios I chose.',
        },
      ],
    },
  },

  halden: {
    slug: 'halden',
    intro:
      'A finance workspace for independent studios that answers the question owners ask every morning: how much can I safely pay myself?',
    meta: [
      { label: 'Role', value: 'Product designer, research to UI' },
      { label: 'Timeline', value: '6 weeks' },
      { label: 'Team', value: 'Solo · 6 studio owners' },
      { label: 'Tools', value: 'Figma, Maze, Notion' },
    ],
    glance: [
      {
        label: 'Challenge',
        text: 'Independent studios can see their totals, not what is actually safe to pay themselves this month.',
      },
      {
        label: 'Approach',
        text: 'Interviewed six studio owners and built the dashboard around one decision, not a wall of data.',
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
        'Studio owners run payroll, tax and invoices from spreadsheets. They know what is in the bank — not how much is already promised to tax, contractors or next month’s rent.',
        'Halden leads with the answer, then shows its reasoning.',
      ],
      quote: {
        text: '“I do the maths in my head on a Friday and still don’t trust the number.”',
        source: 'Studio owner, interview 3',
      },
    },
    research: {
      kicker: 'Research',
      title: 'The question behind the numbers',
      intro: 'Six interviews, a spreadsheet audit and a short survey of 24 studio owners.',
      caption: 'Affinity map from 6 interviews and 24 surveys — the answer is split across three tools.',
      map: {
        center: ['What’s safe', 'to pay myself?'],
        meta: '6 owners · 24 surveyed',
        branches: [
          {
            label: 'Balance isn’t cashflow',
            leaves: ['Tax is already promised', 'Rent and contractors are due'],
          },
          {
            label: 'Answer lives in 3 tools',
            leaves: ['Invoices, bank, spreadsheet', 'Reconciled by hand every week'],
          },
          {
            label: 'Late invoices surprise',
            leaves: ['Aging is never visible', 'Follow-ups start after the due date'],
          },
          {
            label: 'Workarounds everywhere',
            leaves: ['Buffer kept “just in case”', 'The maths done in their head'],
          },
          {
            label: 'What they asked for',
            accent: true,
            leaves: ['One number, explained', 'A six-week look ahead'],
          },
        ],
      },
      insights: [
        {
          marker: '5/6',
          title: 'Bank balance is not cashflow',
          body: 'Owners knew their balance, not how long it would last.',
        },
        {
          marker: '3 tools',
          title: 'The answer lives in three places',
          body: 'Invoices, bank app and a spreadsheet reconciled by hand every week.',
        },
        {
          marker: 'After due',
          title: 'Late invoices surprise them',
          body: 'Aging was never visible, so follow-ups started once payment was overdue.',
        },
      ],
    },
    process: {
      kicker: 'Process',
      title: 'From spreadsheet audit to a four-module dashboard',
      intro: 'Short, focused phases with a usability test before any visual polish.',
      caption: 'Process map — six weeks from spreadsheet audit to a four-module dashboard.',
      steps: [
        {
          title: 'Research & audit',
          body: 'Interviewed six owners, audited their spreadsheets and mapped the weekly cashflow routine.',
          artifacts: ['Interview notes', 'Workflow map', 'Jobs-to-be-done'],
        },
        {
          title: 'Decision model',
          body: 'Built the product around “safe to spend”, modelling tax set-aside and committed costs underneath.',
          artifacts: ['IA', 'Calculation rules', 'Low-fi wireframes'],
        },
        {
          title: 'Prototype & test',
          body: 'Tested a mid-fidelity prototype in Maze with six owners, cutting 12 dashboard modules to four.',
          artifacts: ['Figma prototype', 'Test scripts', 'Findings'],
        },
        {
          title: 'Design system & handoff',
          body: 'Defined type, colour, spacing and states, then documented components and edge cases.',
          artifacts: ['Tokens', 'Component library', 'Developer notes'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'One number first, everything else on demand',
      intro: 'The dashboard answers the most important question in the first glance and keeps the supporting detail one level down.',
      figureCaption: 'The overview: safe to spend, a six-week forecast and invoice aging in one view.',
      diagramCaption: 'How the safe-to-spend figure is built: £18,400 in the bank, £5,600 safe to pay yourself.',
      features: [
        {
          title: 'Safe to spend, explained',
          body: 'One headline figure after tax set-aside and committed bills, with a plain-language breakdown.',
        },
        {
          title: 'A six-week forecast',
          body: 'Quiet weeks and tight months become visible before they arrive.',
        },
        {
          title: 'Invoices that follow up',
          body: 'Aging is colour-coded; a reminder sends from the invoice row in one click.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“It’s the first time a dashboard told me what to do, not just what happened.”',
      attribution: 'Studio owner, usability study',
      body: 'Owners found the answer in 22 seconds on average, down from 2 minutes 40 seconds in spreadsheets. Every participant completed an invoice follow-up unassisted.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'Notes from designing with numbers',
      lessons: [
        {
          title: 'Design the decision, not the dashboard',
          body: 'Every metric I added made it worse. Every question I answered made it better.',
        },
        {
          title: 'Prototype with real numbers',
          body: 'Fake figures made testers polite. Real invoices made them critical.',
        },
        {
          title: 'Simplicity is subtractive work',
          body: 'Cutting 12 modules to four took more judgement than designing them.',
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
        'For wheelchair users, people with strollers and low-vision riders, a journey fails the moment it meets a staircase or a broken lift. Mainstream apps optimise for time and bury accessibility in settings.',
        'Kerb makes step-free travel the default — and shows uncertainty honestly.',
      ],
      quote: {
        text: '“I don’t need the fastest train. I need to know the lift is working before I leave.”',
        source: 'Ride-along participant',
      },
    },
    research: {
      kicker: 'Research',
      title: 'What riders told me, and showed me',
      intro: 'Seven interviews, two ride-alongs and an accessibility audit of three stations.',
      caption: 'Affinity map from field research — confidence breaks in the last 100 metres.',
      map: {
        center: ['What breaks', 'a journey?'],
        meta: '7 riders · 2 ride-alongs · 3 stations',
        branches: [
          {
            label: 'One barrier is enough',
            leaves: ['Riders reject a route with stairs', 'Even when it’s 10 min faster'],
          },
          {
            label: 'Lift status is guesswork',
            leaves: ['Accessibility buried in settings', '“Open” vs “unknown” matters'],
          },
          {
            label: 'The last 100 metres',
            leaves: ['Finding the right entrance', 'Harder than planning the route'],
          },
          {
            label: 'Knowledge stays local',
            leaves: ['Lists of working lifts in memory', 'Shared through rider communities'],
          },
          {
            label: 'What riders asked for',
            accent: true,
            leaves: ['Step-free as the default', 'Honest status: open, closed, unknown'],
          },
        ],
      },
      insights: [
        {
          marker: '1 barrier',
          title: 'Fastest isn’t useful if it ends in stairs',
          body: 'Every rider rejected a route with one barrier, even when it was ten minutes quicker.',
        },
        {
          marker: '7/7',
          title: 'Knowledge lives in memory and community',
          body: 'Riders kept private lists of working lifts and entrances no official app showed.',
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
      caption: 'Process map — four phases with disabled riders involved from interview to handoff.',
      steps: [
        {
          title: 'Field research',
          body: 'Interviewed seven riders, joined two journeys and audited three stations.',
          artifacts: ['Field notes', 'Audit matrix', 'Journey map'],
        },
        {
          title: 'Route model & IA',
          body: 'Made step-free a first-class control, with honest lift states: open, closed or unknown.',
          artifacts: ['Route logic', 'IA', 'Content guidelines'],
        },
        {
          title: 'Inclusive testing',
          body: 'Two rounds with VoiceOver, keyboard and large text; rewrote status copy and tap targets.',
          artifacts: ['Prototype', 'Test script', 'Issue log'],
        },
        {
          title: 'Specs & annotations',
          body: 'Annotated accessibility behaviour, motion preferences and fallback states for handoff.',
          artifacts: ['Annotated specs', 'Accessibility checklist', 'States guide'],
        },
      ],
    },
    solution: {
      kicker: 'The solution',
      title: 'A route you can trust before you leave home',
      intro: 'Results are ranked by what is possible, not only what is fastest, and every status is written to be understood.',
      figureCaption: 'Route options prioritise step-free journeys; station pages surface live lift status and accessible entrances.',
      diagramCaption: 'Journey confidence by stage: where today’s apps lose riders, and where Kerb holds.',
      features: [
        {
          title: 'Step-free by default',
          body: 'Routes are ordered by accessibility first, with the time trade-off shown clearly.',
        },
        {
          title: 'Honest live status',
          body: 'Lifts and entrances are labelled open, closed or unknown — never a promise the app can’t keep.',
        },
        {
          title: 'Confident last 100 metres',
          body: 'Station pages show accessible entrances and distances, and work with VoiceOver and large text.',
        },
      ],
    },
    outcome: {
      kicker: 'Outcome',
      quote: '“I could actually tell whether the station would work before I left home.”',
      attribution: 'Wheelchair user, study participant',
      body: 'All five participants planned a step-free route unassisted. Confidence rose from 2.6 to 4.6 out of five, and the revised flow removed every critical screen-reader blocker.',
    },
    learnings: {
      kicker: 'What I learned',
      title: 'Notes from designing for confidence',
      lessons: [
        {
          title: 'Accessibility is information design',
          body: 'The barriers were unclear status and missing context. Writing clearly was the design work.',
        },
        {
          title: 'Field context changes the problem',
          body: 'Two ride-alongs reframed the project: trusting the last 100 metres mattered most.',
        },
        {
          title: 'Design the fallback, not just the happy path',
          body: 'A broken lift is normal, not an error. Handling “unknown” honestly became the core.',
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
