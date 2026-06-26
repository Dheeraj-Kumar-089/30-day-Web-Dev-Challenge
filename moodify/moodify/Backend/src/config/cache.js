const Redis = require("ioredis").default;

// cloud connection to redis

const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    password: process.env.REDIS_PASSWORD
})

redis.on("connect",()=>{            // connect hone par ye callback chalao
    console.log("server is connected to redis")
})

redis.on("error",(err)=>{
    console.log(err)
})

module.exports = redis;