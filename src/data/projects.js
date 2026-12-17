export const projects = [
  {
    slug: 'quiet-presence',
    title: 'Quiet Presence',
    category: 'Portrait',
    type: 'photography',
    year: '2026',
    description: 'An intimate portrait study exploring natural light, stillness and the details that make a person unmistakably themselves.',
    cover: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
    images: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1508214820334-1f0d4e5d6e5b?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85'
    ],
    role: 'Photography · Creative direction'
  },
  {
    slug: 'open-country',
    title: 'Open Country',
    category: 'Landscape',
    type: 'photography',
    year: '2025',
    description: 'A visual pause in the open landscape, built around scale, texture and the changing quality of daylight.',
    cover: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
    images: [
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=85'
    ],
    role: 'Photography · Colour'
  },
  {
    slug: 'after-the-light',
    title: 'After the Light',
    category: 'Editorial',
    type: 'photography',
    year: '2025',
    description: 'A warm editorial story balancing sculptural light, movement and understated styling.',
    cover: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=85',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=85',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85'
    ],
    role: 'Photography · Art direction'
  },
  {
    slug: 'blue-hour',
    title: 'Blue Hour',
    category: 'Colour',
    type: 'colour',
    year: '2026',
    description: 'A restrained cinematic grade using cool shadow detail and warm highlights to give the frame a quiet sense of depth.',
    cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85',
    images: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85'],
    role: 'Colour grading · Look development'
  },
  {
    slug: 'soft-focus',
    title: 'Soft Focus',
    category: 'Portrait',
    type: 'colour',
    year: '2025',
    description: 'A naturalistic portrait finish with gentle contrast, warm skin tones and a soft highlight roll-off.',
    cover: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85',
    images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85'],
    role: 'Colour grading · Colour correction'
  },
  {
    slug: 'the-long-way',
    title: 'The Long Way',
    category: 'Cinematic',
    type: 'colour',
    year: '2025',
    description: 'A cinematic landscape treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85',
    images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85'],
    role: 'Colour grading · Look development'
  }
]

export const photographyProjects = projects.filter(project => project.type === 'photography')
export const colourProjects = projects.filter(project => project.type === 'colour')
