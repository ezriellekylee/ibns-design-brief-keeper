export type CustomerRole = "guest" | "registered" | "loyalty";
export type StaffRole = "superAdmin" | "merchandising" | "fulfillment" | "support";
export const STAFF_ROLES: StaffRole[] = ["superAdmin", "merchandising", "fulfillment", "support"];

export const CUSTOMER_RBAC = {
  browseCatalogAndFeeds: { guest: "full", registered: "full", loyalty: "full" },
  recentlyViewed: { guest: "cookies", registered: "syncedToAccount", loyalty: "syncedToAccount" },
  checkoutAndPromo: { guest: "guestCheckout", registered: "savedDetails", loyalty: "savedDetails" },
  writeVerifiedReviews: { guest: "none", registered: "postPurchaseOnly", loyalty: "postPurchaseOnly" },
  loyaltyPoints: { guest: "none", registered: "viewBalanceOnly", loyalty: "fullEarnAndRedeem" },
} as const satisfies Record<string, Record<CustomerRole, string>>;

export const STAFF_RBAC = {
  paymentTaxSecurity: { superAdmin: "fullControl", merchandising: "none", fulfillment: "none", support: "none" },
  promotions: { superAdmin: "fullControl", merchandising: "createAndSchedule", fulfillment: "viewOnly", support: "viewOnly" },
  loyaltyRules: { superAdmin: "fullControl", merchandising: "editRulesAndTiers", fulfillment: "none", support: "adjustUserPoints" },
  productsStock: { superAdmin: "fullControl", merchandising: "editDescriptionsTags", fulfillment: "fullControl", support: "viewOnly" },
  ordersShipping: { superAdmin: "fullControl", merchandising: "viewOnly", fulfillment: "updateStatus", support: "viewAndCancelRefund" },
  reviewsModeration: { superAdmin: "fullControl", merchandising: "featureTopReviews", fulfillment: "none", support: "approveAndHide" },
  // Not matrix rows — from role descriptions (A.9.2, last table)
  analytics: { superAdmin: "fullControl", merchandising: "viewOnly", fulfillment: "none", support: "none" },
  featuredCategories: { superAdmin: "fullControl", merchandising: "edit", fulfillment: "none", support: "none" },
  personalization: { superAdmin: "fullControl", merchandising: "none", fulfillment: "none", support: "none" },
  staff: { superAdmin: "fullControl", merchandising: "none", fulfillment: "none", support: "none" },
  supportInbox: { superAdmin: "fullControl", merchandising: "none", fulfillment: "none", support: "fullControl" },
} as const satisfies Record<string, Record<StaffRole, string>>;

export type Module = keyof typeof STAFF_RBAC;

/** Which access levels allow which action. Anything not listed is denied. */
const ACTIONS: Record<Module, Record<string, readonly string[]>> = {
  paymentTaxSecurity: { view: ["fullControl"], edit: ["fullControl"] },
  promotions: { view: ["fullControl", "createAndSchedule", "viewOnly"], create: ["fullControl", "createAndSchedule"], schedule: ["fullControl", "createAndSchedule"], delete: ["fullControl"] },
  loyaltyRules: { viewRules: ["fullControl", "editRulesAndTiers"], editRules: ["fullControl", "editRulesAndTiers"], viewCustomerPoints: ["fullControl", "adjustUserPoints"], adjustPoints: ["fullControl", "adjustUserPoints"], viewLedger: ["fullControl", "editRulesAndTiers", "adjustUserPoints"] },
  productsStock: { view: ["fullControl", "editDescriptionsTags", "viewOnly"], editDescriptionsTags: ["fullControl", "editDescriptionsTags"], editStockPrice: ["fullControl"], create: ["fullControl"], delete: ["fullControl"] },
  ordersShipping: { view: ["fullControl", "viewOnly", "updateStatus", "viewAndCancelRefund"], updateStatus: ["fullControl", "updateStatus"], generateLabel: ["fullControl", "updateStatus"], cancel: ["fullControl", "viewAndCancelRefund"], refund: ["fullControl", "viewAndCancelRefund"] },
  reviewsModeration: { view: ["fullControl", "featureTopReviews", "approveAndHide"], feature: ["fullControl", "featureTopReviews"], approve: ["fullControl", "approveAndHide"], hide: ["fullControl", "approveAndHide"] },
  analytics: { view: ["fullControl", "viewOnly"] },
  featuredCategories: { view: ["fullControl", "edit"], edit: ["fullControl", "edit"] },
  personalization: { view: ["fullControl"] },
  staff: { view: ["fullControl"], edit: ["fullControl"] },
  supportInbox: { view: ["fullControl"], reply: ["fullControl"] },
};

export function can(role: StaffRole, module: Module, action: string): boolean {
  const level = STAFF_RBAC[module][role];
  return level !== "none" && (ACTIONS[module][action]?.includes(level) ?? false);
}
export function canSee(role: StaffRole, module: Module): boolean {
  return STAFF_RBAC[module][role] !== "none";
}
export function isViewOnly(role: StaffRole, module: Module): boolean {
  return STAFF_RBAC[module][role] === "viewOnly";
}
