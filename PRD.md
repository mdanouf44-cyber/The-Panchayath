# The Panchayath

Product Requirements Document  
Version: 1.0  
Date: 2026-04-06  
Status: Draft

## 1. Overview

The Panchayath is a mobile-first civic platform for Gram Panchayats. It is intended to help rural citizens report public service issues, track grievance resolution, discover public amenities, and access basic local governance information through a simple multilingual interface.

The product also serves Panchayat officials and administrators by replacing fragmented paper-based workflows with a trackable digital operating layer for complaints, assignments, status updates, notices, and reporting.

This PRD consolidates the two source documents in the folder:

- `ThePanchayath_PRD_v1.0.docx`
- `Building The Panchayath App_Website.docx`

The resulting document keeps the strongest product requirements, absorbs the research-backed context, and trims scope into a buildable roadmap.

## 2. Problem Statement

Gram Panchayats are responsible for high-frequency civic issues such as:

- water supply failures
- drainage and sanitation issues
- roads and streetlights
- waste collection problems
- public health and school infrastructure complaints
- certificate and welfare delivery delays
- maintenance and booking of public amenities

Current processes are commonly:

- paper-driven
- difficult for citizens to access
- non-transparent after submission
- inconsistent across Panchayats
- slow to escalate
- weak on reporting and accountability

This creates three failures:

1. Citizens do not know whether their complaint was received or acted on.
2. Officials do not have a unified system to prioritize, assign, and monitor issues.
3. Panchayats lack a clean digital record of public assets, workflows, and service performance.

## 3. Product Vision

Build a practical and scalable civic platform that makes local governance more transparent, accessible, and accountable for rural citizens and Panchayat staff.

## 4. Goals

### 4.1 Primary Goals

- Enable citizens to file and track local grievances digitally.
- Give Panchayat staff a structured complaint management workflow.
- Provide visibility into issue status, turnaround times, and escalation.
- Digitize public amenity discovery and maintenance reporting.
- Create a foundation for future transparency, booking, and document workflows.

### 4.2 Business and Adoption Goals

- Launch a usable MVP for pilot Panchayats in 2026.
- Reduce complaint handling friction and lost cases.
- Improve citizen trust through status visibility and notifications.
- Standardize workflows across multiple Panchayats using a multi-tenant model.

## 5. Non-Goals For MVP

The source documents propose a very broad platform. The following should not block the first build:

- AI complaint categorization
- full omnichannel IVRS integration
- deep integration with national or state government systems
- advanced benchmarking across districts
- full digital certificate issuance
- complex offline sync across all modules
- native mobile apps
- IoT integrations
- e-voting or live Gram Sabha streaming

These may be evaluated later once the grievance workflow is stable.

## 6. Users

### 6.1 Citizen

Typical user:

- rural resident
- primarily on Android phone
- limited bandwidth
- may prefer a regional language
- may have low digital literacy

Needs:

- submit complaints quickly
- attach photo/video evidence
- track status without repeated office visits
- discover public amenities
- receive updates via app and SMS

### 6.2 Panchayat Official

Typical user:

- Panchayat Development Officer or office staff
- works on desktop and phone
- manages incoming complaints and notices

Needs:

- view all complaints in one place
- assign work
- track SLA and overdue issues
- update status transparently
- produce reports

### 6.3 Field Staff

Typical user:

- waterman or other frontline worker
- low-friction mobile workflow needed

Needs:

- receive assigned tasks
- update field status simply
- attach resolution proof where needed

### 6.4 Super Admin / District Admin

Needs:

- manage multiple Panchayats
- configure categories and SLAs
- review analytics and adoption

## 7. Key Product Principles

- Mobile first
- Low-literacy friendly
- Multilingual by design
- Transparent status tracking
- Panchayat-scoped data isolation
- Simple operational workflows before advanced automation
- Accessible over slow and unstable networks

## 8. Core Use Cases

### 8.1 Citizen Use Cases

- File a complaint about water, roads, sanitation, electricity, health, education, administration, environment, or safety.
- Add media and location to improve routing.
- View complaint timeline and current status.
- Reopen or respond when a resolution is unsatisfactory.
- Browse public amenities and report amenity-specific issues.
- Read official notices and announcements.

### 8.2 Official Use Cases

- Review incoming complaints.
- Filter by category, location, date, status, and priority.
- Assign complaints to staff.
- Add notes and update status.
- Track overdue complaints.
- Publish public notices.
- View basic operational analytics.

### 8.3 Admin Use Cases

- Manage Panchayat-level configuration.
- Configure categories and SLA rules.
- Monitor performance across tenants.

## 9. Functional Requirements

## 9.1 Authentication and Access Control

### Requirements

- Users authenticate via phone OTP.
- Role-based access control supports at least:
  - Citizen
  - Field Staff
  - Panchayat Official
  - Panchayat Admin
  - Super Admin
- All application data is scoped by Panchayat tenant.

### MVP Priority

High

## 9.2 Complaint Submission

### Requirements

- Citizen can create a complaint from mobile or web.
- Complaint form supports:
  - category
  - sub-category
  - title or short summary
  - description
  - photo/video attachment
  - geo-location via GPS or manual map selection
- System generates a unique complaint ID on submission.
- Complaint submission should be usable in a small number of steps.

### MVP Priority

High

## 9.3 Complaint Tracking

### Requirements

- Complaint lifecycle includes:
  - Submitted
  - Acknowledged
  - Assigned
  - In Progress
  - Resolved
  - Rejected
- Citizen can view timeline and latest status.
- Status changes trigger notifications.
- Citizens can reopen complaints under defined rules.

### MVP Priority

High

## 9.4 Complaint Management Dashboard

### Requirements

- Officials can view a unified list of complaints.
- List supports filtering by:
  - status
  - category
  - ward
  - assigned staff
  - created date
  - overdue state
- Officials can assign complaints.
- Officials can update status and add internal notes.
- Dashboard shows SLA countdown or overdue indicator.

### MVP Priority

High

## 9.5 Notifications

### Requirements

- SMS notifications for key complaint events.
- Push notifications for app users.
- Initial events:
  - complaint submitted
  - complaint acknowledged
  - complaint assigned
  - complaint resolved or rejected
  - complaint reopened

### MVP Priority

High

## 9.6 Amenity Directory

### Requirements

- Citizens can browse Panchayat-managed amenities.
- Each amenity record includes:
  - name
  - category
  - address
  - map location
  - description
  - photos
  - operating hours
  - contact details if applicable
- Citizen can report an issue against an amenity, which becomes a complaint.

### MVP Priority

Medium

## 9.7 Notices and Announcements

### Requirements

- Officials can publish notices.
- Citizens can browse notices.
- Notices support title, body, publish date, and optional language variants.

### MVP Priority

Medium

## 9.8 Analytics and Reporting

### Requirements

- Dashboard includes:
  - total complaints
  - open complaints
  - resolved complaints
  - overdue complaints
  - category distribution
- Reports should be visible in-app.
- Export can be added later if needed.

### MVP Priority

Medium

## 9.9 Amenity Booking

### Requirements

- Bookable amenities may support slot-based reservation.
- Booking may require admin approval.
- Payment support may be required for some amenity types.

### MVP Priority

Post-MVP

## 9.10 Document and Certificate Requests

### Requirements

- Citizens may request certificates and track status.
- Workflow must be configurable to local legal requirements.
- Digital delivery should only be introduced where legally and operationally valid.

### MVP Priority

Post-MVP

## 9.11 Transparency Hub

### Requirements

- Publish budgets, project status, Gram Sabha minutes, and representative details.
- Data source ownership and validation rules must be defined before implementation.

### MVP Priority

Post-MVP

## 10. Complaint Categories

Initial complaint categories should include:

- Water Supply
- Roads and Transport
- Sanitation and Waste
- Electricity
- Health Services
- Education
- Administration
- Environment
- Safety and Security
- Disaster Response
- Other

Sub-categories should be configurable per Panchayat or per state rollout.

## 11. User Experience Requirements

- Interface must be mobile-first.
- Primary flows should work well on low-end Android devices.
- Regional language support should be built into the system architecture from the beginning.
- Use clear labels, icons, and short workflows.
- Avoid form complexity where possible.
- Design for unstable connectivity.

## 12. Non-Functional Requirements

### Performance

- Complaint list and complaint detail pages should feel responsive on standard 4G networks.
- Core pages should load efficiently on mobile browsers.

### Reliability

- Complaint status history must be preserved.
- Notification failures should be retryable.

### Security

- Enforce HTTPS.
- Maintain audit logs for admin and official actions.
- Apply role-based access control consistently.
- Store media securely using signed or controlled access.

### Privacy and Compliance

- Minimize collection of unnecessary personal data.
- Aadhaar should not be a required dependency for MVP.
- Data handling should be designed for Indian regulatory compliance.

### Multitenancy

- Every record must be scoped by tenant.
- Tenant isolation must be enforced at application and database levels.

## 13. Recommended Technical Plan

## 13.1 Architecture Choice

Start with a modular monolith, not microservices.

Reason:

- The source documents propose many modules but the initial delivery team and MVP scope are better served by a simpler architecture.
- A modular monolith is easier to build, test, deploy, and evolve in early stages.
- Services can be split later if scale demands it.

## 13.2 Recommended Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- PWA support

### Backend

- Node.js
- Express or NestJS

### Data and Infra

- PostgreSQL
- Redis
- BullMQ or equivalent job queue
- S3-compatible object storage
- Nginx
- Docker
- GitHub Actions

### Integrations

- SMS gateway for transactional updates
- Firebase Cloud Messaging for push
- Leaflet with OpenStreetMap for maps
- Razorpay for later booking payments

## 13.3 Suggested Domain Modules

- auth
- users
- roles
- tenants
- wards
- complaints
- complaint categories
- complaint assignments
- complaint status history
- media uploads
- amenities
- amenity issues
- announcements
- notifications
- audit logs

Post-MVP additions:

- bookings
- payments
- document requests
- transparency records

## 14. MVP Scope

The MVP should include:

- tenant-aware authentication and roles
- complaint submission
- complaint tracking
- official dashboard for complaint handling
- SMS and push notifications
- basic analytics
- notices and announcements
- amenity directory
- amenity issue reporting

The MVP should exclude:

- online booking payments
- certificate issuance workflows
- advanced offline sync
- AI classification
- external government system integrations

## 15. Roadmap

### Phase 1: Foundation

- repository setup
- auth
- tenant model
- complaint schema
- admin roles

### Phase 2: Complaint Operations

- complaint submission flow
- attachments and geo-tagging
- status tracking
- assignment workflow
- notifications

### Phase 3: Visibility

- dashboard analytics
- notices
- amenity directory
- amenity issue reporting

### Phase 4: Expansion

- amenity booking
- payments
- document requests
- transparency hub

### Phase 5: Advanced Capabilities

- multilingual expansion
- advanced escalation logic
- AI-assisted categorization
- deeper offline support
- external integrations

## 16. Success Metrics

Initial pilot metrics should include:

- number of registered citizens per Panchayat
- complaints submitted per month
- percentage of complaints acknowledged within SLA
- percentage of complaints resolved within SLA
- average time to resolution
- number of active officials using dashboard weekly
- number of amenities digitized
- citizen satisfaction after complaint closure

## 17. Risks

### Product Risks

- Scope is too wide for a first release.
- Local workflow variation may be higher than expected.
- Citizen adoption may be limited by literacy, trust, or connectivity.

### Operational Risks

- Officials may resist transparent workflows.
- Field staff workflows may be underdesigned.
- Data needed for transparency features may be unavailable or unreliable.

### Technical Risks

- Premature microservice architecture could slow delivery.
- Offline-first behavior is easy to overpromise and hard to implement well.
- SMS and notification reliability will affect citizen trust.

## 18. Open Questions

- Which state and district will be the pilot rollout location?
- Which language set is required for the pilot?
- Should field staff get a dedicated simplified task interface in MVP?
- What exact SLA rules should be configured by category?
- Which amenity types are in scope for the first rollout?
- Are booking workflows legally or operationally standardized enough for Phase 2?
- What local rules govern certificate request digitization?
- What data sources will power budget and project transparency modules?
- Is assisted intake through DEO or office staff required in the pilot?

## 19. Product Decisions Based On Source Analysis

The two source documents are directionally aligned but differ in scope and maturity. This PRD makes the following decisions:

- choose a buildable MVP instead of a full governance suite
- recommend modular monolith over early microservices
- keep Aadhaar optional and out of MVP-critical paths
- keep amenity booking, certificate workflows, and transparency modules out of MVP
- retain multilingual and mobile-first design as core foundations
- treat field-worker usability as an important gap that needs explicit design before implementation

## 20. Appendix: Consolidated Product Summary

The Panchayath should begin as a grievance and operational visibility platform for Panchayats, with amenity discovery as a secondary module. If the pilot proves adoption and operational value, the platform can expand into bookings, transparency, document workflows, and broader e-governance integrations.

The first release should optimize for clarity, accountability, and usability, not feature volume.
