import { redis } from "../config/redis";

const test = async () => {
  await redis.set("testKey", "Hello Redis!");
  const val = await redis.get("testKey");
  console.log("Value from Redis:", val);
};

test();
