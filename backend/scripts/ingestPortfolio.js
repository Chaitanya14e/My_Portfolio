import fs from 'fs/promises';
import path from 'path';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { connectDB } from '../src/config/db.js';
import { cloudinary, uploadToCloudinary } from '../src/config/cloudinary.js';
import { PortfolioProfile } from '../src/models/PortfolioProfile.js';
import { Experience } from '../src/models/Experience.js';
import { Project } from '../src/models/Project.js';
import { Certification } from '../src/models/Certification.js';
import { GithubStats } from '../src/models/GithubStats.js';
import { fetchAndEnrichGithubProjects, fetchGithubStatsAndCalendar } from '../src/services/githubService.js';
import { indexPortfolioChunks } from '../src/services/weaviateService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const FILES_DIR = path.join(ROOT_DIR, 'Files');
const CERTS_DIR = path.join(ROOT_DIR, 'Certifications');

function buildPreviewUrl(uploadResult) {
  if (uploadResult.format === 'pdf') {
    return uploadResult.secureUrl
      .replace('/image/upload/', '/image/upload/pg_1,dpr_2.0,q_auto,f_png/')
      .replace(/\.pdf$/i, '.png');
  }
  return uploadResult.secureUrl;
}

async function verifyUrl(url) {
  const res = await fetch(url, { method: 'HEAD' });
  return res.status;
}

async function uploadAndVerify(filePath, folder, publicId) {
  const result = await uploadToCloudinary(filePath, {
    folder,
    public_id: publicId,
    resourceType: 'image', // Ensures Cloudinary generates renderable PNG previews for PDFs & images
  });
  const previewUrl = buildPreviewUrl(result);
  const previewStatus = await verifyUrl(previewUrl);
  const rawStatus = await verifyUrl(result.secureUrl);

  if (previewStatus !== 200) {
    throw new Error(`Preview URL returned HTTP ${previewStatus} for ${filePath}`);
  }

  return {
    ...result,
    previewUrl,
    rawAccessible: rawStatus === 200,
  };
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log('1. Connecting to MongoDB...');
  await connectDB();

  // Cleanup test upload if present
  try {
    await cloudinary.uploader.destroy('chaitanya-portfolio/test/resume_test');
  } catch {}

  const filesToDelete = [];

  // 2. Upload Files/ assets to Cloudinary
  console.log('2. Uploading Files/ documents to Cloudinary...');
  const resumePath = path.join(FILES_DIR, 'Chaitanya_Arora_Resume.pdf');
  const flyrankCertPath = path.join(
    FILES_DIR,
    'flyrank-certificate-of-completion-backend-ai-engineering-ddde936b-ad0a-4d7a-a203-560875838d6c.pdf'
  );
  const flyrankRecPath = path.join(
    FILES_DIR,
    'flyrank-recommendation-letter-ddde936b-ad0a-4d7a-a203-560875838d6c.pdf'
  );
  const roboticOfferPath = path.join(
    FILES_DIR,
    'Chaitanya Arora letter Robotic sir E (1).pdf'
  );

  let resumeUpload = null;
  if (await fileExists(resumePath)) {
    resumeUpload = await uploadAndVerify(resumePath, 'chaitanya-portfolio/documents', 'chaitanya_arora_resume');
    console.log('   Uploaded Resume:', resumeUpload.previewUrl, 'rawAccessible:', resumeUpload.rawAccessible);
    filesToDelete.push(resumePath);
  }

  let flyrankCertUpload = null;
  if (await fileExists(flyrankCertPath)) {
    flyrankCertUpload = await uploadAndVerify(
      flyrankCertPath,
      'chaitanya-portfolio/experience',
      'flyrank_certificate_completion'
    );
    console.log('   Uploaded FlyRank Certificate:', flyrankCertUpload.previewUrl);
    filesToDelete.push(flyrankCertPath);
  }

  let flyrankRecUpload = null;
  if (await fileExists(flyrankRecPath)) {
    flyrankRecUpload = await uploadAndVerify(
      flyrankRecPath,
      'chaitanya-portfolio/experience',
      'flyrank_recommendation_letter'
    );
    console.log('   Uploaded FlyRank Recommendation:', flyrankRecUpload.previewUrl);
    filesToDelete.push(flyrankRecPath);
  }

  let roboticOfferUpload = null;
  if (await fileExists(roboticOfferPath)) {
    roboticOfferUpload = await uploadAndVerify(
      roboticOfferPath,
      'chaitanya-portfolio/experience',
      'robotic_sir_offer_letter'
    );
    console.log('   Uploaded Robotic Sir Offer Letter:', roboticOfferUpload.previewUrl);
    filesToDelete.push(roboticOfferPath);
  }

  // 3. Upload Certifications/ assets to Cloudinary
  console.log('3. Uploading Certifications/ assets to Cloudinary...');
  const certDefinitions = [
    {
      file: 'Credentials - chaitanyaarora-3347 _ Microsoft Learn.pdf',
      slug: 'microsoft-applied-skills-copilot',
      publicId: 'cert_microsoft_copilot',
      title: 'Microsoft Applied Skills: Accelerate AI-assisted development by using GitHub Copilot',
      issuer: 'Microsoft',
      category: 'Cloud & Copilot',
      issuedDate: 'December 10, 2026',
      credentialId: '22903C9610BC9C2C',
      verifyUrl:
        'https://learn.microsoft.com/en-us/users/chaitanyaarora-3347/credentials/applied-skill/accelerate-app-development-by-using-github-copilot',
      summary:
        'Verified Microsoft Applied Skills credential demonstrating AI-assisted software engineering workflows with GitHub Copilot.',
      skills: ['GitHub Copilot', 'AI-Assisted Development', 'Prompt Engineering'],
      order: 1,
    },
    {
      file: 'My Learning _ NVIDIA.pdf',
      slug: 'nvidia-fundamentals-deep-learning',
      publicId: 'cert_nvidia_deep_learning',
      title: 'Fundamentals of Deep Learning (Certificate of Competency)',
      issuer: 'NVIDIA Deep Learning Institute',
      category: 'AI & Deep Learning',
      issuedDate: 'January 23, 2026',
      credentialId: 'Si2zxHknQVGjS-A8Fy-dkA',
      verifyUrl: 'https://learn.nvidia.com/certificates?id=Si2zxHknQVGjS-A8Fy-dkA',
      summary:
        'Awarded by NVIDIA DLI for demonstrating practical competence in training and deploying deep neural networks and computer vision models.',
      skills: ['Deep Learning', 'Neural Networks', 'PyTorch', 'Computer Vision'],
      order: 2,
    },
    {
      file: 'certificate-ff2w9bsknhxy-1792682274.pdf',
      slug: 'anthropic-ai-fluency',
      publicId: 'cert_anthropic_ai_fluency',
      title: 'AI Fluency: Framework & Foundations',
      issuer: 'Anthropic (with UCC, Ringling, HEA)',
      category: 'AI & Deep Learning',
      issuedDate: '2026',
      credentialId: 'ff2w9bsknhxy-1792682274',
      verifyUrl: '',
      summary:
        'Completed Anthropic foundational curriculum on responsible AI fluency, LLM interaction frameworks, and practical system design.',
      skills: ['LLMs', 'AI Fluency', 'Prompt Design', 'AI Safety'],
      order: 3,
    },
    {
      file: 'WhatsApp Image 2026-12-11 at 17.31.47.jpeg',
      slug: 'sih-internal-hackathon-winner-2026',
      publicId: 'cert_sih_internal_winner_2026',
      title: 'Smart India Hackathon (SIH) 2026 — Internal Hackathon Winner',
      issuer: 'Amity School of Engineering and Technology, Amity University',
      category: 'Hackathon',
      issuedDate: '2026',
      credentialId: '',
      verifyUrl: '',
      summary:
        'Winner of the SIH Internal Hackathon 2026 at Amity University, Uttar Pradesh, qualifying for the next round of Smart India Hackathon 2026.',
      skills: ['Hackathon', 'Rapid Prototyping', 'Problem Solving', 'Team Leadership'],
      order: 4,
    },
    {
      file: 'image.png',
      slug: 'algoverse-2025-hackwithindia',
      publicId: 'cert_algoverse_2025',
      title: 'Algoverse 2025 Hackathon — Participation',
      issuer: 'HackWithIndia & IGDTUW',
      category: 'Hackathon',
      issuedDate: '2025',
      credentialId: '',
      verifyUrl: '',
      summary:
        'Participated in Algoverse 2025, an intensive collegiate hackathon organized by HackWithIndia at IGDTUW.',
      skills: ['Full-Stack Engineering', 'Hackathon', 'Collaboration'],
      order: 5,
    },
    {
      file: 'image (1).png',
      slug: 'be10x-ai-tools-workshop',
      publicId: 'cert_be10x_workshop',
      title: 'AI Tools & ChatGPT Workshop',
      issuer: 'be10x',
      category: 'Workshop',
      issuedDate: 'June 28, 2026',
      credentialId: '',
      verifyUrl: '',
      summary:
        'Completed hands-on workshop covering AI-assisted data analysis, rapid debugging, and workflow automation.',
      skills: ['AI Tools', 'Productivity', 'Workflow Automation'],
      order: 6,
    },
  ];

  const savedCerts = [];
  for (const def of certDefinitions) {
    const fullPath = path.join(CERTS_DIR, def.file);
    let uploadData = null;
    if (await fileExists(fullPath)) {
      uploadData = await uploadAndVerify(fullPath, 'chaitanya-portfolio/certifications', def.publicId);
      console.log(`   Uploaded ${def.slug}: ${uploadData.previewUrl}`);
      filesToDelete.push(fullPath);
    }

    const existing = await Certification.findOne({ slug: def.slug }).lean();
    const certDoc = await Certification.findOneAndUpdate(
      { slug: def.slug },
      {
        slug: def.slug,
        title: def.title,
        issuer: def.issuer,
        category: def.category,
        issuedDate: def.issuedDate,
        credentialId: def.credentialId,
        verifyUrl: def.verifyUrl,
        summary: def.summary,
        skills: def.skills,
        cloudinaryUrl: uploadData?.secureUrl || existing?.cloudinaryUrl || '',
        previewUrl: uploadData?.previewUrl || existing?.previewUrl || '',
        publicId: uploadData?.publicId || existing?.publicId || '',
        order: def.order,
      },
      { upsert: true, new: true }
    );
    savedCerts.push(certDoc);
  }

  // 4. Save PortfolioProfile to MongoDB
  console.log('4. Saving PortfolioProfile to MongoDB...');
  const existingProfile = await PortfolioProfile.findOne({ slug: 'main' }).lean();
  const profileDoc = await PortfolioProfile.findOneAndUpdate(
    { slug: 'main' },
    {
      slug: 'main',
      name: 'Chaitanya Arora',
      roleHeadline: 'Backend AI Engineer & Full-Stack Builder',
      tagline:
        'Designing retrieval-grounded AI agents, low-latency backend architectures, and production-ready web systems.',
      summary:
        'Backend AI Engineering enthusiast and B.Tech Computer Science student at Amity University, Noida (CGPA 8.72/10) with hands-on industry experience across FastAPI, Node.js, Express.js, React, LangGraph, RAG pipelines, and Computer Vision. Focused on shipping scalable REST APIs, LLM systems, and verifiable engineering.',
      aboutStory: [
        "I'm a B.Tech Computer Science Engineering student at Amity University, Noida (2024–2028) maintaining an 8.72 CGPA, building at the intersection of backend systems, retrieval-augmented AI, and full-stack products.",
        'Across internships as a Backend AI Engineer at FlyRank AI and Web Dev Mentor at Robotic Sir, I have designed structured API contracts, agentic retrieval pipelines, and student-ready engineering workflows.',
        'Whether implementing an HNSW vector database from scratch in Java 17 or wiring YOLOv8 + BiGRU attention models for CCTV anomaly detection, I care deeply about latency, clarity, and systems that work reliably in production.',
      ],
      location: 'New Delhi, India',
      availability: 'Open to Backend AI Engineering, LLM Systems & Full-Stack Internships',
      contact: {
        email: 'chaitanyaarora2006@gmail.com',
        phone: '+91-9599758527',
        github: 'https://github.com/Chaitanya14e',
        linkedin: 'https://www.linkedin.com/in/chaitanya-arora-rs/',
      },
      resume: {
        cloudinaryUrl: resumeUpload?.secureUrl || existingProfile?.resume?.cloudinaryUrl || '',
        previewUrl: resumeUpload?.previewUrl || existingProfile?.resume?.previewUrl || '',
        publicId: resumeUpload?.publicId || existingProfile?.resume?.publicId || '',
        updatedAt: new Date(),
      },
      education: [
        {
          institution: 'Amity University, Noida',
          degree: 'B.Tech in Computer Science Engineering',
          period: '2024 – 2028',
          grade: 'CGPA: 8.72 / 10 (4th Semester)',
          highlights: [
            'Smart India Hackathon (SIH) 2026 Internal Hackathon Winner',
            'Smart India Hackathon (SIH) 2025 Internal Finalist',
            'Active builder across Cyber Cup 5.0 & Algoverse HackWithIndia',
          ],
        },
        {
          institution: 'CBSE Senior Secondary (Class XII)',
          degree: 'Senior Secondary School Certificate',
          period: '2024',
          grade: '82.4%',
          highlights: ['Science & Mathematics'],
        },
        {
          institution: 'CBSE Secondary (Class X)',
          degree: 'Secondary School Certificate',
          period: '2022',
          grade: '86%',
          highlights: ['Foundation in Mathematics & Computing'],
        },
      ],
      skills: [
        {
          category: 'AI, LLM & Retrieval',
          items: [
            'LangChain',
            'LangGraph',
            'Agentic AI',
            'RAG Pipelines',
            'Weaviate',
            'Groq API',
            'Prompt Engineering',
            'Model Context Protocol (MCP)',
            'PyTorch',
            'YOLOv8',
            'EfficientNet-B0',
          ],
        },
        {
          category: 'Backend & APIs',
          items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT Auth', 'Rate Limiting'],
        },
        {
          category: 'Languages',
          items: ['Python', 'Java 17', 'JavaScript', 'TypeScript', 'C', 'C++'],
        },
        {
          category: 'Frontend & Motion',
          items: ['React.js', 'Tailwind CSS', 'React Router', 'Framer Motion', 'HTML5', 'CSS3'],
        },
        {
          category: 'Databases & Cloud',
          items: ['MongoDB', 'MySQL', 'Weaviate Vector DB', 'Cloudinary'],
        },
        {
          category: 'Tools & CS Core',
          items: ['Git', 'GitHub', 'Postman', 'Linux', 'VS Code', 'Data Structures & Algorithms', 'OOP', 'Deep Learning'],
        },
      ],
      achievements: [
        'Smart India Hackathon (SIH) 2026 — Internal Hackathon Winner (Amity School of Engineering & Technology)',
        'Smart India Hackathon (SIH) 2025 — Internal Finalist',
        'Cyber Cup 5.0 (Amity University) — Participant',
        'AlgoVerse 2025 HackWithIndia (IGDTUW) — Participant',
        'Microsoft Applied Skills: GitHub Copilot AI-Assisted Development',
        'NVIDIA Deep Learning Institute: Fundamentals of Deep Learning',
      ],
      areasOfInterest: [
        'Backend AI Engineering',
        'Agentic AI & LangGraph',
        'Vector Databases & RAG',
        'Distributed APIs',
        'Deep Learning & Computer Vision',
        'Full-Stack Systems',
      ],
    },
    { upsert: true, new: true }
  );

  // 5. Save Experience to MongoDB
  console.log('5. Saving Experience records to MongoDB...');
  const existingFlyrank = await Experience.findOne({ slug: 'flyrank-backend-ai-intern' }).lean();
  const expFlyrank = await Experience.findOneAndUpdate(
    { slug: 'flyrank-backend-ai-intern' },
    {
      slug: 'flyrank-backend-ai-intern',
      role: 'Backend AI Engineer Intern',
      company: 'FlyRank AI',
      workMode: 'Remote',
      durationLabel: '3 Months',
      period: 'July 2026 – September 2026',
      order: 1,
      summary:
        'Completed the FlyRank AI Backend AI Engineering Internship Program (July 1 – September 22, 2026), engineering production-style API contracts, grounded retrieval workflows, and LLM evaluation pipelines.',
      highlights: [
        'Designed and implemented structured API contracts, task prompting, retrieval & grounding, and evaluation operations.',
        'Built and shipped the culminating "Embeddable Widget & Lead-Capture Platform" reviewed and accepted by the lead track mentor.',
        'Earned both a verified Certificate of Completion and an official CEO Recommendation Letter from Founder & CEO Alen Malkoc.',
      ],
      culminatingProject: 'Embeddable Widget & Lead-Capture Platform',
      supervisor: 'Arijana Ibrović (Director of Internship Program) & Alen Malkoc (Founder & CEO)',
      technologies: ['Python', 'FastAPI', 'LLMs', 'RAG', 'Prompt Engineering', 'API Contracts', 'Evaluation'],
      documents: [
        {
          title: 'Certificate of Completion — Backend AI Engineering',
          kind: 'certificate',
          cloudinaryUrl: flyrankCertUpload?.secureUrl || existingFlyrank?.documents?.[0]?.cloudinaryUrl || '',
          previewUrl: flyrankCertUpload?.previewUrl || existingFlyrank?.documents?.[0]?.previewUrl || '',
          publicId: flyrankCertUpload?.publicId || existingFlyrank?.documents?.[0]?.publicId || '',
          verifyUrl: 'https://internship.flyrank.ai/verify?id=FR-D11-F37A6-8BE91',
          credentialId: 'FR-D11-F37A6-8BE91',
        },
        {
          title: 'CEO Recommendation Letter — FlyRank AI',
          kind: 'recommendation',
          cloudinaryUrl: flyrankRecUpload?.secureUrl || existingFlyrank?.documents?.[1]?.cloudinaryUrl || '',
          previewUrl: flyrankRecUpload?.previewUrl || existingFlyrank?.documents?.[1]?.previewUrl || '',
          publicId: flyrankRecUpload?.publicId || existingFlyrank?.documents?.[1]?.publicId || '',
          verifyUrl: 'https://internship.flyrank.ai/verify?id=FR-D10-F55E9-DD6F7',
          credentialId: 'FR-D10-F55E9-DD6F7',
        },
      ],
      notes: '',
    },
    { upsert: true, new: true }
  );

  const existingRobotic = await Experience.findOne({ slug: 'robotic-sir-web-dev-mentor' }).lean();
  const expRoboticSir = await Experience.findOneAndUpdate(
    { slug: 'robotic-sir-web-dev-mentor' },
    {
      slug: 'robotic-sir-web-dev-mentor',
      role: 'Web Dev Mentor & Website Manager',
      company: 'Robotic Sir',
      workMode: 'Laxmi Nagar, Delhi',
      durationLabel: '6 Months',
      period: 'January 2026 – June 2026',
      order: 2,
      summary:
        'Mentored learners in modern full-stack web development, managed web systems at Robotic Sir AI India Pvt. Ltd., and collaborated on internal TypeScript CRM frontend engineering.',
      highlights: [
        'Guided students through React.js, JavaScript, REST APIs, and full-stack project architecture over a 6-month tenure.',
        'Managed website development tasks and conducted live debugging & code review sessions.',
        'Contributed to the Robotic Sir CRM frontend in TypeScript for operational student & lead management.',
      ],
      culminatingProject: 'Robotic Sir CRM Frontend & Web Mentorship Curriculum',
      supervisor: 'Piyush Bafna Jain (Founder & CEO, Robotic Sir AI India Pvt. Ltd.)',
      technologies: ['React.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Node.js', 'Git'],
      documents: [
        {
          title: 'Internship Offer Letter — Robotic Sir AI India Pvt. Ltd.',
          kind: 'offer_letter',
          cloudinaryUrl: roboticOfferUpload?.secureUrl || existingRobotic?.documents?.[0]?.cloudinaryUrl || '',
          previewUrl: roboticOfferUpload?.previewUrl || existingRobotic?.documents?.[0]?.previewUrl || '',
          publicId: roboticOfferUpload?.publicId || existingRobotic?.documents?.[0]?.publicId || '',
          verifyUrl: 'https://roboticsir.in',
          credentialId: 'Issued: 10 January 2026',
        },
      ],
      notes: '',
    },
    { upsert: true, new: true }
  );

  // 6. Fetch & Enrich GitHub Projects via Groq + Save GitHub Stats
  console.log('6. Fetching GitHub repositories & enriching with Groq LLM...');
  const [projects, ghStats] = await Promise.all([
    fetchAndEnrichGithubProjects(),
    fetchGithubStatsAndCalendar(),
  ]);

  const syncedRepoNames = projects.map((p) => p.repoName);
  await Project.deleteMany({ repoName: { $nin: syncedRepoNames } });
  for (const proj of projects) {
    await Project.findOneAndUpdate({ repoName: proj.repoName }, proj, { upsert: true, new: true });
  }
  await GithubStats.findOneAndUpdate({ username: ghStats.username }, ghStats, { upsert: true, new: true });
  console.log(`   Saved ${projects.length} GitHub projects and ${ghStats.totalContributions} contributions.`);

  // 7. Index everything into Weaviate for RAG Chatbot
  console.log('7. Indexing portfolio knowledge chunks into Weaviate...');
  const chunks = [
    {
      section: 'Bio & Summary',
      title: 'About Chaitanya Arora',
      content: `${profileDoc.name} — ${profileDoc.roleHeadline} based in ${profileDoc.location}. ${profileDoc.summary} ${profileDoc.aboutStory.join(' ')} Contact: Email ${profileDoc.contact.email}, Phone ${profileDoc.contact.phone}, GitHub ${profileDoc.contact.github}, LinkedIn ${profileDoc.contact.linkedin}.`,
      sourceUrl: profileDoc.contact.github,
    },
    {
      section: 'Education',
      title: 'Education & Academic Record',
      content: profileDoc.education.map((e) => `${e.degree} at ${e.institution} (${e.period}) — ${e.grade}. ${e.highlights.join('. ')}`).join(' | '),
      sourceUrl: '',
    },
    {
      section: 'Skills',
      title: 'Technical Skills & Stack',
      content: profileDoc.skills.map((s) => `${s.category}: ${s.items.join(', ')}`).join(' | '),
      sourceUrl: '',
    },
    {
      section: 'Achievements',
      title: 'Hackathons & Achievements',
      content: profileDoc.achievements.join(' | '),
      sourceUrl: '',
    },
    ...[expFlyrank, expRoboticSir].map((ex) => ({
      section: 'Experience',
      title: `${ex.role} at ${ex.company}`,
      content: `${ex.role} at ${ex.company} (${ex.period}, ${ex.durationLabel}, ${ex.workMode}). ${ex.summary} Highlights: ${ex.highlights.join(' ')} Tech: ${ex.technologies.join(', ')}.`,
      sourceUrl: ex.documents?.[0]?.verifyUrl || '',
    })),
    ...projects.map((p) => ({
      section: 'Projects',
      title: `${p.curatedTitle} (${p.repoName})`,
      content: `${p.curatedTitle} — ${p.tagline} ${p.description} Highlights: ${p.architectureHighlights.join(' ')} Category: ${p.category}. Tech Stack: ${p.techStack.join(', ')}.`,
      sourceUrl: p.githubUrl,
    })),
    ...savedCerts.map((c) => ({
      section: 'Certifications',
      title: c.title,
      content: `${c.title} issued by ${c.issuer} (${c.issuedDate}). ${c.summary} Credential ID: ${c.credentialId || 'N/A'}. Skills: ${c.skills.join(', ')}.`,
      sourceUrl: c.verifyUrl || c.previewUrl || '',
    })),
    {
      section: 'GitHub',
      title: 'GitHub Contributions & Activity',
      content: `GitHub user ${ghStats.username} with ${ghStats.publicRepos} public repositories, ${ghStats.totalContributions} contributions over the past year, longest streak of ${ghStats.longestStreak} days, and top languages: ${ghStats.topLanguages.map((l) => `${l.name} (${l.percentage}%)`).join(', ')}.`,
      sourceUrl: ghStats.profileUrl,
    },
  ];

  try {
    const indexedCount = await indexPortfolioChunks(chunks);
    console.log(`   Indexed ${indexedCount} chunks into Weaviate.`);
  } catch (err) {
    console.warn('   Weaviate indexing skipped (sandbox paused/unreachable):', err.message);
  }

  // 8. Delete processed local files from Files/ and Certifications/ per Note #4
  console.log('8. Cleaning up ingested local files from Files/ and Certifications/...');
  for (const filePath of filesToDelete) {
    try {
      await fs.unlink(filePath);
      console.log(`   Deleted: ${path.relative(ROOT_DIR, filePath)}`);
    } catch (err) {
      console.warn(`   Could not delete ${filePath}:`, err.message);
    }
  }

  console.log('INGESTION COMPLETE!');
  await mongoose.disconnect();
  process.exit(0);
}

main().catch(async (err) => {
  console.error('INGESTION FAILED:', err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
