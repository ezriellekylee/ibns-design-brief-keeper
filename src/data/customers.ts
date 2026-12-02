// SAMPLE DATA — not IBN.S's real catalogue, prices, policies or customers. Replace with real data.
import type { Customer } from "@/types";

export const customers: Customer[] = [
  { id: "u1", name: "Salim Al-Harthy", email: "salim@example.com", role: "registered", points: 40,
    addresses: [{ name: "Salim Al-Harthy", phone: "+968 9000 0001", line1: "Way 3021, House 12", city: "Seeb", regionId: "r1" }], recentlyViewed: [] },
  { id: "u2", name: "Maryam Al-Balushi", email: "maryam@example.com", role: "loyalty", points: 420, tierId: "t2",
    addresses: [{ name: "Maryam Al-Balushi", phone: "+968 9000 0002", line1: "Way 1504, Building 7, Flat 3", city: "Al Khuwair", regionId: "r1" }], recentlyViewed: ["p13", "p9"] },
];
