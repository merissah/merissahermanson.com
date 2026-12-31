// Every project page in the order the home page lists them: case studies, then design.
// The previous / next project buttons walk this list; at either end they go home.
// Paths under /work/ are the password-protected case studies (a separate app).
// On the public site, a study with a summary links to its public summary instead.
// company and blurb are the caption under each home page tile.
export default [
  { id: 'navigation', title: 'Splunk Unified Navigation', path: '/work/navigation', summary: '/study/navigation',
    company: 'Splunk', blurb: 'Sole designer while managing the team. Aligned 10+ teams using 8 research studies with 241 participants.' },
  { id: 'ai-framework', title: 'Splunk AI Assistant Framework', path: '/work/ai-framework', summary: '/study/aiFramework',
    company: 'Splunk', blurb: 'Principal designer. A shared framework every Splunk AI assistant team adopted, without a mandate.' },
  { id: 'speedtest-intelligence', title: 'Speedtest Intelligence', path: '/work/speedtest-intelligence', summary: '/study/speedtestIntelligence',
    company: 'Ookla', blurb: 'Sole product designer. A redesign that kept an at-risk major client and grew daily active users 156%.' },
  { id: 'downdetector', title: 'Downdetector', path: '/study/downDetector',
    company: 'Ookla', blurb: 'Refreshed the visual identity and usability. Nominated for a 2020 Webby Award.' },
  { id: 'dd-enterprise', title: 'Downdetector Enterprise', path: '/work/dd-enterprise', summary: '/study/ddEnterprise',
    company: 'Ookla', blurb: 'Led research and design to reshape an outage dashboard around how operations teams troubleshoot.' },
  { id: 'ts', title: 'TowerSource', path: '/design/ts',
    company: 'Mosaik', blurb: 'Led the full redesign of the application and contributed front-end development.' },
  { id: 'sensorly', title: 'Sensorly Website', path: '/design/sensorly',
    company: 'Ookla', blurb: 'Unified the brand and made the coverage map faster and easier to use.' },
  { id: 'sensorly-apps', title: 'Sensorly Apps', path: '/design/sensorly-apps',
    company: 'Ookla', blurb: 'Redesigned the mobile apps from user testing, iOS first, then Android.' },
  { id: 'me', title: 'Map Elements', path: '/design/me',
    company: 'Mosaik', blurb: 'Simplified and reorganized a feature-rich network analysis app.' }
]
