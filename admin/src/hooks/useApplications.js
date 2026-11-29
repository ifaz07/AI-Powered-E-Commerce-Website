// Empty until the applications endpoint exists (see useMerchants).
// application: { id, reference, name, applicant, hub, craft, submittedAt, priority, stage, note, checks: [label],
//   phone, email, credentials: { tradeLicense, tin, workshop }, documents: [{ label, detail, state }],
//   samples: [{ src, caption }], decision?: 'approved' | 'declined', decidedAt? }
const APPLICATIONS = []

export const useApplications = () => APPLICATIONS
