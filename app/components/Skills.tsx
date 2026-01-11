'use client';

import { useEffect, useState } from 'react';

const skills = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'Next.js', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', level: 92, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  { name: 'MongoDB', level: 78, category: 'database' },
  { name: 'PostgreSQL', level: 82, category: 'database' },
  { name: 'AWS', level: 75, category: 'devops' },
  { name: 'Docker', level: 70, category: 'devops' },
  { name: 'Figma', level: 85, category: 'design' },
  { name: 'GraphQL', level: 80, category: 'backend' },
];

const categories = ['all', 'frontend', 'backend', 'database', 'devops', 'design'];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [animatedLevels, setAnimatedLevels] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedLevels(skills.map((skill) => skill.level));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const filteredSkills =
    activeCategory === 'all' ? skills : skills.filter((skill) => skill.category === activeCategory);

  return (
    <div className='py-20 bg-gray-50 dark:bg-gray-800/50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl font-bold mb-4'>Skills & Expertise</h2>
          <p className='text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto'>
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Category Filter */}
        <div className='flex flex-wrap justify-center gap-4 mb-12'>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className='grid md:grid-cols-2 gap-8'>
          {filteredSkills.map((skill) => (
            <div key={skill.name} className='bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md'>
              <div className='flex justify-between items-center mb-2'>
                <span className='font-semibold text-lg'>{skill.name}</span>
                <span className='text-primary font-bold'>
                  {animatedLevels[skills.indexOf(skill)] || 0}%
                </span>
              </div>
              <div className='h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden'>
                <div
                  className='h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out'
                  style={{ width: `${animatedLevels[skills.indexOf(skill)] || 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className='mt-16 grid md:grid-cols-3 gap-8'>
          <div className='text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
            <div className='text-4xl font-bold text-primary mb-2'>50+</div>
            <div className='text-gray-600 dark:text-gray-400'>Projects Completed</div>
          </div>
          <div className='text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
            <div className='text-4xl font-bold text-primary mb-2'>5+</div>
            <div className='text-gray-600 dark:text-gray-400'>Years Experience</div>
          </div>
          <div className='text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md'>
            <div className='text-4xl font-bold text-primary mb-2'>30+</div>
            <div className='text-gray-600 dark:text-gray-400'>Happy Clients</div>
          </div>
        </div>
      </div>
    </div>
  );
}
