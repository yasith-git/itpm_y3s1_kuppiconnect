const getHealthStatus = (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "kuppiconnect-backend",
    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  getHealthStatus,
};
