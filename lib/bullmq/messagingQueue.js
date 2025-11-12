import { Queue } from "bullmq";

export const queue = new Queue("myQueue", {
  connection: { host: "localhost", port: 6379 },
});
