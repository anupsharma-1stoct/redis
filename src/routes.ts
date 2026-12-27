import {Router} from "express";
import redis_one_router from "./controllers/redis_one.ts";
import {redis_two_router} from "./controllers/redis_two.ts";
import { redis_three_router } from "./controllers/redis_three.ts";
import { redis_four_router } from "./controllers/redis_four.ts";

const main_router = Router();

main_router.use("/redis_one", redis_one_router);
main_router.use("/redis_two", redis_two_router);
main_router.use("/redis_three", redis_three_router);
main_router.use("/redis_four", redis_four_router);

export {main_router};