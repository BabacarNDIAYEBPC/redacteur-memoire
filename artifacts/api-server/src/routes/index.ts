import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import leadMagnetRouter from "./leadMagnet";
import whatsappRouter from "./whatsapp";
import adminAuthRouter from "./adminAuth";
import adminClientsRouter from "./adminClients";
import adminDevisRouter from "./adminDevis";
import adminFacturesRouter from "./adminFactures";
import adminContractsRouter from "./adminContracts";
import adminMessagesRouter from "./adminMessages";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(leadMagnetRouter);
router.use(whatsappRouter);
router.use(adminAuthRouter);
router.use(adminClientsRouter);
router.use(adminDevisRouter);
router.use(adminFacturesRouter);
router.use(adminContractsRouter);
router.use(adminMessagesRouter);

export default router;
