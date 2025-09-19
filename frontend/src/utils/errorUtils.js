export function getErrorMessage(err, fallback = "An error occurred") {
  if (!err) return fallback;
  if (typeof err === "string") return err;
  if (err.message) return err.message;
  if (err.error) return err.error;
  if (err.response && err.response.data && err.response.data.message)
    return err.response.data.message;
  return fallback;
}
