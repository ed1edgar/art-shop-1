'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';
import ProjectCard from '@/components/ProjectCard';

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
  createdAt: string;
  updatedAt: string;
  authorId: string;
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

const ProjectsPage: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = React.useState<boolean>(false);
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [searchTerm, setSearchTerm] = React.useState<string>('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [selectedArtType, setSelectedArtType] = React.useState<string>('all');

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects?published=true');
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
        setLoading(false);
      }
    };

  React.useEffect(() => {
    fetchProjects();
    
    // Set up an event listener for project updates
    const handleProjectUpdate = () => {
      console.log('Projects updated, refreshing...');
      fetchProjects();
    };
    
    // Add event listener
    window.addEventListener('projectUpdate', handleProjectUpdate);
    
    // Cleanup
    return () => {
      window.removeEventListener('projectUpdate', handleProjectUpdate);
    };
  }, []);

  // Filter projects based on search term, category, and art type
  React.useEffect(() => {
    let filtered = projects;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.tech && project.tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    // Filter by art type
    if (selectedArtType !== 'all') {
      filtered = filtered.filter(project => getArtType(project) === selectedArtType);
    }

    setFilteredProjects(filtered);
  }, [projects, searchTerm, selectedCategory, selectedArtType]);

  // Get unique categories for filter
  const categories = ['all', ...new Set(projects.map(project => project.category))];
  const artTypes = ['all', 'virtual', 'physical'];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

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
    if (!tech) return 'N/A';
    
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
    <div className="font-sans min-h-screen relative">
      {/* Green Grainy Background */}
      <div className="fixed inset-0 z-0 green-grainy-bg"></div>
      
      <div className="relative z-10">
        <Navbar isScrolled={isScrolled} onNavigate={() => {}} isPortfolioPage={false} />
        
        <main className="pt-20">
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center relative text-white">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">All Projects</span>
              </h1>
              
              {/* Filter and Search Board */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-4 mb-6">
                {/* Search Bar */}
                <div className="mb-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-3 py-2 pl-10 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                    />
                    <svg
                      className="absolute left-3 top-2.5 h-4 w-4 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Filter Tabs */}
                <div className="space-y-3">
                  {/* Category Filter */}
                  <div>
                    <h3 className="text-white font-medium mb-2 text-sm">Category</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                            selectedCategory === category
                              ? 'bg-yellow-400 text-gray-900'
                              : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                          }`}
                        >
                          {category === 'all' ? 'All Categories' : category.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Art Type Filter */}
                  <div>
                    <h3 className="text-white font-medium mb-2 text-sm">Art Type</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {artTypes.map((artType) => (
                        <button
                          key={artType}
                          onClick={() => setSelectedArtType(artType)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                            selectedArtType === artType
                              ? 'bg-orange-400 text-gray-900'
                              : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
                          }`}
                        >
                          {artType === 'all' ? 'All Types' : artType === 'virtual' ? 'Virtual Art' : 'Physical Art'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Filters Display */}
                {(searchTerm || selectedCategory !== 'all' || selectedArtType !== 'all') && (
                  <div className="mt-4 pt-3 border-t border-white border-opacity-20">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-xs">
                        Showing {filteredProjects.length} of {projects.length} projects
                      </span>
                      <button
                        onClick={() => {
                          setSearchTerm('');
                          setSelectedCategory('all');
                          setSelectedArtType('all');
                        }}
                        className="text-yellow-400 hover:text-yellow-300 text-xs font-medium"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {loading ? (
                <div className="text-center text-white">
                  <p>Loading projects...</p>
                </div>
              ) : (
                <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6">
                  {filteredProjects.map((project: Project) => (
                    <div key={project.id} className="break-inside-avoid mb-6">
                      <ProjectCard 
                        title={project.title}
                        category={project.category}
                        description={project.description}
                        demoLink={project.demoLink || '#'}
                        sourceLink={project.sourceLink || '#'}
                        tech={getDesignTypeLabel(project.tech || '')}
                        categoryColor={getCategoryColor(project.category)}
                        image={project.media[0]?.filePath || '/pexels-francesco-ungaro-673648.jpg'}
                        artType={getArtType(project)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
        
        <Footer />
        <BackToTopButton showBackToTop={showBackToTop} onClick={scrollToTop} />
      </div>
    </div>
  );
};

export default ProjectsPage;
