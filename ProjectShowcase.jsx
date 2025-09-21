import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProjectShowcase = ({ projects, onViewProject, onAddProject }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filterOptions = [
    { value: 'all', label: 'All Projects' },
    { value: 'completed', label: 'Completed' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'featured', label: 'Featured' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'in-progress': return 'text-warning bg-warning/10';
      case 'featured': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const filteredProjects = projects?.filter(project => {
    if (filter === 'all') return true;
    return project?.status === filter;
  });

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">Project Showcase</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Document your learning journey with portfolio pieces
          </p>
        </div>
        <button
          onClick={onAddProject}
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium rounded-lg transition-colors flex items-center space-x-2"
        >
          <Icon name="Plus" size={16} />
          <span>Add Project</span>
        </button>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map(option => (
            <button
              key={option?.value}
              onClick={() => setFilter(option?.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                filter === option?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface hover:bg-surface-hover text-foreground'
              }`}
            >
              {option?.label}
            </button>
          ))}
        </div>
        
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e?.target?.value)}
          className="px-3 py-1.5 bg-surface border border-border rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {sortOptions?.map(option => (
            <option key={option?.value} value={option?.value}>
              {option?.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects?.map(project => (
          <div
            key={project?.id}
            className="bg-surface border border-border rounded-lg overflow-hidden hover:shadow-elevated transition-all duration-300 group cursor-pointer"
            onClick={() => onViewProject(project)}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={project?.thumbnail}
                alt={project?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project?.status)}`}>
                  {project?.status?.charAt(0)?.toUpperCase() + project?.status?.slice(1)}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                  {project?.title}
                </h4>
              </div>
            </div>

            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {project?.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-3">
                {project?.technologies?.slice(0, 3)?.map((tech, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md"
                  >
                    {tech}
                  </span>
                ))}
                {project?.technologies?.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-md">
                    +{project?.technologies?.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span className="text-xs font-medium text-foreground">{project?.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={14} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{project?.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={14} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{project?.comments}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {project?.githubUrl && (
                    <a
                      href={project?.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 hover:bg-surface-hover rounded-md transition-colors"
                      onClick={(e) => e?.stopPropagation()}
                    >
                      <Icon name="Github" size={16} className="text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                  {project?.liveUrl && (
                    <a
                      href={project?.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 hover:bg-surface-hover rounded-md transition-colors"
                      onClick={(e) => e?.stopPropagation()}
                    >
                      <Icon name="ExternalLink" size={16} className="text-muted-foreground hover:text-foreground" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredProjects?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FolderOpen" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-foreground mb-2">No Projects Found</h4>
          <p className="text-sm text-muted-foreground mb-4">
            {filter === 'all' 
              ? "Start building your portfolio by adding your first project"
              : `No ${filter} projects found. Try a different filter.`
            }
          </p>
          <button
            onClick={onAddProject}
            className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium rounded-lg transition-colors"
          >
            Add Your First Project
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectShowcase;