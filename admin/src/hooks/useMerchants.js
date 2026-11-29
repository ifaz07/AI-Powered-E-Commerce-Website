// The backend has no merchant endpoints yet, so this is a real empty list. When they exist, only this hook changes
// (fetch with loading and error state, same return shape). Keep returning the same array between renders.
// merchant: { id, code, name, hub, category, artisan, artisanRole, skus, revenue, live, status, established, verified, addedAt, applicationId? }
const MERCHANTS = []

export const useMerchants = () => MERCHANTS
