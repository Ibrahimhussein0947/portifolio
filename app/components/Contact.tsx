'use client';

import { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset status after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'ibrahimhussein0947@gmail.com',
      href: 'ibrahimhussein0947@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+251 0947622760',
      href: 'tel:+251 0947622760',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Bale Robe',
      href: '#',
    },
  ];

  return (
    <div className='py-20'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl font-bold mb-4'>Get In Touch</h2>
          <p className='text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto'>
            Have a project in mind? Let&apos;s work together to bring your ideas to life.
          </p>
        </div>

        <div className='grid lg:grid-cols-2 gap-12'>
          {/* Contact Info */}
          <div>
            <div className='space-y-8'>
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.title}
                    href={info.href}
                    className='flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'
                  >
                    <div className='flex-shrink-0'>
                      <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center'>
                        <Icon className='w-6 h-6 text-primary' />
                      </div>
                    </div>
                    <div>
                      <h3 className='font-semibold text-lg mb-1'>{info.title}</h3>
                      <p className='text-gray-600 dark:text-gray-400'>{info.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className='mt-12 p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl'>
              <h3 className='text-2xl font-semibold mb-4'>Let&apos;s Connect</h3>
              <p className='text-gray-600 dark:text-gray-400 mb-6'>
                I&apos;m always open to discussing new opportunities, creative projects, or just
                having a friendly chat about technology.
              </p>
              <p className='text-gray-600 dark:text-gray-400'>Typically respond within 24 hours</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className='bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label htmlFor='name' className='block text-sm font-medium mb-2'>
                    Name *
                  </label>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors'
                    placeholder='Your name'
                  />
                </div>
                <div>
                  <label htmlFor='email' className='block text-sm font-medium mb-2'>
                    Email *
                  </label>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors'
                    placeholder='your@email.com'
                  />
                </div>
              </div>

              <div>
                <label htmlFor='subject' className='block text-sm font-medium mb-2'>
                  Subject *
                </label>
                <input
                  type='text'
                  id='subject'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className='w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors'
                  placeholder='Project inquiry'
                />
              </div>

              <div>
                <label htmlFor='message' className='block text-sm font-medium mb-2'>
                  Message *
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className='w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors resize-none'
                  placeholder='Tell me about your project...'
                />
              </div>

              {submitStatus === 'success' && (
                <div className='p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg'>
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className='p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg'>
                  Something went wrong. Please try again later.
                </div>
              )}

              <button
                type='submit'
                disabled={isSubmitting}
                className='w-full px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className='w-5 h-5' />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
