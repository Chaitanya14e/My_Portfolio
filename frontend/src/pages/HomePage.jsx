import HeroSection from '../components/HeroSection';
import AboutEducationSection from '../components/AboutEducationSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectsSection from '../components/ProjectsSection';
import ProjectsIndexSection from '../components/ProjectsIndexSection';
import GithubContributionsSection from '../components/GithubContributionsSection';
import SkillsSection from '../components/SkillsSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactFooter from '../components/ContactFooter';
import SectionRail from '../components/SectionRail';
import { selectFeaturedProjects } from '../lib/featuredProjects';
import { githubProjects } from '../lib/githubProjects';

export default function HomePage({
  data,
  loading,
  onOpenResume,
  onOpenChat,
  onPreviewDoc,
  onSelectProject,
}) {
  const allProjects = githubProjects;
  const featured = selectFeaturedProjects(allProjects);
  const featuredNames = new Set(featured.map((project) => project.repoName));
  const indexProjects = allProjects.filter((project) => !featuredNames.has(project.repoName));

  return (
    <main className="relative">
      <SectionRail />
      <HeroSection
        profile={data.profile}
        githubStats={data.githubStats}
        projectsCount={data.projects?.length || 0}
        onOpenResume={onOpenResume}
        onOpenChat={onOpenChat}
      />
      <AboutEducationSection profile={data.profile} />
      <ExperienceSection experiences={data.experiences} loading={loading} onPreviewDoc={onPreviewDoc} />
      <ProjectsSection featured={featured} projectCount={featured.length + indexProjects.length} onSelectProject={onSelectProject} />
      <ProjectsIndexSection projects={indexProjects} loading={loading} onSelectProject={onSelectProject} />
      <GithubContributionsSection githubStats={data.githubStats} />
      <SkillsSection
        profile={data.profile}
        projects={allProjects}
        experiences={data.experiences}
        onSelectProject={onSelectProject}
      />
      <CertificationsSection certifications={data.certifications} loading={loading} onPreviewDoc={onPreviewDoc} />
      <ContactFooter profile={data.profile} onOpenChat={onOpenChat} />
    </main>
  );
}
