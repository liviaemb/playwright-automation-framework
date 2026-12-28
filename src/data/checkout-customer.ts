import type { CustomerDetails } from "../pages/checkout-page.js";

// Fictional checkout contact fields used by the public demonstration store.
export const fictionalCustomer: Readonly<CustomerDetails> = Object.freeze({
  firstName: "Taylor",
  lastName: "Example",
  postalCode: "12345",
});
