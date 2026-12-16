import { ArrowUpRight } from 'lucide-react';
import Modal from './Modal';

export default function ProjectModal({ project, onClose }) {
  return (
    <Modal title={project.curatedTitle} subtitle={project.category} onClose={onClose}>
      <div className="space-y-5 p-4 text-sm leading-relaxed text-slate-300 sm:p-6">
        <p>{project.description || project.tagline}</p>

        {!!project.architectureHighlights?.length && (
          <div className="space-y-2 rounded-xl border border-slate-800 bg-[#080B11] p-4">
            <h3 className="font-medium text-[#E2A856]">Architecture</h3>
            <ul className="list-disc space-y-1 pl-5 marker:text-[#E2A856]">
              {project.architectureHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {(project.techStack || []).map((tech) => (
            <span key={tech} className="rounded-full border border-slate-800 bg-[#080B11] px-3 py-1 text-xs">
              {tech}
            </span>
          ))}
        </div>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E2A856] px-4 py-2.5 text-xs font-semibold text-[#080B11] hover:bg-[#ebb76d]"
          >
            Open repository <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>
    </Modal>
  );
}
