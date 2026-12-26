const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Kersy's Dev Blog",
  author: "Kersy Merissa",
  description: "Notes from my frontend development journey.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  github: "https://github.com/kersy-merissa",
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE",
};
