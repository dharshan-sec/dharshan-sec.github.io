const logos: Record<string, string> = {
  'Microsoft Sentinel': 'microsoft', 'Microsoft Defender XDR': 'microsoft',
  'Microsoft Azure': 'microsoftazure', 'Microsoft Entra ID': 'microsoftentra',
  'Office 365': 'microsoftoffice', Splunk: 'splunk', 'Splunk SOAR (Phantom)': 'splunk',
  'Elastic / ELK': 'elastic', CrowdStrike: 'crowdstrike', Sophos: 'sophos',
  AWS: 'amazonaws', 'Google Cloud Platform': 'googlecloud', Fortinet: 'fortinet',
  'Palo Alto': 'paloaltonetworks', 'Cisco Security': 'cisco', 'Cisco Umbrella': 'cisco',
  'Cisco Meraki': 'cisco', VirusTotal: 'virustotal', 'Cyber Kill Chain': 'mitre',
  'MITRE ATT&CK': 'mitre',
}
function ToolLogo({ name, fallback }: { name: string; fallback: string }) {
  const slug = logos[name]
  return <span className="tool-logo" aria-hidden="true">{slug && <img src={`https://cdn.simpleicons.org/${slug}`} alt="" loading="lazy" onLoad={event => { const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.style.opacity = '0' }} onError={event => { event.currentTarget.style.display = 'none' }} />}<span>{fallback}</span></span>
}
export default ToolLogo
