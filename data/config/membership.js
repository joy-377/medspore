// Planning only. Keep the existing public and guest experience available.
export const MEMBERSHIP = {
  enabled: false,
  currency: null,
  plans: {
    free: {id:'free', priceMinor:null, quotas:null, entitlements:[]},
    premium: {id:'premium', priceMinor:null, quotas:null, entitlements:[]}
  },
  futureFeatureKeys: ['advanced-insights','expanded-mock-packs','enhanced-revision','ad-free']
};
