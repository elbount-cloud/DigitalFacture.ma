import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import invoicesRouter from "./invoices";
import trackersRouter from "./trackers";
import checkinsRouter from "./checkins";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(invoicesRouter);
router.use(trackersRouter);
router.use(checkinsRouter);

export default router;
