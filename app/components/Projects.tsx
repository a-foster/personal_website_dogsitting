'use client';

import { useState } from 'react';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      title: 'Kubernetes Platform Automation',
      description: 'End-to-end GitOps platform using ArgoCD for automated Kubernetes deployments. Includes custom Helm charts, automated rollbacks, and self-service capabilities.',
      technologies: ['Kubernetes', 'ArgoCD', 'Helm', 'GitOps'],
      githubUrl: 'https://github.com/yourusername/k8s-platform',
      category: 'Platform',
    },
    {
      title: 'Terraform Infrastructure Modules',
      description: 'Reusable Terraform modules for Azure and AWS infrastructure. Includes AKS clusters, networking, databases, and security configurations with Spacelift integration.',
      technologies: ['Terraform', 'Azure', 'AWS', 'Spacelift'],
      githubUrl: 'https://github.com/yourusername/terraform-modules',
      category: 'Infrastructure',
    },
    {
      title: 'Developer Self-Service Portal',
      description: 'Port.io-based developer portal enabling self-service infrastructure provisioning, runbook execution, and environment management through automated workflows.',
      technologies: ['Port.io', 'Python', 'Terraform', 'API'],
      githubUrl: 'https://github.com/yourusername/devportal',
      category: 'Platform',
    },
    {
      title: 'CI/CD Pipeline Templates',
      description: 'Comprehensive CI/CD pipeline templates for Azure DevOps and GitHub Actions. Includes automated testing, security scanning, and multi-environment deployments.',
      technologies: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Kubernetes'],
      githubUrl: 'https://github.com/yourusername/cicd-templates',
      category: 'DevOps',
    },
    {
      title: 'Cloud Cost Optimization Tool',
      description: 'Automated cost analysis and optimization tool for Azure and AWS. Provides recommendations, unused resource detection, and cost forecasting.',
      technologies: ['Python', 'Azure', 'AWS', 'Lambda'],
      githubUrl: 'https://github.com/yourusername/cost-optimizer',
      category: 'Automation',
    },
    {
      title: 'Infrastructure Monitoring Dashboard',
      description: 'Real-time monitoring dashboard for Kubernetes clusters and cloud infrastructure. Includes alerting, metrics visualization, and incident tracking.',
      technologies: ['Prometheus', 'Grafana', 'Python', 'TypeScript'],
      githubUrl: 'https://github.com/yourusername/monitoring-dashboard',
      category: 'Monitoring',
    },
    {
      title: 'GitOps Workflow Automation',
      description: 'Automated GitOps workflows for infrastructure changes. Includes PR-based deployments, automated validation, and rollback capabilities.',
      technologies: ['GitOps', 'GitHub Actions', 'Terraform', 'ArgoCD'],
      githubUrl: 'https://github.com/yourusername/gitops-automation',
      category: 'DevOps',
    },
    {
      title: 'Disaster Recovery Automation',
      description: 'Automated disaster recovery solution for cloud infrastructure. Includes backup automation, recovery testing, and compliance reporting.',
      technologies: ['Terraform', 'Python', 'Azure', 'AWS'],
      githubUrl: 'https://github.com/yourusername/dr-automation',
      category: 'Infrastructure',
    },
  ];

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text pb-2 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto mb-6"></div>
          <p className="text-dark-text-secondary max-w-2xl mx-auto">
            A showcase of platform engineering and infrastructure automation projects. Click on the cards to view the
            repositories on GitHub.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                filter === category
                  ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-lg shadow-accent-primary/30'
                  : 'bg-dark-elevated border border-dark-border text-dark-text-secondary hover:border-accent-primary hover:text-accent-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <a
              key={index}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-dark-surface/50 backdrop-blur-sm border border-dark-border rounded-2xl p-6 card-hover block"
            >
              {/* Project header */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path>
                  </svg>
                </div>
                <svg
                  className="w-5 h-5 text-dark-text-muted group-hover:text-accent-primary transition-colors duration-200"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>

              {/* Project content */}
              <h3 className="text-xl font-bold text-dark-text-primary mb-2 group-hover:text-accent-primary transition-colors duration-200">
                {project.title}
              </h3>
              <p className="text-dark-text-secondary text-sm mb-4 line-clamp-3">{project.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 bg-dark-elevated/80 border border-dark-border rounded text-xs text-dark-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Note for placeholder projects */}
        <div className="mt-12 text-center">
          <p className="text-dark-text-muted text-sm">
            Note: These are placeholder projects. Update the GitHub URLs in{' '}
            <code className="px-2 py-1 bg-dark-elevated rounded text-accent-primary">
              app/components/Projects.tsx
            </code>{' '}
            with your actual repository links.
          </p>
        </div>
      </div>
    </section>
  );
}
