# Student icons

The student application stays plain HTML and JavaScript. Static SVGs are generated from actual Heroicons Animated React components, and their original Motion animations are lazy-loaded on interaction. The generated files are committed so Cloudflare Pages does not need a Node build.

Check out heroicons-animated at `ba066ec2c2838e2e5af924db874a136715c57d3d`. In this directory run `npm ci` and `npm run build -- /path/to/heroicons-animated`. The names in `icons.json` are the stable keys used by the app. The upstream license is included in the student output.
