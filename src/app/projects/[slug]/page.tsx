import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  ExternalLinkIcon,
} from "@/components/colorful-icons";
import { GithubIcon } from "@/components/social-icons";
import { projects } from "@/data/projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ProjectDetailsProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetails({ params }: ProjectDetailsProps) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 pt-12 pb-20 px-6 md:px-12 lg:px-20 max-w-6xl mx-auto w-full">
        <Button
          asChild
          variant="ghost"
          className="inline-flex items-center gap-2 text-on-surface-variant hover:text-white transition-colors mb-8 group -ml-3"
        >
          <Link href="/#projects" className="flex items-center gap-2">
            <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
        </Button>

        <div className="space-y-10">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.role && (
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-primary/10 text-primary font-medium"
                >
                  {project.role}
                </Badge>
              )}
              {project.scope && (
                <Badge
                  variant="outline"
                  className="border-white/15 bg-white/[0.04] text-on-surface-variant font-normal"
                >
                  {project.scope}
                </Badge>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface tracking-tight">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-on-surface-variant leading-relaxed max-w-3xl">
              {project.shortDescription}
            </p>
          </header>

          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-surface-container-high w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-on-surface">Overview</h2>
                <p className="text-on-surface-variant leading-relaxed text-base">
                  {project.description}
                </p>
              </section>

              {project.highlights && project.highlights.length > 0 && (
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-on-surface">Key Features</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-on-surface-variant leading-relaxed"
                      >
                        <CheckCircle2Icon className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-on-surface">Challenges Solved</h2>
                <ul className="list-disc list-inside space-y-2 text-on-surface-variant leading-relaxed">
                  {project.challenges.map((challenge, index) => (
                    <li key={index}>{challenge}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-2xl font-bold text-on-surface">Future Improvements</h2>
                <ul className="list-disc list-inside space-y-2 text-on-surface-variant leading-relaxed">
                  {project.futurePlans.map((plan, index) => (
                    <li key={index}>{plan}</li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6">
              <Card className="p-6 rounded-2xl border border-white/10 bg-surface-container-high/50 space-y-6 shadow-none lg:sticky lg:top-28">
                <div>
                  <h3 className="text-lg font-semibold text-on-surface mb-4">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="px-3 py-1 bg-white/[0.04] border-white/15 rounded-full text-xs text-on-surface-variant font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div className="space-y-3">
                  <Button
                    asChild
                    className="w-full electric-blue-btn h-11 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Live Project
                      <ExternalLinkIcon className="w-4 h-4" />
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-11 rounded-xl border-white/20 bg-white/[0.04] text-on-surface hover:bg-white/10 hover:border-primary/40 hover:text-white transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <a
                      href={project.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.githubServer ? "GitHub Client Repo" : "GitHub Repo"}
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </Button>

                  {project.githubServer && (
                    <Button
                      asChild
                      variant="outline"
                      className="w-full h-11 rounded-xl border-white/20 bg-white/[0.04] text-on-surface hover:bg-white/10 hover:border-primary/40 hover:text-white transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <a
                        href={project.githubServer}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub Server Repo
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
