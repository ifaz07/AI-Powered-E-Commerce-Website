import { MdLocalShipping, MdLocalOffer, MdOutlineAccountBalanceWallet, MdOutlineAdminPanelSettings } from 'react-icons/md'

export const SETTINGS_PAGE = {
  eyebrow: 'Executive Protocol',
  title: 'Platform Settings & Governance Directorate',
  text: 'Configure marketplace commissions, local payment methods, payouts and delivery rules.',
  portals: 'Governance portals',
  save: 'Save configuration changes',
  discard: 'Discard unsaved edits',
  clean: 'No unsaved changes.',
  notConnected: 'Nothing was saved. Settings can be saved once the settings service is connected.',
}

// Number kinds decide how a box is checked: percent 0–100 (two decimals), whole money amounts, distance in km (one decimal).
export const NUMBER_KINDS = {
  percent: { suffix: '%', decimals: 2, max: 100, message: 'Enter a rate from 0 to 100, like 12.5.' },
  money: { suffix: 'BDT', decimals: 0, max: 10_000_000, message: 'Enter a whole amount in BDT.' },
  distance: { suffix: 'km', decimals: 1, max: 1000, message: 'Enter a distance in km, like 25.' },
}

export const PAYOUT_SCHEDULES = ['Weekly', 'Twice a week', 'Every two weeks', 'Monthly']

// Each module is drawn from this list. A section is either "fields" (number boxes), "select" or "switches".
// "half" puts two sections side by side on wide screens.
export const SETTINGS_MODULES = [
  {
    id: 'commission',
    tag: 'Module I',
    portal: 'Merchant commission & payouts',
    title: 'Marketplace Commission & Artisan Tiers',
    text: 'Configure platform commission, exemptions and payout frequency.',
    icon: MdLocalOffer,
    sections: [
      {
        kind: 'fields',
        cols: 2,
        fields: [
          { id: 'commissionRate', kind: 'percent', label: 'Standard atelier commission rate', tag: 'Gross take', hint: 'Applies to platform maintenance, packaging and curation.' },
          { id: 'exemptionRate', kind: 'percent', label: 'Master artisan / heritage exemption', tag: 'Subsidised', hint: 'A reduced rate for recognised heritage crafts.' },
        ],
      },
      { kind: 'select', half: true, id: 'payoutSchedule', label: 'Automatic payout schedule', placeholder: 'Select a schedule', options: PAYOUT_SCHEDULES },
      { kind: 'switches', half: true, items: [{ id: 'instantSettlement', title: 'Direct mobile wallet settlement', detail: 'Pay verified merchants to their bKash or Nagad wallet as soon as an order settles.' }] },
    ],
  },
  {
    id: 'payments',
    tag: 'Module II',
    portal: 'Payment methods & BDT',
    title: 'Local Payment Methods & Currency Rules',
    text: 'Choose which payment methods customers can use at checkout.',
    icon: MdOutlineAccountBalanceWallet,
    currency: { label: 'Operating currency', value: 'BDT — Bangladeshi Taka', tag: 'Fixed' },
    sections: [
      {
        kind: 'switches',
        heading: 'Payment methods',
        items: [
          { id: 'payBkash', title: 'bKash', detail: 'Mobile wallet' },
          { id: 'payNagad', title: 'Nagad', detail: 'Mobile wallet' },
          { id: 'payCards', title: 'Cards', detail: 'Visa and Mastercard' },
          { id: 'payCod', title: 'Cash on delivery', detail: 'Paid to the courier on handover' },
        ],
      },
    ],
  },
  {
    id: 'logistics',
    tag: 'Module III',
    portal: 'Logistics & delivery',
    title: 'Logistics & Delivery Operations',
    text: 'Delivery zones, courier fees and quality checks before dispatch.',
    icon: MdLocalShipping,
    sections: [
      {
        kind: 'fields',
        cols: 3,
        fields: [
          { id: 'metroRadius', kind: 'distance', label: 'Metro express perimeter', hint: 'Measured from the central hub.' },
          { id: 'escortFee', kind: 'money', label: 'VIP courier escort fee', hint: 'Dedicated courier for a single order.' },
          { id: 'standardFee', kind: 'money', label: 'Nationwide standard fee', hint: 'Standard delivery outside the metro perimeter.' },
        ],
      },
      { kind: 'switches', items: [{ id: 'preDispatchInspection', title: 'Artisan pre-dispatch quality inspection', detail: 'Require a manual hand-inspection before any parcel leaves.' }] },
    ],
  },
  {
    id: 'security',
    tag: 'Module IV',
    portal: 'Staff & access',
    title: 'Security & Executive Administrator Team',
    text: 'People with access to this console.',
    icon: MdOutlineAdminPanelSettings,
    team: { heading: 'Active executive credentials', empty: { title: 'No administrators listed yet', text: 'Administrators appear here once admin roles exist.' } },
    sections: [],
  },
]
