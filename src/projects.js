// Every project page in the order the home page lists them: case studies, then design.
// The previous / next project buttons walk this list; at either end they go home.
// Paths under /work/ are the password-protected case studies (a separate app).
// On the public site, a study with a summary links to its public summary instead.
export default [
  { id: 'navigation', title: 'Splunk Unified Navigation', path: '/work/navigation', summary: '/study/navigation' },
  { id: 'ai-framework', title: 'Splunk AI Assistant Framework', path: '/work/ai-framework', summary: '/study/aiFramework' },
  { id: 'speedtest-intelligence', title: 'Speedtest Intelligence', path: '/work/speedtest-intelligence', summary: '/study/speedtestIntelligence' },
  { id: 'downdetector', title: 'Downdetector', path: '/study/downDetector' },
  { id: 'dd-enterprise', title: 'Downdetector Enterprise', path: '/work/dd-enterprise', summary: '/study/ddEnterprise' },
  { id: 'ts', title: 'TowerSource', path: '/design/ts' },
  { id: 'sensorly', title: 'Sensorly Website', path: '/design/sensorly' },
  { id: 'sensorly-apps', title: 'Sensorly Apps', path: '/design/sensorly-apps' },
  { id: 'me', title: 'Map Elements', path: '/design/me' }
]
