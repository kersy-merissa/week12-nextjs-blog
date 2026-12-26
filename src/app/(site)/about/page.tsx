import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `About ${site.author}.` };

const skills = ["HTML and CSS", "JavaScript and TypeScript", "React", "Next.js", "Git"];

export default function AboutPage() {
  return (
    <div className="max-w-prose leading-7">
      <h1 className="text-3xl font-bold">About me</h1>
      <p className="mt-4">Write your story here: why you started programming and what you want to build.</p>
      <h2 className="mt-8 text-xl font-bold">Skills</h2>
      <ul className="mt-2 list-disc pl-6">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <h2 className="mt-8 text-xl font-bold">Links</h2>
      <ul className="mt-2 list-disc pl-6">
        <li><a href={site.github} className="underline">GitHub</a></li>
        <li><a href={site.linkedin} className="underline">LinkedIn</a></li>
        <li><a href="/cv.pdf" download className="underline">Download my CV (PDF)</a></li>
      </ul>
    </div>
  );
}
