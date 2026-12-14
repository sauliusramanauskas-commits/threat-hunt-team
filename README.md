# Threat Hunt Team

A static, dependency-free playbook site that helps a corporate **Threat Hunt Team** prepare to hunt for intruders in the network **before and over the Christmas holidays**, when attackers expect thin staffing.

**Live site:** https://sauliusramanauskas-commits.github.io/threat-hunt-team/

Based on the team's *Network Threat Hunting Guide* and expanded with practical detail.

## What's on the site

- **Hero + mission**: why the holidays matter and how the team works.
- **5-step hunt methodology**: Outbound traffic, Accounts & logins, Persistence, Exposure, Continuous tooling. Each step lists checks, related Windows event IDs and example queries (Splunk SPL, KQL for Sentinel/Defender, Wazuh, Zeek/Suricata, PowerShell, Linux/CLI) with copy buttons and a platform filter. All queries are **examples to adapt**.
- **Windows event ID reference**: searchable table (4720, 4728, 4732, 4756, 4625, 4624, 4769, 7045, 4698, 1102, logon types 3/10 and more).
- **Red flags: act now**: what means "active incident" and the IR first steps (isolate, don't power off, preserve memory and logs, call IR).
- **Pre-Christmas readiness checklist**: checkboxes saved in the browser (localStorage), progress bar, print-friendly.
- **Holiday on-call & hunt schedule template** (Dec 20 – Jan 6): editable, placeholder names are clearly marked as examples; printable.
- **Tools overview**: EDR, Sysmon + SIEM, Wazuh, Zeek/Suricata, BloodHound, PingCastle, canary tokens, Autoruns, nmap, Nessus/OpenVAS/Qualys, Shodan, CISA KEV.
- **Authorisation & ethics notice**: only run authorised scans and hunts.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The whole page (semantic HTML, no inline scripts or styles) |
| `assets/style.css` | Dark SOC theme, responsive layout, print styles |
| `assets/app.js` | Vanilla JS: copy buttons, filters, event search, checklist and schedule persistence |
| `favicon.svg` | Icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Run locally

No build step. Open `index.html` or serve the folder:

```bash
python3 -m http.server 8000
# then browse to http://localhost:8000
```

## Deployment

Served by GitHub Pages from the `main` branch, root folder. Pushing to `main` updates the site.

## Privacy

No analytics, trackers, cookies, CDNs or web fonts. The only stored data is checklist ticks and schedule edits in the visitor's own browser (localStorage).

## Responsible use

Run scans and hunts only where you are explicitly authorised. Queries and commands here are illustrative and come with no warranty.
