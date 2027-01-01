// Public summaries of the password-protected case studies, shown at
// /study/<route>. Each one links to the full study at /work/<slug>.
// These are public, so keep pre-release detail out: no release versions or
// dates, unreleased section names or screenshots.

const OOKLA_NOTE = 'I have omitted and obfuscated business sensitive information in this case study. All information in this case study is my own and does not necessarily reflect the views of Ookla.'

const summaries = {
  navigation: {
    slug: 'navigation',
    route: '/study/navigation',
    title: 'Splunk Unified Navigation',
    company: 'Splunk',
    description: 'Case study summary: Merissa Hermanson persuaded leadership to fund a full redesign instead of a lift and shift, then led Splunk\'s information architecture and navigation redesign for Cisco Cloud Control, backed by 8 research studies with 241 people.',
    lede: 'Splunk had to move into Cisco Cloud Control\'s shared shell, and executives wanted a quick lift and shift of the existing navigation. I built a working prototype that showed leaders what that would cost users, which won the time for a full redesign. Then I led the redesign of Splunk\'s information architecture and navigation, backed by 8 research studies with 241 people, and aligned more than 10 teams around it.',
    details: [
      { label: 'Role', value: 'Lead product designer, the only designer on the project, while managing a senior design team' },
      { label: 'Partners', value: 'Executive stakeholders, UX research, content design, product management, design system teams and other Splunk product teams' },
      { label: 'Timeline', value: '10 months, with research from April to September 2026' }
    ],
    stats: [
      { num: '8', label: 'research studies' },
      { num: '241', label: 'research participants' },
      { num: '110+', label: 'pages inventoried' },
      { num: '10+', label: 'teams aligned' }
    ],
    sections: [
      {
        heading: 'The challenge',
        bullets: [
          { lead: 'A platform inside a platform.', text: 'Splunk already has global pages plus apps, and customers usually have 100 or more installed. Nesting it inside Cloud Control meant at least three levels of navigation.' },
          { lead: 'Pressure to move fast.', text: 'Most Cisco products had one level of navigation and moved in quickly. Executives wanted Splunk to lift and shift its existing navigation the same way.' },
          { lead: 'A skeptical audience.', text: 'The previous navigation update drew negative customer feedback, so the next change had to add clear value.' }
        ]
      },
      {
        heading: 'Changing leadership\'s mind',
        bullets: [
          { lead: 'Showed, didn\'t argue.', text: 'I vibe coded a working lift-and-shift prototype so leaders could try it themselves.' },
          { lead: 'Made the cost visible.', text: 'Common tasks grew from 1 to 3 clicks to 3 to 5, and people lost track of which app they were in.' },
          { lead: 'Won the time to do it right.', text: 'Leadership funded a full redesign of the navigation and information architecture.' }
        ]
      },
      {
        heading: 'Research behind every key decision',
        paragraphs: [
          'Four rounds from April to September 2026, each testing what the last one changed, with current, past and new users, admins and non-admins.'
        ],
        grid: [
          { label: 'Round 1 · 48 people', title: 'Card sort', text: 'Does the structure match how people think?' },
          { label: 'Round 2 · 64 people', title: 'Sessions and tree test', text: 'Double or nested navigation? Can people find things?' },
          { label: 'Round 3 · 28 people', title: 'Usability and label tests', text: 'How should the navigation expand and collapse?' },
          { label: 'Round 4 · 101 people', title: 'Validation', text: 'Does it all work together, and is it better than before?' }
        ]
      },
      {
        heading: 'Key design decisions',
        bullets: [
          { lead: 'A new information architecture.', text: 'More than 110 pages, piled under three overloaded menus, regrouped by how people work.' },
          { lead: 'Double over nested navigation.', text: 'Research showed it keeps people oriented and takes fewer clicks.' },
          { lead: 'Room for different work styles.', text: 'Collapse to icons to stay oriented, or hide the navigation for focused work.' },
          { lead: 'Onboarding over renaming.', text: 'Where labels still confused people, onboarding explains them instead of forcing changes across many teams.' }
        ]
      },
      {
        heading: 'Leading across 10+ teams',
        bullets: [
          { lead: 'Brought teams in at the right time.', text: 'Once the direction was backed by research, but still open to change.' },
          { lead: 'Turned feedback into evidence.', text: 'Input went straight into the design or into the next round of research.' },
          { lead: 'Changed the shared component.', text: 'With the design system teams, I updated the shared navigation component, later adopted by every Cisco product in Cloud Control.' }
        ]
      },
      {
        heading: 'AI throughout the process',
        bullets: [
          { lead: 'Research analysis:', text: 'Codex and Dovetail.' },
          { lead: 'Prototypes:', text: 'vibe coded, for testing and for persuading leadership.' },
          { lead: 'Onboarding video:', text: 'produced with Claude and ElevenLabs from a live prototype, so updates meant re-recording, not re-editing.' }
        ]
      },
      {
        heading: 'Outcome',
        stats: [
          { num: '1–3', label: 'clicks for common tasks, not 3–5' },
          { num: '10+', label: 'teams aligned' }
        ],
        bullets: [
          { lead: 'A full redesign,', text: 'not a lift and shift.' },
          { lead: 'More modern and more intuitive', text: 'than the previous version, according to customers in validation.' },
          { lead: 'Adopted beyond Splunk:', text: 'every Cisco product in Cloud Control uses the shared component changes.' }
        ]
      },
      {
        heading: 'Designing while managing',
        paragraphs: [
          'I designed hands-on while managing four very senior designers, who mainly needed coaching, prioritization and the occasional escalation. The team comes first: when my own design work gets in the way of supporting them, I delegate it.'
        ]
      }
    ]
  },

  'ai-framework': {
    slug: 'ai-framework',
    route: '/study/aiFramework',
    title: 'Splunk AI Assistant Framework',
    company: 'Splunk',
    description: 'Case study summary: as lead designer and owner of the AI Design Kit, Merissa Hermanson created a shared framework of principles, components and trust patterns that every Splunk product building an AI chat assistant adopted, without a mandate.',
    lede: 'Five Splunk product teams were building AI chat assistants at the same time, each on their own, and none of them had to share anything. I led the design of a shared framework: principles, components, patterns and prototypes that let every assistant look, behave and earn trust the same way. Teams adopted it because it saved them work, not because anyone required it.',
    details: [
      { label: 'Role', value: 'Lead designer and owner of the AI Design Kit, as a Principal Product Designer' },
      { label: 'Partners', value: 'Product designers from five product areas, UX research, product management, engineering and brand' },
      { label: 'Timeline', value: 'October 2023 to mid-2024, with the MVP shipped in time for .conf 2024' }
    ],
    stats: [
      { num: '5+', label: 'AI assistants' },
      { num: '5', label: 'product areas' },
      { num: '20+', label: 'patterns documented' },
      { num: '5', label: 'product designers aligned' }
    ],
    sections: [
      {
        heading: 'The challenge',
        bullets: [
          { lead: 'Five assistants at once.', text: 'Search & Reporting, Observability, Security, Dashboards and an internal assistant were all adding generative AI chat in parallel.' },
          { lead: 'The same problems, solved separately.', text: 'Each team was designing its own input, loading, errors and feedback, and one had decided to build alone for speed.' },
          { lead: 'No mandate.', text: 'A central AI platform team existed, but product teams didn\'t have to use its work. A shared design had to win by being more useful.' }
        ]
      },
      {
        heading: 'Leading without authority',
        bullets: [
          { lead: 'Weekly designer syncs.', text: 'Designers from each product shared their work and settled shared questions together.' },
          { lead: 'A living decision log.', text: 'Every decision, its reasoning and its MVP status was written down, so teams didn\'t relitigate it.' },
          { lead: 'Did the shared work.', text: 'When a question came up, I took it on, so teams got answers they could use right away.' },
          { lead: 'Open to contributions.', text: 'Any team could propose a pattern for everyone.' }
        ]
      },
      {
        heading: 'Designing for trust',
        paragraphs: [
          'Guided by Splunk\'s Trustworthy AI principles: accountability, transparency, privacy, fairness and resilience.'
        ],
        bullets: [
          { lead: 'Review before running.', text: 'AI-written searches are shown before they run, because searches can be expensive and slow, and experienced users want to check them.' },
          { lead: 'A record of what the AI wrote.', text: 'Generated code isn\'t edited in place, so incident reports stay accurate.' },
          { lead: 'Show what the AI is doing.', text: 'Loading messages say what is happening, like "Analyzing incident".' },
          { lead: 'Fail honestly.', text: 'Guardrails for prompt injection and gibberish, no half answers, a reminder to review results, and feedback on every response.' }
        ]
      },
      {
        heading: 'The framework',
        grid: [
          { label: 'Entry point', title: 'One side panel', text: 'Every assistant opens from the same place and pushes the page over instead of covering it.' },
          { label: 'Components', title: 'Shared building blocks', text: 'Input, responses, code block, chat history, pinning, feedback and empty states.' },
          { label: 'Attribution', title: 'Powered by Splunk AI', text: 'A consistent way to mark AI features beyond chat.' },
          { label: 'Vision', title: 'One global assistant', text: 'A concept for an assistant that follows users across Splunk, still the direction today.' }
        ]
      },
      {
        heading: 'Outcome',
        bullets: [
          { lead: 'Adopted across Splunk:', text: 'every product building an AI chat assistant used the framework, to varying degrees.' },
          { lead: 'Solved once:', text: 'shared problems were designed once instead of once per team.' },
          { lead: 'Built to last:', text: 'the kit outlived my time on the team and grew into a second version.' }
        ]
      }
    ]
  },

  'speedtest-intelligence': {
    slug: 'speedtest-intelligence',
    route: '/study/speedtestIntelligence',
    title: 'Speedtest Intelligence',
    company: 'Ookla',
    description: 'Case study summary: as sole product designer, Merissa Hermanson led a research-driven redesign of Ookla\'s Speedtest Intelligence analytics platform that retained an at-risk major client and grew daily active users 156%.',
    lede: 'Speedtest Intelligence gives network operators insight into global fixed broadband and mobile performance, based on millions of consumer-initiated tests a day. A major client was threatening to leave for a competitor, and customers said the product was hard to use and slow to get insights from. I led a redesign that made comparison the center of the product, shipped on a tight deadline, retained the client and grew usage.',
    note: OOKLA_NOTE,
    details: [
      { label: 'Role', value: 'Sole product designer, leading the redesign from October 2018' },
      { label: 'Partners', value: 'Product management and software engineering' },
      { label: 'Platform', value: 'Enterprise analytics web application' }
    ],
    stats: [
      { num: '+156%', label: 'daily active users' },
      { num: '+213%', label: 'new users' },
      { num: '+32%', label: 'user sessions' }
    ],
    image: '/static/images/case-studies-sti.png',
    imageAlt: 'Redesigned Speedtest Intelligence dashboards',
    sections: [
      {
        heading: 'The challenge',
        bullets: [
          { lead: 'A major client at risk.', text: 'An especially large client was threatening to move to the competition.' },
          { lead: 'Hard to use.', text: 'Customers said the product was hard to get started with and slow to get insights from.' },
          { lead: 'Business goals:', text: 'ship quickly to keep the client, grow engagement and sales, and cut engineering cost with a more flexible back end.' }
        ]
      },
      {
        heading: 'What the research showed',
        paragraphs: [
          'User interviews, Google Analytics and recorded sessions in Freshmarketer.'
        ],
        bullets: [
          { lead: 'Comparison was the real value.', text: 'It was the most visited part of the product, yet it had been built as a secondary feature.' },
          { lead: 'Comparing was painful.', text: 'Items were added one at a time in a modal that hid the results, and features like the map were missing.' },
          { lead: 'Customers worked elsewhere.', text: 'They exported the data and built their own views in Tableau and Power BI.' }
        ]
      },
      {
        heading: 'Working backwards to a shippable plan',
        paragraphs: [
          'Fully customizable dashboards were the long-term goal, but couldn\'t ship in time. I cut the large efforts and kept a real step toward that goal:'
        ],
        bullets: [
          { lead: 'Make comparison the core', text: 'of the product, not a side feature.' },
          { lead: 'Fix the layout', text: 'so people didn\'t scroll back and forth to read charts.' },
          { lead: 'Clean up the architecture', text: 'so later changes would ship faster.' }
        ]
      },
      {
        heading: 'Designing comparison around how people think',
        bullets: [
          { lead: 'Four consistent dashboards', text: 'replaced a complicated, branching flow, with provider comparison as the default.' },
          { lead: 'Testing ruled out a toggle', text: 'between providers, devices and locations: people couldn\'t find it and found it rigid.' },
          { lead: 'Matched their mental model.', text: 'People expected to multi-select devices and locations like providers. Multidimensional compare tested faster, more intuitive and less error-prone than every earlier version.' }
        ]
      },
      {
        heading: 'Results',
        stats: [
          { num: '+156%', label: 'daily active users' },
          { num: '+213%', label: 'new users' },
          { num: '+32%', label: 'user sessions' }
        ],
        bullets: [
          { lead: 'Met the deadline', text: 'and kept the clients who had threatened to leave.' },
          { lead: 'In a customer\'s words:', text: '"I used to have 20 different saved reports, after the redesign I deleted all of them. The new dashboard does it all."' }
        ]
      }
    ]
  },

  'dd-enterprise': {
    slug: 'dd-enterprise',
    route: '/study/ddEnterprise',
    title: 'Downdetector Enterprise',
    company: 'Ookla',
    description: 'Case study summary: Merissa Hermanson led research, product strategy input and UI design to reshape Downdetector Enterprise, an outage monitoring dashboard, around how operations teams troubleshoot.',
    lede: 'Downdetector Enterprise helps companies track outages of their own services and of similar companies in their market. After Ookla acquired Downdetector, the goal was to grow the Enterprise product: more active users, more dashboard use and more value. I led the research, helped shape the product strategy and designed the new experience around how operations teams actually troubleshoot.',
    note: OOKLA_NOTE,
    details: [
      { label: 'Role', value: 'Lead product designer from October 2019: user research, product strategy and UI design' },
      { label: 'Research', value: '7 user interviews across 6 companies in different industries' },
      { label: 'Platform', value: 'Enterprise monitoring dashboard and API' }
    ],
    stats: [
      { num: '7', label: 'user interviews' },
      { num: '6', label: 'companies' },
      { num: '4', label: 'focus areas' }
    ],
    image: '/static/images/case-studies-dde.png',
    imageAlt: 'Redesigned Downdetector Enterprise dashboard in dark mode',
    sections: [
      {
        heading: 'What users needed',
        paragraphs: [
          'Customers used the product to spot problems faster than their own monitoring, see the customer impact, and find clues to the cause. But:'
        ],
        bullets: [
          { lead: 'Patterns were hard to see.', text: 'People compared companies on the free consumer site because the Enterprise product made it slow.' },
          { lead: 'Comments couldn\'t be searched,', text: 'even though they were a key source of insight.' },
          { lead: 'Alerts were rigid,', text: 'so many customers used the API and built their own views instead.' },
          { lead: 'Onboarding was confusing.', text: 'New users landed on a blank screen, and adding services, alerts and users was hidden under Settings.' }
        ]
      },
      {
        heading: 'A clearer structure',
        bullets: [
          { lead: 'API section:', text: 'manage everything in one place.' },
          { lead: 'People instead of Teams:', text: 'covers users and roles, not just teams.' },
          { lead: 'Alerts instead of Events:', text: 'alerts mattered most, and the old terms confused people.' }
        ]
      },
      {
        heading: 'Four focus areas',
        grid: [
          { label: 'Look and feel', title: 'Dark mode', text: 'For dashboards on office monitors around the clock. Almost everyone preferred it in an A/B test.' },
          { label: 'Patterns', title: 'Faster recognition', text: 'Graphs color-coded by threshold, and industry groupings to tab through.' },
          { label: 'Insights', title: 'Searchable comments', text: 'A keyword tree map that filters comments and tweets, and bar charts instead of pie charts.' },
          { label: 'Alerts', title: 'Flexible alerts', text: 'Multiple alerts per company, thresholds set on the graph, sent to people or teams.' }
        ]
      },
      {
        heading: 'Outcome',
        bullets: [
          { lead: 'Easier to read and navigate:', text: 'in testing, people added, edited and viewed services without help.' },
          { lead: 'Handed off for launch.', text: 'I left Ookla before launch, so the full case study shows the designs I handed off to the team to build and ship.' }
        ]
      }
    ]
  }
}

export default summaries
