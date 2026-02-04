import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import logger from "./utils/logger.js";
import "./crons/cronSchedular.js";


import {syncTenancy} from "./controller/tenancyController.js";

logger.info("Loaded API Token:", process.env.HUBSPOT_API_KEY);
const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {

    syncTenancy();

 
    logger.info(`Server running on port ${PORT}`);
});

