
import axios from "axios";

async function createTenancy(payload) {
  const response = await fetch(
    "https://www.rentprofile.co/v1/api/onboarding/tenancy/create",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }
  );

  const text = await response.text(); // 👈 read raw body first

  if (!response.ok) {
    throw new Error(
      `RentProfile API error ${response.status}: ${text || "Empty response"}`
    );
  }

  // 👇 Handle empty success response safely
  return text ? JSON.parse(text) : {};
}










export { createTenancy };
