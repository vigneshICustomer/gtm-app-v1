import rateLimit from "express-rate-limit";

export const limiter = rateLimit({
  windowMs: 2 * 60 * 1000, // 2 minutes
  max: 2, // Limit each IP to 10 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  skipSuccessfulRequests: false, // Count successful requests against the rate limit
  skipFailedRequests: false, // Count failed requests against the rate limit
  handler: function (req, res) {
    const timeRemaining = Math.ceil(req.rateLimit.resetTime.getTime() - Date.now()) / 1000;
    res.status(429).json({
      error: "Too Many Requests",
      message: "You have exceeded the rate limit.",
      retryAfter: Math.ceil(timeRemaining),
      limit: 5,
      windowMs: 2 * 60 * 1000,
      remaining: req.rateLimit.remaining,
      resetTime: req.rateLimit.resetTime
    });
  }
});
