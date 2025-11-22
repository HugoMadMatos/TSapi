const healthController = {
  check: (req, res) => {
    res.json({
      success: true,
      message: 'API está saudável',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    });
  },
};

module.exports = healthController;

