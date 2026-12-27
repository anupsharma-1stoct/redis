import {Router} from "express";
import {client} from "../redis_client.ts";
const redis_four_router = Router();

// const redisClient = redis.createClient();

// Middleware to check the cache before fetching data
const checkCache = async (req: any, res: any, next: any) => {
  const key = req.path;
  const cacheResults = await client.get(key);

  let results;
  if (cacheResults) {
    console.log(`From Cache for key: ${key}`);
    results = JSON.parse(cacheResults);
    res.send({
      fromCache: true,
      data: results,
    });
  } else {
    next(); // Proceed to the next middleware or route handler
  }
};

// Endpoint for fetching data with caching
redis_four_router.get("/api/users/redis_four", checkCache, async (req: any, res: any) => {
  // This code will only execute if the data is not in the cache
  const key = req.path;
  console.log(`From API for key: ${key}`);
  const response = await fetch("https://jsonplaceholder.typicode.com/users/");
  const results = await response.json();
  client.setEx(key, 20, JSON.stringify(results));
  res.json({ fromAPI: true, data: results });
});

export {redis_four_router};
