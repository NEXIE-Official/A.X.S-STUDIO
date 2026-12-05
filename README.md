# A.X.S STUDIO

Private creative headquarters for A.X.S members, staff, trainers and HR.

## Run locally
```bash
npm install
npm run dev
```

## Included in this first release
- Responsive desktop and mobile/PWA-ready shell
- Role-aware entry screen (Member, Staff, Trainer, HR)
- Overview dashboard, training checklist, schedule, portfolio, internal inbox
- A.X.S PLAY media library and internal Playbook library
- Route Room with a closed-by-default state and staff/HR demo controls
- Optional interface sound cue and local demo profile persistence

## Important production requirements
This repository starts as a frontend prototype. The current sign-in is a **demo profile selector**, not secure authentication. Demo messages, inbox content, schedule, training progress and portfolio entries are local/sample data. Before real staff use, connect a backend such as Supabase:
1. Enable Supabase Auth and invite-only access (no public sign-up).
2. Create profiles and role assignments; enforce role access with Row Level Security.
3. Store route-day windows in the database and gate chat on the server (not only in the UI).
4. Use Supabase Realtime for the live chat; persist messages and audit access.
5. Add private Storage buckets for media, portfolio uploads and Playbook videos with signed URLs.
6. Replace sample inbox with internal mail/notification records and implement delivery.
7. Configure HTTPS, backups, retention, moderation and incident/audit policies.

Never place service-role keys in frontend environment variables. Only publish the Supabase anon/publishable key; enforce all permissions in database policies.
