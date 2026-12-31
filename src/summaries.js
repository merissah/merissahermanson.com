// Public summaries of the password-protected case studies, shown at
// /study/<route>. Each one links to the full study at /work/<slug>.
//
// Summaries that must stay out of the public git repo (pre-release work) go in
// src/work/private/summaries.js (git-ignored), in the same shape, keyed by slug.
// They are still published on the live site.
const privateSummaries = Object.values(import.meta.glob('./work/private/summaries.js', { eager: true, import: 'default' }))[0] || {}

const OOKLA_NOTE = 'I have omitted and obfuscated business sensitive information in this case study. All information in this case study is my own and does not necessarily reflect the views of Ookla.'

const summaries = {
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
  },

  ...privateSummaries
}

export default summaries
