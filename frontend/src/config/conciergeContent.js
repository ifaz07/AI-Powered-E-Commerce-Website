import { collectionsPath } from './categories.js'

export const CONCIERGE = {
  title: 'Concierge',
  subtitle: 'Jump to any page by typing or speaking.',
  placeholder: "Try 'open my bag' or 'show collections'",
  welcome: 'Welcome to OneCart. Tell me where you would like to go, such as the collections, your bag, checkout, your profile or contact. You can also tap the microphone and say it.',
  fallback: 'I can only take you to a page for now: collections, merchants, about, contact, your bag, checkout or your profile. Answers to other questions are not available yet.',
  maxLength: 200,
}

export const VOICE_ERRORS = {
  'not-allowed': 'Microphone access is blocked. Allow it in your browser settings to use voice.',
  'service-not-allowed': 'Microphone access is blocked. Allow it in your browser settings to use voice.',
  'no-speech': 'I did not catch that. Tap the microphone and try again.',
  default: 'Voice input stopped. Tap the microphone and try again.',
}

export const VOICE_UNSUPPORTED = 'Voice input is not supported in this browser. You can still type.'

// Whole words only, so "pay" never matches "display". The first intent with a matching word wins.
export const NAV_INTENTS = [
  { id: 'bag', label: 'Your bag', path: '/cart', keywords: ['cart', 'bag', 'basket'], reply: 'Opening your bag.' },
  { id: 'checkout', label: 'Checkout', path: '/checkout', keywords: ['checkout', 'pay', 'payment'], reply: 'Taking you to checkout.' },
  { id: 'collections', label: 'Collections', path: collectionsPath(), keywords: ['collection', 'collections', 'shop', 'browse', 'catalog'], reply: 'Opening the collections.' },
  { id: 'merchants', label: 'Merchants', path: '/merchants', keywords: ['merchant', 'merchants', 'sell', 'partner'], reply: 'Opening the merchants page.' },
  { id: 'about', label: 'About', path: '/about', keywords: ['about', 'story'], reply: 'Opening the about page.' },
  { id: 'contact', label: 'Contact', path: '/contact', keywords: ['contact', 'help', 'support'], reply: 'Opening the contact page.' },
  { id: 'profile', label: 'Profile', path: '/profile', keywords: ['profile', 'account', 'measurement', 'measurements', 'size', 'sizing'], reply: 'Opening your profile.' },
]

export function resolveIntent(text) {
  const words = new Set(text.toLowerCase().match(/[a-z]+/g))
  return NAV_INTENTS.find(({ keywords }) => keywords.some((keyword) => words.has(keyword)))
}
