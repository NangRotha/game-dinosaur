// This file tells Vercel this is a Node.js app
// But we're actually serving static files
module.exports = (req, res) => {
  res.writeHead(302, {
    'Location': '/public/index.html'
  });
  res.end();
};