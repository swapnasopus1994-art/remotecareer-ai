# RemoteCareer AI — Smart Hybrid v2

Mobile-first PWA prototype for the selected Smart Hybrid workflow.

## Included
- Personal career profile seeded from the uploaded resume (editable)
- Configurable match threshold and remote eligibility preferences
- Manual opportunity intake and local rule-based triage
- Review triggers for visa/work authorisation, sponsorship, EEO/demographic, health/disability, criminal/legal declarations, compensation, relocation, and unknown/attestation answers
- Approval centre and local opportunity tracker
- JSON export of profile and opportunities
- PWA manifest and service worker

## Important limitations
This is a local prototype, not a connected production service. It does not fetch live jobs, parse uploaded CV files, call an AI model, sync to a server, access job-board accounts, fill third-party forms, or submit applications. The match score is a simple keyword heuristic and is not a validated AI score. Approval only changes the local record; it does not submit an application.

## Production next stage
1. Deploy the PWA over HTTPS.
2. Add authenticated backend, encrypted database and private CV storage.
3. Add an AI service for resume parsing, job matching and answer drafting with citations to verified profile facts.
4. Add source-specific job feeds/APIs and authorised ATS application integrations.
5. Add browser assistance only where platform terms permit, with explicit user consent and human review for sensitive declarations.
6. Add audit logs, duplicate detection, notification delivery, retention controls and account deletion.

Never bypass CAPTCHA, access controls or website terms. Never invent work authorisation, visa status, qualifications, dates or employment facts. Require explicit confirmation for legal, demographic, health, criminal-history and other sensitive declarations.

## Install on iPhone
Host on HTTPS, open the URL in Safari, tap Share, then Add to Home Screen. This package alone is not a public URL or an App Store app.
