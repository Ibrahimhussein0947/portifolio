import { Code, Palette, Rocket } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable and scalable code following best practices',
  },
  {
    icon: Palette,
    title: 'Beautiful Design',
    description: 'Creating visually appealing and user-friendly interfaces',
  },
  {
    icon: Rocket,
    title: 'Fast Performance',
    description: 'Optimizing for speed and smooth user experience',
  },
];

export default function About() {
  return (
    <div className='py-20 bg-gray-50 dark:bg-gray-800/50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl font-bold mb-4'>About Me</h2>
          <p className='text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto'>
            With over 2 years of experience in web development, I specialize in creating modern web
            applications that are both beautiful and functional.
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <div>
            <div className='space-y-6'>
              <h3 className='text-2xl font-semibold'>My Journey</h3>
              <p className='text-gray-600 dark:text-gray-400'>
                I started my career as a frontend developer and gradually expanded my skills to
                become a full-stack developer. I&apos;ve worked with startups and large
                corporations, delivering high-quality solutions that solve real-world problems.
              </p>
              <p className='text-gray-600 dark:text-gray-400'>
                My passion lies in creating digital experiences that are not only visually stunning
                but also highly functional and accessible to all users.
              </p>
            </div>

            <div className='mt-8 grid grid-cols-3 gap-4'>
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className='text-center p-4 rounded-lg bg-white dark:bg-gray-800 shadow-md'
                  >
                    <div className='inline-flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-primary/10 text-primary'>
                      <Icon className='w-6 h-6' />
                    </div>
                    <h4 className='font-semibold mb-2'>{feature.title}</h4>
                  </div>
                );
              })}
            </div>
          </div>

          <div className='relative'>
            <div className='bg-gradient-to-br from-primary to-accent p-1 rounded-2xl'>
              <div className='bg-white dark:bg-gray-900 rounded-2xl p-8'>
                <h3 className='text-2xl font-semibold mb-6'>My Skills Include</h3>
                <div className='space-y-4'>
                  {[
                    'React & Next.js',
                    'TypeScript',
                    'Node.js',
                    'Tailwind CSS',
                    'UI/UX Design',
                    'GraphQL',
                    'AWS & DevOps',
                    'Testing',
                  ].map((skill) => (
                    <div key={skill} className='flex items-center'>
                      <div className='w-3 h-3 rounded-full bg-primary mr-3' />
                      <span className='text-gray-700 dark:text-gray-300'>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
