'use client';
import { useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const projects = [
  {
    title: 'E-commerce Platform',
    description: 'Full-featured online store with cart, checkout, and admin dashboard',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
  {
    title: 'Weather Dashboard',
    description: 'Real-time weather application with location-based forecasts',
    technologies: ['React', 'Chart.js', 'Weather API', 'PWA'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
  {
    title: 'Blog Platform',
    description: 'Modern blogging platform with markdown support and SEO optimization',
    technologies: ['Next.js', 'MDX', 'GraphQL', 'Redis'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
  {
    title: 'Fitness Tracker',
    description: 'Mobile-first fitness tracking application with progress analytics',
    technologies: ['React Native', 'Firebase', 'Chart.js', 'Redux'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
  {
    title: 'AI Chat Assistant',
    description: 'Intelligent chatbot with natural language processing capabilities',
    technologies: ['Python', 'FastAPI', 'React', 'OpenAI'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '/api/placeholder/600/400',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'frontend', 'fullstack', 'mobile', 'ai'];

  return (
    <div className='py-20'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl font-bold mb-4'>Featured Projects</h2>
          <p className='text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto'>
            Here are some of my recent projects that showcase my skills and expertise.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className='flex flex-wrap justify-center gap-4 mb-12'>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === category
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {projects.map((project, index) => (
            <div
              key={project.title}
              className='group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2'
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className='relative h-48 overflow-hidden'>
                <div className='absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20' />
                <div className='absolute inset-0 flex items-center justify-center'>
                  <div className='text-4xl font-bold text-gray-300 opacity-50'>
                    {project.title.charAt(0)}
                  </div>
                </div>
              </div>

              <div className='p-6'>
                <h3 className='text-xl font-bold mb-2'>{project.title}</h3>
                <p className='text-gray-600 dark:text-gray-400 mb-4'>{project.description}</p>

                <div className='flex flex-wrap gap-2 mb-6'>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className='px-3 py-1 text-sm bg-primary/10 text-primary rounded-full'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className='flex gap-4'>
                  <a
                    href={project.github}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors'
                  >
                    <Github className='w-5 h-5' />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors'
                  >
                    <ExternalLink className='w-5 h-5' />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='text-center mt-16'>
          <a
            href='https://github.com'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors'
          >
            <Eye className='w-5 h-5' />
            View All Projects on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
