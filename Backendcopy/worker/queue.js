const { Queue } = require("bullmq");
const redisClient = require("./redis");

const zoomQueue = new Queue("zoom-download", {
  connection: redisClient
});

module.exports = zoomQueue;