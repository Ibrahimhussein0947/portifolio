import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-gray-900 text-white py-12'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
          <div className='mb-8 md:mb-0'>
            <a href='#home' className='text-2xl font-bold text-white'>
              Ibrahim Hussein
            </a>
            <p className='mt-2 text-gray-400'>Full Stack Developer & UI/UX Designer</p>
          </div>

          <div className='flex space-x-6 mb-8 md:mb-0'>
            <a
              href='https://github.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-gray-400 hover:text-white transition-colors'
              aria-label='GitHub'
            >
              <Github className='w-6 h-6' />
            </a>
            <a
              href='https://linkedin.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-gray-400 hover:text-white transition-colors'
              aria-label='LinkedIn'
            >
              <Linkedin className='w-6 h-6' />
            </a>
            <a
              href='https://twitter.com'
              target='_blank'
              rel='noopener noreferrer'
              className='text-gray-400 hover:text-white transition-colors'
              aria-label='Twitter'
            >
              <Twitter className='w-6 h-6' />
            </a>
          </div>

          <div className='text-center md:text-right'>
            <p className='text-gray-400'>&copy; {currentYear} Ibrahim Hussein. All rights reserved.</p>
            <p className='text-gray-500 text-sm mt-2'>Built with Next.js & Tailwind CSS</p>
          </div>
        </div>

        <div className='mt-12 pt-8 border-t border-gray-800 text-center'>
          <p className='text-gray-500'>Open to new opportunities and interesting projects</p>
        </div>
      </div>
    </footer>
  );
}
