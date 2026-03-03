export const errorHandler = (err, req, res, next) => {
  // eslint-disable-next-line no-console
  if (process.env.NODE_ENV !== 'production') console.error(err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
};
