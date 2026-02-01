'use client';

import React, { useState, useEffect } from 'react';
import { FaGithub } from 'react-icons/fa';
import ProjectCard from './ProjectCard';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  demoLink?: string;
  sourceLink?: string;
  tech?: string;
  isPublished: boolean;
  featured: boolean;
  author: {
    id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    avatar?: string;
  };
  media: Array<{
    id: string;
    filename: string;
    originalName: string;
    filePath: string;
    fileSize: number;
    mimeType: string;
    type: 'IMAGE' | 'VIDEO' | 'DOCUMENT';
    altText?: string;
    caption?: string;
    width?: number;
    height?: number;
    createdAt: string;
    updatedAt: string;
  }>;
  _count: {
    comments: number;
  };
}

const ProjectsSection: React.FC = () => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        const response = await fetch('/api/projects?featured=true&published=true');
        if (response.ok) {
          const data = await response.json();
          // Take only the first 2 featured projects
          setFeaturedProjects(data.slice(0, 2));
        }
      } catch (error) {
        console.error('Error fetching featured projects:', error);
        // Fallback to empty array if API fails
        setFeaturedProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'FULL_STACK': 'bg-blue-100 text-blue-800',
      'SAAS': 'bg-green-100 text-green-800',
      'MOBILE_APP': 'bg-purple-100 text-purple-800',
      'DASHBOARD': 'bg-red-100 text-red-800',
      'WEB_APP': 'bg-yellow-100 text-yellow-800',
      'CMS': 'bg-indigo-100 text-indigo-800',
      'DIGITAL_ART': 'bg-pink-100 text-pink-800',
      'PHOTOGRAPHY': 'bg-gray-100 text-gray-800',
      'DESIGN': 'bg-orange-100 text-orange-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getArtType = (project: Project) => {
    // Determine art type based on category and tech field
    const artCategories = ['DIGITAL_ART', 'PHOTOGRAPHY', 'DESIGN'];
    const physicalDesignTypes = ['painting', 'sculpture', 'collage', 'installation'];
    const virtualDesignTypes = ['digital_art', 'photography', 'illustration', 'mixed_media'];
    
    if (artCategories.includes(project.category)) {
      if (project.tech) {
        const designType = project.tech.toLowerCase();
        if (virtualDesignTypes.includes(designType)) {
          return 'virtual';
        } else if (physicalDesignTypes.includes(designType)) {
          return 'physical';
        }
      }
      // Default for art categories
      return project.category === 'DIGITAL_ART' ? 'virtual' : 'physical';
    }
    
    return 'physical'; // Default for non-art categories
  };

  const getDesignTypeLabel = (tech: string) => {
    if (!tech) return 'Art Piece';
    
    const designTypeLabels: Record<string, string> = {
      'painting': 'Painting',
      'sculpture': 'Sculpture',
      'photography': 'Photography',
      'digital_art': 'Digital Art',
      'illustration': 'Illustration',
      'mixed_media': 'Mixed Media',
      'print': 'Print',
      'drawing': 'Drawing',
      'collage': 'Collage',
      'installation': 'Installation',
    };
    
    return designTypeLabels[tech.toLowerCase()] || tech;
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">Featured Art Pieces</span>
        </h2>
        
        {loading ? (
          <div className="text-center">
            <p className="text-gray-600">Loading featured art...</p>
          </div>
        ) : featuredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                description={project.description}
                demoLink={project.demoLink || '#'}
                sourceLink={project.sourceLink || '#'}
                tech={getDesignTypeLabel(project.tech || '')}
                categoryColor={getCategoryColor(project.category)}
                image={project.media[0]?.filePath || '/pexels-fiona-murray-537687299-17789974.jpg'}
                artType={getArtType(project)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-gray-600 mb-8">No featured art pieces available yet. Check back soon!</p>
          </div>
        )}
        
        <div className="text-center mt-12">
          <a href="/projects" className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-700">
            <FaGithub className="mr-2" /> View All Art Pieces
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
