# Derrick's Dev Blog

Author: Derrick Mugisha
Live site: https://week12-nextjs-blog.onrender.com
Video: ADD LINK

## Run locally
    npm install
    npm run dev                  # http://localhost:3000 (drafts visible)
    npm run build && npm start   # production (drafts hidden)

## Add a post
Create content/posts/my-slug.md. The file name becomes the URL.

| Field | Rule |
|---|---|
| title | at least 5 characters |
| description | 20 to 200 characters |
| date | "YYYY-MM-DD" in quotes |
| tags | 1 or more; lowercase letters, numbers, - |
| cover | optional path starting with / (file in public/) |
| draft | true hides the post in production |

## Route map
| Route | Component | Rendering |
|---|---|---|
| / | Server | Static |
| /blog | Server | Dynamic (reads searchParams) |
| /blog/[slug] | Server | SSG |
| /tags | Server | Static |
| /tags/[tag] | Server | SSG |
| /about | Server | Static |
| /contact | Server page, client form, Server Action | Static page |
| /sitemap.xml, /robots.txt, /feed.xml | Server | Static |

## Client components
| File | Why it runs in the browser |
|---|---|
| NavLinks.tsx | usePathname for the active link |
| ThemeToggle.tsx | click handler and localStorage |
| CopyButton.tsx | clipboard |
| ShareButton.tsx | Web Share API |
| ContactForm.tsx | useActionState (form still submits without JS) |
| error.tsx | Next.js requires error boundaries to be client components |

## SEO checklist
- [x] Title template
- [x] generateMetadata with Open Graph per post
- [x] sitemap.xml
- [x] robots.txt
- [x] RSS feed at /feed.xml

## Lighthouse scores
Add screenshots for the home page and one post.

## Next.js vs Vite React: what changed for me
Write 5 to 8 sentences in your own words.

## Image credits
List any image you did not create.
