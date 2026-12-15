import HeroSection from '../components/HeroSection';
import AboutEducationSection from '../components/AboutEducationSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectsSection from '../components/ProjectsSection';
import ProjectsIndexSection from '../components/ProjectsIndexSection';
import GithubContributionsSection from '../components/GithubContributionsSection';
import SkillsSection from '../components/SkillsSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactFooter from '../components/ContactFooter';
import PageSection from '../components/PageSection';
import SectionRail from '../components/SectionRail';

export default function HomePage({
  data,
  onOpenResume,
  onOpenChat,
  onPreviewDoc,
  onSelectProject,
}) {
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
      <PageSection>
        <AboutEducationSection profile={data.profile} />
      </PageSection>
      <PageSection>
        <ExperienceSection experiences={data.experiences} onPreviewDoc={onPreviewDoc} />
      </PageSection>
      <PageSection>
        <ProjectsSection projects={data.projects} onSelectProject={onSelectProject} />
      </PageSection>
      <PageSection>
        <ProjectsIndexSection projects={data.projects} onSelectProject={onSelectProject} />
      </PageSection>
      <PageSection>
        <GithubContributionsSection githubStats={data.githubStats} />
      </PageSection>
      <PageSection>
        <SkillsSection profile={data.profile} />
      </PageSection>
      <PageSection>
        <CertificationsSection certifications={data.certifications} onPreviewDoc={onPreviewDoc} />
      </PageSection>
      <PageSection>
        <ContactFooter profile={data.profile} onOpenChat={onOpenChat} />
      </PageSection>
    </main>
  );
}
