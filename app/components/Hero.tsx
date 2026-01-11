'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Mail, Github, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Mail, href: 'mailto:john@example.com', label: 'Email' },
];

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className='relative min-h-screen flex items-center justify-center overflow-hidden'>
      {/* Background Pattern */}
      <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5' />

      {/* Animated Circles */}
      <div className='absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob' />
      <div className='absolute top-40 right-10 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000' />
      <div className='absolute bottom-20 left-1/2 w-72 h-72 bg-secondary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000' />

      <div className='container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className='text-5xl md:text-7xl font-bold mb-6'>
            Hi, I&apos;m <span className='text-primary'>Ibrahim Hussein</span>
          </h1>
          <h2 className='text-2xl md:text-3xl font-semibold mb-8 text-gray-600 dark:text-gray-300'>
            Full Stack Developer & UI/UX Designer
          </h2>
          <p className='text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12'>
            I create beautiful, functional web experiences with modern technologies. Passionate
            about clean code and user-centered design.
          </p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center mb-16'>
            <a
              href='#projects'
              className='px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl'
            >
              View My Work
            </a>
            <a
              href='#contact'
              className='px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors'
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className='flex justify-center space-x-6 mb-12'>
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:text-primary hover:scale-110 transition-all duration-300'
                  aria-label={link.label}
                >
                  <Icon className='w-6 h-6' />
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href='#about'
          className='absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce'
          aria-label='Scroll to about section'
        >
          <ChevronDown className='w-8 h-8 text-gray-400' />
        </a>
      </div>
    </div>
  );
}
