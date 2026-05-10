const fs = require("fs");
const path = require("path");
const Babel = require("../vendor/babel.min.js");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const vendorDist = path.join(dist, "vendor");

fs.rmSync(dist, { force: true, recursive: true });
fs.mkdirSync(vendorDist, { recursive: true });

const source = fs.readFileSync(path.join(root, "src", "main.jsx"), "utf8");
const compiled = Babel.transform(source, {
  presets: [["react", { runtime: "classic" }]]
}).code;

fs.writeFileSync(path.join(dist, "app.js"), compiled);
fs.copyFileSync(path.join(root, "src", "styles.css"), path.join(dist, "styles.css"));
fs.copyFileSync(
  path.join(root, "vendor", "react.production.min.js"),
  path.join(vendorDist, "react.production.min.js")
);
fs.copyFileSync(
  path.join(root, "vendor", "react-dom.production.min.js"),
  path.join(vendorDist, "react-dom.production.min.js")
);

fs.writeFileSync(
  path.join(dist, "index.html"),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Train the Robot: Reinforcement Learning</title>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <div id="root"></div>
    <script src="./vendor/react.production.min.js"></script>
    <script src="./vendor/react-dom.production.min.js"></script>
    <script src="./app.js"></script>
  </body>
</html>
`
);

console.log("Built static site in dist/");
