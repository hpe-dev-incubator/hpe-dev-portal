# Web Accessibility Audit

An audit of web content, run on 2026-11-24. Read the executive summary for the verdict, the priorities section for what to do first, and the findings tables for detail.

## Metadata

What was audited, with what, and under which settings.

| Field | Value |
|---|---|
| Date | 2026-11-24 |
| Scope | 4 items |
| Skills run | contrast-master, tables-data-specialist |
| Tooling | node v22.19.0, a11y-mcp-server 7.1.0 |
| Scan configuration | defaults, no config file found |
| Checks counted | 10 |

Audited:

- `content/osscontribute/osscontribute.md`
- `src/components/Markdown/Markdown.js`
- `src/pages/OSScontribute/index.js`
- `src/templates/campaign.js`

## Executive summary

Pass. No critical or serious findings.

The headline numbers for this run.

| Measure | Value |
|---|---|
| Score | 96 out of 100 |
| Grade | A |
| Findings | 1 |
| Blocking (critical plus serious) | 0 |
| Verdict | Pass |

## Severity breakdown

Counts by severity, highest impact first.

| Severity | Count | What it means |
|---|---:|---|
| critical | 0 | Blocks a person from completing the task |
| serious | 0 | Major barrier with a difficult workaround |
| moderate | 1 | Real friction, workaround exists |
| minor | 0 | Noticeable but rarely blocking |

## Findings

1 findings, ordered by severity then by rule.

### Moderate (1)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `CONTRAST-001` | 1.4.11 AA | src/components/Markdown/Markdown.js:81 | Markdown table separators (#b1b9be and #d4d8db) have insufficient contrast against the hard-coded white table background to reliably distinguish rows. | When standardizing table borders, use a border color with at least 3:1 contrast against white; verify it against any other rendered table backgrounds. |

## Remediation priorities

The remaining 1 moderate and minor findings can follow in normal work.

## What passed

1 checks ran and found nothing.

- Reviewed in-scope table rendering and existing horizontal overflow behavior for border-change constraints.

## Needs a human

Items a skill could not decide, or could not check automatically.

- **tables-data-specialist**: Preserve the OSS contribution table's existing wide-table behavior: its content CSS uses display:block, max-width:100%, and overflow:auto. The page renders that Markdown directly.
- **tables-data-specialist**: Border styling is locally customized: core Markdown tables suppress cell borders and use row separators; campaign agenda tables suppress table and cell borders; the OSS table explicitly sets grey borders on its table and cells.
- **contrast-master**: The scoped table styles show no dark-background context; the OSS contribute table uses grey borders, and the campaign agenda table has no borders.

## Next steps

1. Keep the current checks in continuous integration so this does not regress.
2. Re-audit when the interface changes materially, or quarterly.
3. Confirm the automated result with a manual screen reader and keyboard pass.

Automated checks find a minority of accessibility barriers. A passing score is a floor, not a guarantee.

## Findings data

The merged findings, embedded so the next run can compute a delta without parsing this document.

```json a11y-findings
{
  "skills": [
    "contrast-master",
    "tables-data-specialist"
  ],
  "scope": [
    "content/osscontribute/osscontribute.md",
    "src/components/Markdown/Markdown.js",
    "src/pages/OSScontribute/index.js",
    "src/templates/campaign.js"
  ],
  "findings": [
    {
      "rule": "CONTRAST-001",
      "wcag": "1.4.11 AA",
      "severity": "moderate",
      "location": "src/components/Markdown/Markdown.js:81",
      "summary": "Markdown table separators (#b1b9be and #d4d8db) have insufficient contrast against the hard-coded white table background to reliably distinguish rows.",
      "fix": "When standardizing table borders, use a border color with at least 3:1 contrast against white; verify it against any other rendered table backgrounds.",
      "evidence": "thead border-bottom: #b1b9be (~2.1:1); tbody borders: #d4d8db (~1.5:1); background: #ffffff",
      "component": "StyledMarkdownTable",
      "foundBy": [
        "contrast-master"
      ]
    }
  ],
  "passed": [
    "Reviewed in-scope table rendering and existing horizontal overflow behavior for border-change constraints."
  ],
  "notes": [
    {
      "skill": "tables-data-specialist",
      "note": "Preserve the OSS contribution table's existing wide-table behavior: its content CSS uses display:block, max-width:100%, and overflow:auto. The page renders that Markdown directly."
    },
    {
      "skill": "tables-data-specialist",
      "note": "Border styling is locally customized: core Markdown tables suppress cell borders and use row separators; campaign agenda tables suppress table and cell borders; the OSS table explicitly sets grey borders on its table and cells."
    },
    {
      "skill": "contrast-master",
      "note": "The scoped table styles show no dark-background context; the OSS contribute table uses grey borders, and the campaign agenda table has no borders."
    }
  ],
  "counts": {
    "critical": 0,
    "serious": 0,
    "moderate": 1,
    "minor": 0
  },
  "components": [],
  "score": 96,
  "grade": "A",
  "penalty": 2,
  "checks": 10,
  "generated": "2026-11-24",
  "template": "web"
}
```
