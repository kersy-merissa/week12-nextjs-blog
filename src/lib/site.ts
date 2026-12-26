const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Derrick's Dev Blog",
  author: "Derrick Mugisha",
  description: "Notes from my frontend development journey.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  github: "https://github.com/kersy-merissa",
  linkedin: "https://www.linkedin.com/in/YOUR-PROFILE",
};
