export interface ProfileConfig {
  name: string;
  handle: string;
  roleLine: string;
  summary: string;
  statusLabel: string;
  typingRoles: string[];
  email: string;
  resumePath: string;
  resumeFilename: string;
  linkedinUrl: string;
  githubUrl: string;
  tryHackMeUrl: string;
  hackTheBoxUrl: string;
  defaultAvatarUrl: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  accent: 'emerald' | 'cyan';
  items: {
    name: string;
    detail: string;
  }[];
}

export type LabCategory = 'All' | 'SIEM / Splunk' | 'Python / Automation' | 'Network / IDS';

export interface LabProject {
  id: string;
  ticketId: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  status: string;
  category: Exclude<LabCategory, 'All'>;
  title: string;
  tools: string[];
  mitreTechniques: string[];
  problem: string;
  solution: string;
  outcome: string;
  artifactLabel: string;
  artifactLanguage: string;
  artifactCode: string;
  timeline: string[];
  remediation: string[];
  githubUrl: string;
  writeupUrl: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  focus: string;
  status: string;
  accent: 'emerald' | 'cyan';
  verifyUrl: string;
}

/**
 * PLACEHOLDER CONFIGURATION
 * -----------------------------------------------------------------------------
 * Swap in your real resume file at `/public/resume.pdf` (so `./resume.pdf`
 * resolves cleanly), plus your actual GitHub project repo URLs, write-up links,
 * and TryHackMe / HackTheBox profile URLs below.
 */
export const PROFILE: ProfileConfig = {
  name: 'Faisal Hassan Dar',
  handle: 'faisal@soc',
  roleLine: 'Faisal Hassan Dar — SOC L1 Analyst | Blue Team Defender | Alert Triage',
  summary:
    'Tier-1 defensive security analyst focused on real-time SIEM alert monitoring, initial triage and false-positive filtering, phishing investigation, IOC enrichment, and writing clear escalation tickets.',
  statusLabel: 'STATUS: AVAILABLE FOR SOC L1 ROLES',
  typingRoles: [
    'SIEM Monitoring',
    'Alert Triage',
    'Log Analysis',
    'Phishing Investigation',
  ],
  email: 'flust786@gmail.com',
  // TODO: Replace /public/resume.pdf with your final SOC L1 Analyst resume PDF
  resumePath: './resume.pdf',
  resumeFilename: 'Faisal_Hassan_SOC_Resume.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/faisal-hassan-501910176',
  githubUrl: 'https://github.com/faixu',
  // TODO: Replace with your real TryHackMe public profile URL
  tryHackMeUrl: 'https://tryhackme.com/p/YOUR_TRYHACKME_USERNAME',
  // TODO: Replace with your real HackTheBox public profile URL
  hackTheBoxUrl: 'https://app.hackthebox.com/profile/YOUR_HTB_ID',
  // TODO: To display a permanent photo for all visitors, save your image in /public/profile.jpg and set './profile.jpg'
  defaultAvatarUrl: null,
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Primary Focus',
    value: 'SOC L1 Alert Triage',
  },
  {
    label: 'Core Stack',
    value: 'Splunk · Sentinel · ELK · Suricata',
  },
  {
    label: 'Methodology',
    value: 'MITRE ATT&CK · Kill Chain',
  },
  {
    label: 'Automation',
    value: 'Python · Bash · KQL · SPL',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'siem',
    title: 'SIEM & Log Management',
    shortLabel: 'SIEM',
    description:
      'Alert tuning, correlation searches, dashboard engineering, and structured telemetry ingestion across hybrid environments.',
    accent: 'emerald',
    items: [
      { name: 'Splunk', detail: 'SPL queries, alert rules, dashboards' },
      { name: 'Microsoft Sentinel', detail: 'KQL hunting, analytics rules, workbooks' },
      { name: 'QRadar', detail: 'Offense triage, log source validation' },
      { name: 'ELK Stack (Kibana/Logstash)', detail: 'Index pipelines, Beats ingestion, Lucene' },
    ],
  },
  {
    id: 'edr-network',
    title: 'EDR & Network Defense',
    shortLabel: 'EDR / NDR',
    description:
      'Packet-level traffic inspection, endpoint behavioral monitoring, and intrusion detection signature authoring.',
    accent: 'cyan',
    items: [
      { name: 'CrowdStrike Falcon', detail: 'Process trees, host containment, IOCs' },
      { name: 'Wireshark', detail: 'PCAP dissection, DNS/HTTP/TLS analysis' },
      { name: 'Zeek', detail: 'Protocol metadata logs, conn/dns/ssl' },
      { name: 'Suricata', detail: 'Custom IDS rules, EVE JSON alerting' },
      { name: 'Snort', detail: 'Signature inspection, threshold tuning' },
      { name: 'Sysmon', detail: 'Event IDs 1/3/7/10/11/22 telemetry' },
    ],
  },
  {
    id: 'ir-ti',
    title: 'Incident Response & Threat Intel',
    shortLabel: 'IR / Intel',
    description:
      'End-to-end triage playbooks, adversary technique mapping, IOC enrichment, and structured root-cause documentation.',
    accent: 'emerald',
    items: [
      { name: 'MITRE ATT&CK Framework', detail: 'TTP mapping and detection coverage' },
      { name: 'Cyber Kill Chain', detail: 'Stage-based containment and scoping' },
      { name: 'VirusTotal', detail: 'Hash, URL, and payload reputation triage' },
      { name: 'AbuseIPDB', detail: 'IP abuse scoring and ASN verification' },
      { name: 'Shodan', detail: 'External attack surface discovery' },
      { name: 'MISP', detail: 'IOC feeds, event correlation, sharing' },
    ],
  },
  {
    id: 'os-scripting',
    title: 'Operating Systems & Scripting',
    shortLabel: 'OS / Code',
    description:
      'Investigating native host artifacts and automating repetitive enrichment, parsing, and query tasks.',
    accent: 'cyan',
    items: [
      { name: 'Linux (Bash)', detail: 'auth.log triage, journalctl, CLI pipelines' },
      { name: 'Windows Event Logs (PowerShell)', detail: 'Security 4624/4625/4688/4768 parsing' },
      { name: 'Python (for automation)', detail: 'API enrichment, email parsers, JSON reports' },
      { name: 'SQL / KQL / SPL', detail: 'Cross-source threat hunting and joins' },
    ],
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'ad-attack-lab',
    ticketId: 'INC-001',
    severity: 'CRITICAL',
    status: 'CONTAINED · LAB RESOLVED',
    category: 'SIEM / Splunk',
    title: 'Active Directory Attack Detection Lab',
    tools: ['Sysmon', 'Splunk', 'Windows Server', 'PowerShell', 'MITRE ATT&CK'],
    mitreTechniques: ['T1558.003 Kerberoasting', 'T1110.003 Password Spraying', 'T1059.001 PowerShell'],
    problem:
      'Simulated an enterprise domain environment where attackers attempted password spraying, Kerberoasting, and encoded PowerShell execution that blended into noisy default Windows logs.',
    solution:
      'Deployed Sysmon with a tailored SwiftOnSecurity-style config forwarding to Splunk Universal Forwarder. Authored high-signal SPL correlation alerts tracking Event IDs 4625, 4769 (RC4/0x17), and Sysmon Event ID 1 parent-child anomalies.',
    outcome:
      'Isolated simulated lateral movement within minutes and built a Splunk triage dashboard surfacing compromised SPNs, source IPs, and encoded command lines.',
    artifactLabel: 'Splunk SPL Detection Rule — Kerberoasting (Event ID 4769)',
    artifactLanguage: 'spl',
    artifactCode: `index=wineventlog EventCode=4769
  Ticket_Encryption_Type="0x17"
  Service_Name!="*$" Service_Name!="krbtgt"
  NOT Account_Name="*$"
| stats count values(Service_Name) as target_spns
        dc(Service_Name) as unique_spns
        by Client_Address, Account_Name
| where unique_spns >= 2 OR count >= 5
| sort - count`,
    timeline: [
      '01:12 UTC — Spike in Event ID 4625 failed logons (Type 3) from workstation subnet against 18 domain accounts.',
      '01:19 UTC — Single authenticated user requested TGS tickets with RC4 encryption (0x17) for SQL and HTTP service accounts.',
      '01:24 UTC — Sysmon Event ID 1 flagged powershell.exe spawned with -enc parameter performing domain enumeration.',
      '01:28 UTC — Correlated alert fired in Splunk; isolated host artifact, reset affected credentials, documented IOCs.',
    ],
    remediation: [
      'Enforce AES-only Kerberos ticket encryption and disable legacy RC4-HMAC where compatible.',
      'Migrate service accounts to Group Managed Service Accounts (gMSA) with 25+ character rotating passwords.',
      'Enable PowerShell Script Block Logging (Event ID 4104) and Constrained Language Mode for standard users.',
    ],
    // TODO: Replace with your actual GitHub repo URL and write-up URL
    githubUrl: 'https://github.com/faixu/ad-attack-detection-splunk',
    writeupUrl: 'https://github.com/faixu/ad-attack-detection-splunk#readme',
  },
  {
    id: 'phishing-pipeline',
    ticketId: 'INC-002',
    severity: 'HIGH',
    status: 'AUTOMATED · READY',
    category: 'Python / Automation',
    title: 'Automated Phishing Email Analysis Pipeline',
    tools: ['Python', 'VirusTotal API', 'AbuseIPDB', 'MIME Parsing', 'JSON'],
    mitreTechniques: ['T1566.001 Spearphishing Attachment', 'T1566.002 Spearphishing Link'],
    problem:
      'Manual triage of suspicious .eml submissions required repeatedly checking headers, extracting obfuscated URLs, hashing attachments, and querying multiple threat intel portals—slowing SOC SLA response.',
    solution:
      'Built a Python CLI triage tool that parses raw .eml files, validates SPF/DKIM/DMARC authentication results, defangs URLs, computes SHA-256 hashes, and queries VirusTotal and AbuseIPDB APIs to generate a ranked JSON/Markdown verdict report.',
    outcome:
      'Standardized Tier-1 phishing triage into a single repeatable command, preventing analysts from accidentally opening live links while keeping all IOCs structured for ticket notes.',
    artifactLabel: 'Python Snippet — Attachment Hash & Defang Helper',
    artifactLanguage: 'python',
    artifactCode: `import hashlib
import re
from email import policy
from email.parser import BytesParser

def defang_url(url: str) -> str:
    return url.replace("http", "hxxp").replace(".", "[.]")

def triage_eml(raw_bytes: bytes) -> dict:
    msg = BytesParser(policy=policy.default).parsebytes(raw_bytes)
    body = msg.get_body(preferencelist=("plain", "html"))
    text = body.get_content() if body else ""
    urls = sorted(set(re.findall(r"https?://[^\\s\"'<>]+", text)))
    attachments = [
        {
            "filename": part.get_filename(),
            "sha256": hashlib.sha256(part.get_payload(decode=True) or b"").hexdigest(),
        }
        for part in msg.iter_attachments()
    ]
    return {
        "from": msg.get("From"),
        "auth_results": msg.get("Authentication-Results", "missing"),
        "defanged_urls": [defang_url(u) for u in urls],
        "attachments": attachments,
    }`,
    timeline: [
      'Stage 1 — Ingest raw .eml sample and extract Return-Path, Reply-To, and Received hop chain.',
      'Stage 2 — Compare Authentication-Results header (SPF, DKIM, DMARC) to detect spoofing or domain lookalikes.',
      'Stage 3 — Hash attachments (SHA-256) and extract/defang URLs for safe offline review.',
      'Stage 4 — Query VirusTotal v3 and AbuseIPDB endpoints; emit verdict summary ready for case management.',
    ],
    remediation: [
      'Block confirmed malicious sender domains, IPs, and SHA-256 hashes across the Secure Email Gateway.',
      'Purge matching message IDs from user mailboxes and reset credentials if any recipient clicked through.',
      'Verify DMARC policy enforcement (p=reject) to reduce future display-name and domain spoofing.',
    ],
    // TODO: Replace with your actual GitHub repo URL and write-up URL
    githubUrl: 'https://github.com/faixu/phishing-analysis-pipeline',
    writeupUrl: 'https://github.com/faixu/phishing-analysis-pipeline#readme',
  },
  {
    id: 'suricata-elk',
    ticketId: 'INC-003',
    severity: 'HIGH',
    status: 'MONITORING · ACTIVE',
    category: 'Network / IDS',
    title: 'Brute-Force & Port Scan Alerting with Suricata & ELK Stack',
    tools: ['Suricata', 'ELK Stack', 'Filebeat', 'Kibana', 'Nmap'],
    mitreTechniques: ['T1046 Network Service Discovery', 'T1110 Brute Force'],
    problem:
      'Perimeter SSH services and lab subnets lacked automated visibility into reconnaissance sweeps and credential-stuffing bursts before authentication failures accumulated.',
    solution:
      'Configured Suricata in IDS mode logging EVE JSON events into Elasticsearch via Filebeat. Wrote threshold-tuned custom rules for SYN port scans and repeated SSH connection bursts, visualized in Kibana with GeoIP source breakdown.',
    outcome:
      'Eliminated noisy single-packet false positives using detection_filter thresholds while surfacing coordinated Nmap sweeps and Hydra SSH brute-force attempts immediately in Kibana.',
    artifactLabel: 'Custom Suricata Rules — SYN Scan & SSH Burst Detection',
    artifactLanguage: 'suricata',
    artifactCode: `# Detect potential Nmap SYN scan sweep against lab subnet
alert tcp $EXTERNAL_NET any -> $HOME_NET any (
  msg:"LAB RECON Possible TCP SYN Port Scan";
  flags:S,12;
  threshold:type both, track by_src, count 20, seconds 10;
  classtype:attempted-recon;
  sid:9000011; rev:1;
)

# Detect repeated inbound SSH connection attempts (Brute-Force indicator)
alert tcp $EXTERNAL_NET any -> $HOME_NET 22 (
  msg:"LAB AUTH Potential SSH Brute Force Burst";
  flow:to_server; flags:S;
  detection_filter:track by_src, count 8, seconds 30;
  classtype:attempted-admin;
  sid:9000012; rev:1;
)`,
    timeline: [
      'Ingest — Filebeat ships /var/log/suricata/eve.json parsed into structured ECS fields.',
      'Trigger 1 — Custom SID 9000011 fires after 20 SYN probes from a single external IP within 10 seconds.',
      'Trigger 2 — Custom SID 9000012 escalates when the same source initiates 8+ SSH handshakes inside 30 seconds.',
      'Correlation — Cross-checked alert timestamps with Linux /var/log/auth.log to confirm zero successful logins.',
    ],
    remediation: [
      'Restrict SSH ingress to trusted bastion/VPN CIDRs and enforce key-based authentication only.',
      'Deploy fail2ban or dynamic firewall blocks tied to repeat offending source ASNs.',
      'Review Suricata rule thresholds weekly to balance high recall with low analyst alert fatigue.',
    ],
    // TODO: Replace with your actual GitHub repo URL and write-up URL
    githubUrl: 'https://github.com/faixu/suricata-elk-alerting',
    writeupUrl: 'https://github.com/faixu/suricata-elk-alerting#readme',
  },
  {
    id: 'pcap-malware-lab',
    ticketId: 'INC-004',
    severity: 'MEDIUM',
    status: 'REPORTED · ARCHIVED',
    category: 'Network / IDS',
    title: 'Packet Capture Investigation & Malware Traffic Analysis',
    tools: ['Wireshark', 'Zeek', 'NetworkMiner', 'CyberChef', 'VirusTotal'],
    mitreTechniques: ['T1071.001 Web Protocols (C2)', 'T1105 Ingress Tool Transfer'],
    problem:
      'Given an infected endpoint PCAP from a malware-traffic exercise, needed to pinpoint initial infection vector, extract dropped payload artifacts, and document C2 beaconing indicators without executing the binary.',
    solution:
      'Filtered HTTP, DNS, and TLS ClientHello SNI traffic in Wireshark using custom display filters, reconstructed TCP streams to identify suspicious GET requests, exported HTTP objects safely, and cross-referenced hashes and JA3 fingerprints against threat intel.',
    outcome:
      'Produced a complete incident report containing timeline reconstruction, extracted file SHA-256 hashes, C2 domains/IPs, and reusable Wireshark display filters for future investigations.',
    artifactLabel: 'Wireshark Display Filters — C2 & Payload Triage',
    artifactLanguage: 'wireshark',
    artifactCode: `# Isolate HTTP requests fetching executable or archive payloads
http.request.method == "GET" && (http.request.uri contains ".exe" || http.request.uri contains ".zip" || http.request.uri contains ".ps1")

# Inspect TLS SNI hostnames and filter out common baseline traffic
tls.handshake.type == 1 && tls.handshake.extensions_server_name && !(tls.handshake.extensions_server_name contains "microsoft.com")

# Spot unusual DNS query volume or high-entropy subdomain lookups
dns.flags.response == 0 && frame.len > 90`,
    timeline: [
      '00:00s — DHCP/NBNS/Kerberos check mapped infected workstation IP, MAC address, and logged-in domain user.',
      '00:18s — DNS query resolved suspicious newly registered domain, followed by HTTP GET returning encoded binary.',
      '00:44s — Recurring HTTPS POST beacons observed at regular intervals to external C2 IP with anomalous TLS SNI.',
      '01:05s — Exported HTTP object in isolated VM, computed SHA-256, verified family signature on VirusTotal.',
    ],
    remediation: [
      'Sinkhole/block identified C2 domains and IPs at perimeter DNS resolver and proxy firewall.',
      'Re-image compromised host after collecting volatile memory and disk triage package.',
      'Add network IOCs and JA3 signatures into SIEM watchlists to sweep historical 30-day proxy/Zeek logs.',
    ],
    // TODO: Replace with your actual GitHub repo URL and write-up URL
    githubUrl: 'https://github.com/faixu/pcap-malware-analysis',
    writeupUrl: 'https://github.com/faixu/pcap-malware-analysis#readme',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'sec-plus',
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    focus: 'Core security architecture, threats, cryptography, and incident response fundamentals.',
    status: 'CERTIFIED / VERIFY',
    accent: 'emerald',
    // TODO: Replace with your Credly / verification URL
    verifyUrl: 'https://www.linkedin.com/in/faisal-hassan-501910176',
  },
  {
    id: 'btl1',
    name: 'BTL1',
    issuer: 'Security Blue Team',
    focus: 'Hands-on blue team defense: phishing analysis, SIEM, digital forensics, and threat intel.',
    status: 'PRACTICAL LAB TRACK',
    accent: 'cyan',
    // TODO: Replace with your certificate verification URL
    verifyUrl: 'https://www.linkedin.com/in/faisal-hassan-501910176',
  },
  {
    id: 'splunk-core',
    name: 'Splunk Core Certified User',
    issuer: 'Splunk',
    focus: 'SPL searching, field extraction, reporting, lookups, and alert dashboard creation.',
    status: 'SIEM CREDENTIAL',
    accent: 'emerald',
    // TODO: Replace with your Credly / verification URL
    verifyUrl: 'https://www.linkedin.com/in/faisal-hassan-501910176',
  },
  {
    id: 'thm-soc1',
    name: 'TryHackMe SOC Level 1',
    issuer: 'TryHackMe',
    focus: 'Defensive security path covering log analysis, endpoint monitoring, IDS, and triage.',
    status: 'LEARNING PATH',
    accent: 'cyan',
    // TODO: Replace with your TryHackMe certificate URL
    verifyUrl: 'https://tryhackme.com/p/YOUR_TRYHACKME_USERNAME',
  },
  {
    id: 'letsdefend',
    name: 'LetsDefend',
    issuer: 'LetsDefend SOC Simulator',
    focus: 'Real-world alert queue triage, case reporting, phishing labs, and malware analysis.',
    status: 'SOC SIMULATOR',
    accent: 'emerald',
    // TODO: Replace with your LetsDefend profile URL
    verifyUrl: 'https://www.linkedin.com/in/faisal-hassan-501910176',
  },
];
