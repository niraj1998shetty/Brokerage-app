const loggingMiddleware = async (req, res, next) => {
  const startTime = Date.now();

  // Capture the original send function
  const originalSend = res.send;

  // Override send function to capture response
  res.send = function (data) {
    res.send = originalSend;

    const duration = Date.now() - startTime;
    const logData = {
      userId: req.user?._id || null,
      userEmail: req.user?.email || 'anonymous',
      action: `${req.method} ${req.path}`,
      resource: req.baseUrl?.split('/')[2] || 'unknown',
      resourceId: req.params.id || null,
      method: req.method,
      statusCode: res.statusCode,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      requestData: {
        body: req.body,
        query: req.query,
        params: req.params,
      },
      responseData: typeof data === 'string' ? data : JSON.stringify(data),
      duration,
      createdAt: new Date(),
    };

    // Log to console instead of database
    if (process.env.NODE_ENV === 'production') {
      console.log('[Log]', logData);
    }

    return originalSend.call(this, data);
  };

  next();
};

module.exports = loggingMiddleware;
