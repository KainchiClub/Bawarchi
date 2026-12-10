BAWARCHI — Ultra-luxury café website concept
A responsive, static website concept for a premium café / quick-bites brand. Built with HTML, CSS and vanilla JavaScript, with GSAP + ScrollTrigger for scroll-driven motion.
Included
Cinematic hero and editorial typography
Scroll-driven coffee-pour visual sequence
Ingredient storytelling section
Filterable menu: coffee, bites & burgers, sweet things
Demo cart drawer with add/remove and subtotal
Responsive mobile navigation and layout
Reduced-motion accessibility fallback
Deploy to Cloudflare Pages
Create a GitHub repository, for example bawarchi-website.
Upload index.html, styles.css, script.js and this README to the repository root.
In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
Select your repository.
Framework preset: None.
Build command: leave blank.
Build output directory: / (or . if the dashboard requests a relative path).
Deploy.
You can also test locally by opening index.html in a browser. For best results, use a local static server.
Important before real launch
Menu prices and product copy are demo content. Replace them with approved details.
Images are remotely loaded from Unsplash image URLs; replace with your own licensed food photography for production.
The cart is front-end demo only. It does not save orders or accept payments.
Connect a real backend, secure admin authentication, database, payment gateway, shipping and order notifications before taking customer orders.
Replace the placeholder contact email and add real address, phone, social links, business policies and food/allergen information.
GSAP is loaded from a CDN; internet access is needed for the animation library and Google Fonts.
Customisation
Product data and prices: index.html product cards and script.js products object.
Colours and layout: CSS variables at the top of styles.css.
Coffee scroll sequence: .pour-section in index.html and ScrollTrigger animations near the end of script.js.
