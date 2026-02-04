function cleanProps(obj) {
  const cleaned = {};

  for (const key in obj) {
    const value = obj[key];

    // Skip undefined
    if (value === undefined) continue;

    // Allow null (HubSpot accepts null for some fields)
    if (value === null) {
      cleaned[key] = null;
      continue;
    }

    // Allow strings and numbers directly
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      cleaned[key] = value;
      continue;
    }

    // If it's an object and has `.toString()`
    if (typeof value === "object") {
      // Capsule rich text: { content: "xxx" }
      if (value.content && typeof value.content === "string") {
        cleaned[key] = value.content;
        continue;
      }

      // Date object → convert to timestamp
      if (value instanceof Date) {
        cleaned[key] = value.getTime();
        continue;
      }

      // Otherwise fallback → JSON string
      cleaned[key] = JSON.stringify(value);
      continue;
    }

    // Everything else → convert to string
    cleaned[key] = String(value);
  }

  return cleaned;
}






// Tenancy Creation Payload 
function createTenancyPayload() {
  const payload = {
    branch_id: "71",
    address_line1: "32 London Bridge Street",
    city: "London",
    postcode: "SE1 9SG",

    combined: "true",
    total_rent: "£2000",

    deposit: "true",
    deposit_amount: "£500",
    deposit_scheme: "tds",
    deposit_type: "custodial",
    deposit_auto_registration: "true",

    holding_deposit: "true",
    holding_deposit_amount: "£100",

    tenancy_start_date: "18-07-2021",
    tenancy_term_months: "12",

    default_custom_clause: "true",
    additional_custom_clause:
      "2. The Tenants agree to water the plants in the hallway at least once a week.\n" +
      "3. The Tenants agree to use the recycling bins where applicable.",

    landlord_name: "Michael Thompson",
    landlord_email: "example@landlord.com",
    landlord_home_address_line1: "10 Moseley Road",
    landlord_home_address_town: "Hallow",
    landlord_home_address_city: "Worcester",
    landlord_home_address_postcode: "WR2 6NJ",

    applicant_name: "Anna Stevens",
    applicant_email: "example@renter.com",
    applicant_mobile: "07123456789",

    applicant_name_2: "Tom Smith",
    applicant_email_2: "example2@renter.com",

    applicant_name_3: "Jane Smith",
    applicant_email_3: "example@guarantor.com",
    applicant_mobile_3: "07987654321",
    applicant_is_guarantor_for_3: "Tom Smith",

    energy_performance_certificate_url: "https://example.com/certificates/epc.pdf",
    energy_performance_certificate_expiry_date: "31/12/2026",
    energy_performance_certificate_type: "pdf",

    electrical_certificate_url: "https://example.com/certificates/electrical.jpg",
    electrical_certificate_expiry_date: "30/06/2026",
    electrical_certificate_type: "jpg",

    gas_safety_certificate_url: "https://example.com/certificates/gas-safety.png",
    gas_safety_certificate_expiry_date: "10/09/2026",
    gas_safety_certificate_type: "png",

    api_key: "sandboxLWsEW1Ch5APhr6ICy4d7BKhi"
  };

  return payload;
}



export { cleanProps, createTenancyPayload };
