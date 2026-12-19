const image = (number) => `/images/hero-${String(number).padStart(2, '0')}.jpeg`

export const projects = [
  {
    slug: 'blue-hour',
    title: 'Blue Hour',
    category: 'Cinematic',
    type: 'colour',
    year: '2026',
    description: 'A restrained cinematic grade using cool shadow detail and warm highlights to give the frame a quiet sense of depth.',
    cover: image(13),
    images: [image(13), image(14), image(15), image(16)],
    role: 'Colour grading · Look development'
  },
  {
    slug: 'soft-focus',
    title: 'Soft Focus',
    category: 'Natural colour',
    type: 'colour',
    year: '2025',
    description: 'A naturalistic finish with gentle contrast, carefully balanced skin tones and a soft highlight roll-off.',
    cover: image(17),
    images: [image(17), image(18), image(19), image(20)],
    role: 'Colour grading · Colour correction'
  },
  {
    slug: 'the-long-way',
    title: 'The Long Way',
    category: 'Cinematic',
    type: 'colour',
    year: '2025',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: image(21),
    images: [image(21), image(22), image(23), image(24)],
    role: 'Colour grading · Look development'
  }
]

export const colourProjects = projects
