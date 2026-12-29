# Humanizer audit - Business Development Representative

Policy: plain-language-humanizer-2026-12-08. Skill commit a32f24407364c74c812b43c15926d638bee1e072.
Passes: humanize, audit, final_fix. Whole article reviewed section by section in order (11 Markdown headings: title, 6 outline H2 sections, FAQ H2, 2 FAQ questions, References).

## Humanize
- Read the complete pre-edit draft saved as publishing/humanizer/business-development-representative.before.md (5850 bytes, sha256 c8357d273d93253c9b73b56181ed07f73a2e2d7972a155dbcca61464f1da6588).
- Main finding: several paragraphs ran 4 to 5 sentences and used longer words such as "representative", "qualification", and "responsibilities" in dense blocks. The estimated grade was 5.07, above the grade 3.9 ceiling.
- Split long paragraphs at natural idea boundaries so each body paragraph holds 2 to 3 short sentences. Kept one-sentence FAQ answers because the brief supplies them as exact answer text.
- Replaced abstract wording ("protects the closer's time", "common bumps", "running start") with direct short verbs and familiar words ("helps protect", "hard parts", "strong start").
- Removed repeated sentence openers ("The rep...", "They...") by joining or varying the subject, without changing any duty or skill named.
- Added the unobtrusive References section for the two first-party sources actually read for the role facts.

## Audit
- Whole-article check for the patterns in the Humanizer skill: no not-X-but-Y contrasts, no one-line closers, no forced triads, no staged openers, no em or en dashes, no inflated significance, no sales language, no bold-label lists, no chatbot residue, no curly quotes.
- Checked every factual claim against the two sources: BDR finds and qualifies leads before handing off to closers (Salesforce, Indeed); duties include prospecting, research, outreach, qualification, and CRM record keeping (Salesforce, Indeed); skills include communication, research, persistence or resilience, and CRM use (Salesforce, Indeed); next roles include sales rep or account executive, sales ops, marketing, and BDR management (Salesforce, Indeed). No statistics, prices, quotes, or measured results are stated.
- Checked the required internal link target https://businessdevelopmentrep.com/services/market-research remains unchanged in the service handoff paragraph.
- Checked the required FAQ questions and answers appear word for word from the brief.
- Verified paragraph shape: all body paragraphs have 2 or 3 sentences; only the two brief-supplied FAQ answers are one sentence.

## Final fix
- Final text: publishing/2026-12-29/business-development-representative.md (6304 bytes, sha256 614449389cbccf224d01c48a94cbda6a585feff8519e478fade90cb00846e8d4).
- Measured by humanizer_gate.metrics: 1090 words, 104 sentences, average 10.48 words per sentence, estimated grade 3.22, 0 sentences over 25 words.
- Re-read all sections for clarity and confirmed the plain-language rewrite preserved every fact, link target, heading order, and FAQ wording. plain_language_review=true, facts_preserved=true.
