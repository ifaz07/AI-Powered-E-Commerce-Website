export const APPLICATIONS_PAGE = {
  eyebrow: 'Curatorial Oversight • Artisan Intake',
  title: 'Artisan Partnership Applications & Verification Queue',
  text: 'Review credentials, guild registrations, compliance certificates and workshop audits for incoming artisans.',
  export: 'Export queue',
  newest: 'Newest first',
  oldest: 'Oldest first',
  empty: { title: 'No applications yet', text: 'Merchant applications will be queued here for review.' },
  noMatch: { title: 'No applications in this view', text: 'Pick another tab to see the rest of the queue.' },
}

export const APPLICATION_KPIS = {
  pending: 'Pending review',
  triage: 'Average triage time',
  approval: 'Approval rate',
  audits: 'Sample audits',
}

export const APPLICATION_TABS = [
  { id: 'all', label: 'All applications', test: (a) => a.stage !== 'archived' },
  { id: 'urgent', label: 'Urgent triage', test: (a) => a.stage !== 'archived' && a.priority === 'urgent' },
  { id: 'clarification', label: 'Clarification', test: (a) => a.stage === 'clarification' },
  { id: 'archived', label: 'Archival', test: (a) => a.stage === 'archived' },
]

export const PRIORITIES = {
  urgent: { label: 'Urgent triage', tone: 'terracotta' },
  standard: { label: 'Standard', tone: 'neutral' },
  gi: { label: 'Geographical indication (GI)', tone: 'info' },
}

export const APPLICATION_STAGES = {
  curator: { label: 'Awaiting curator', tone: 'terracotta' },
  clarification: { label: 'Clarification sent', tone: 'danger' },
  samples: { label: 'Samples in transit', tone: 'info' },
  lab: { label: 'Awaiting lab testing', tone: 'neutral' },
  docs: { label: 'Docs pending', tone: 'neutral' },
  archived: { label: 'Archived', tone: 'neutral' },
}

export const DOCUMENT_STATES = {
  verified: { label: 'Verified', tone: 'accent' },
  matched: { label: 'Matched', tone: 'info' },
  pending: { label: 'Pending', tone: 'terracotta' },
}

export const DOSSIER = {
  eyebrow: 'Active inspector dossier',
  urgent: 'Urgent priority',
  credentials: 'Commercial credentials',
  tradeLicense: 'Trade license',
  tin: 'Taxpayer TIN',
  workshop: 'Physical workshop',
  contact: 'Contact',
  owner: 'Owner / representative',
  phone: 'Direct phone',
  email: 'Email address',
  matrix: 'Document verification matrix',
  samples: 'Physical craft samples',
  notes: 'Curator review notes',
  notePlaceholder: 'Add what you checked before deciding...',
  approve: 'Approve & publish to atelier',
  requestInfo: 'Request further documentation',
  decline: 'Decline application',
  print: 'Print dossier',
  empty: { title: 'No application selected', text: 'Pick an application from the queue to open its dossier.' },
}
