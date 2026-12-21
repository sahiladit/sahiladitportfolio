# Sahil Adit portfolio

This is the complete static project. No earlier ZIP, patches, npm install or build step is needed.

## Preview on Mac
Open Terminal in this folder and run

    python3 -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000/ in a browser. Use Control+C to stop the server. Full-text search needs HTTP.

## Deploy
Keep a backup of any unpublished changes. Copy the contents of this folder into your existing Vercel-connected repository with index.html at the project root. Keep your .git folder. Review the changes, commit and push to the production branch. For a new Vercel project use the Other preset and serve the root directory without a build command. Enable Web Analytics in Vercel for tracking. The analytics script runs on the homepage, blog and article.

## Write another article
Copy feature-drift.html under a new filename. Replace the content, byline, metadata, canonical URL, social image and JSON-LD, including the actual publication date. Remove the lab aside if the new article has no simulation. Add an entry in blogs.html, update its Blog metadata and add the URL to sitemap.xml and feed.xml. Search uses the archive entries automatically.

## Search
Canonical URLs target https://www.sahiladit.space/. After deployment, submit https://www.sahiladit.space/sitemap.xml in Google Search Console.
