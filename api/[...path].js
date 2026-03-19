module.exports = (req, res) => {
  const incomingPath = req.url || "/";
  const cleanPath = incomingPath.startsWith("/api/")
    ? incomingPath.slice(4)
    : incomingPath === "/api"
      ? "/"
      : incomingPath;
  const target = new URL(`https://peleg2210.me${cleanPath}`);

  res.statusCode = 308;
  res.setHeader("Location", target.toString());
  res.end();
};
