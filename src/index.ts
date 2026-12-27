import axios from "axios";
import express from "express";
import type { Request, Response } from "express";
import { redis_connection, client } from "./redis_client.ts";
import { main_router } from "./routes.ts";

const app = express();
app.use(express.json());

/* User APIs */
app.use("/redis", main_router);

// client.on("error", (err) => console.error("❌ Redis Client Error:", err));

const port = process.env.PORT || 3000;

async function fetchApiData(species: any) {
  const apiResponse = await axios.get(
    `https://www.fishwatch.gov/api/species/${species}`
  );
  console.log("Request sent to the API");
  return apiResponse.data;
}

async function getSpeciesData(req: Request, res: Response) {
  const species = req.params.species;
  let results;

  try {
    results = await fetchApiData(species);
    if (results.length === 0) {
      throw "API returned an empty array";
    }
    res.send({
      fromCache: false,
      data: results,
    });
  } catch (error) {
    console.error(error);
    res.status(404).send("Data unavailable");
  }
}

app.get("/fish/:species", getSpeciesData);

process.on("SIGINT", async () => {
  // Handles graceful shutdown on SIGINT (Ctrl+C)
  console.log(" Redis server shutting down...");
  await client.quit(); // Close the Redis client connection gracefully
  console.log("Redis client connection closed!");
  process.exit(0);
});

app.listen(port, async () => {
  await redis_connection(); 
  console.log(`Server is running on port ${port}`);
});
