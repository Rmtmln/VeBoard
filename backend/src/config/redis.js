//path config -- redis.js
import redis from "redis"
import dotenv from "dotenv";

dotenv.config();

const redisClient = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.error('Redis Error:', err));
redisClient.on('connect', () => console.log('Redis Docker Terkoneksi'));


export default redisClient;



