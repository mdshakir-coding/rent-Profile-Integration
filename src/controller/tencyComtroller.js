import { createTenancy } from "../service/rentHubspot.js";
import logger from "../utils/logger.js";
import { createTenancyPayload } from "../utils/helper.js";

async function syncTenancy() {
  try {
    

    const payload = createTenancyPayload();
    logger.info(`Tenancy Payload: ${JSON.stringify(payload, null, 2)}`);

    const result = await createTenancy(payload);
    logger.info(`Tenancy Data: ${JSON.stringify(result, null, 2)}`);

    return { result, payload };


  } catch (error) {
    logger.error("Error creating tenancy:", error);
  }
}

export { syncTenancy };
