import { Worker } from "bullmq";
import { connection } from "./queue.ts";

const worker = new Worker("emails", async (job)=>{
    console.log("Processing email job...", job.id, job.name, job.data);
    (await new Promise((resolve, reject)=>{
        return setTimeout(resolve, 1500);
    })),
    console.log("Email job completed!", job.id, job.name, job.data);
    {connection}
});

worker.on("completed", (job)=>{
    console.log("Job completed!", job.id, job.name, job.data);
});

worker.on("failed", (err)=>{
    console.log("Job failed!", err);
});