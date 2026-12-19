const image = (number) => `/images/hero-${String(number).padStart(2, '0')}.jpeg`

export const projects = [
  {
    slug: 'blue-hour',
    title: 'Trip to Morroco',
    category: 'Cinematic',
    type: 'color',
    year: '2026',
    description: 'A restrained cinematic grade using cool shadow detail and warm highlights to give the frame a quiet sense of depth.',
    cover: image(1),
    role: 'Tutaevproduction'
  },
  {
    slug: 'Extra Fly',
    title: 'Extra Fly',
    category: 'Natural color',
    type: 'color',
    year: '2026',
    description: 'A naturalistic finish with gentle contrast, carefully balanced skin tones and a soft highlight roll-off.',
    cover: image(10),
    role: 'Tutaevproduction'
  },
  {
    slug: 'the-long-way',
    title: 'Khrystene Coleman',
    category: 'Cinematic',
    type: 'color',
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: image(20),
    role: 'Yaw Ankara'
  },
  {
    slug: 'Garth de Bruno Austin',
    title: 'Garth de Bruno Austin',
    category: 'Cinematic',
    type: 'color',
    mediaType: 'video',
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: '/images/dv2.mp4',
    role: 'Garth de Bruno Austin'
  },
  {
    slug: 'Garth de Bruno Austinn',
    title: 'Garth de Bruno Austin',
    category: 'Cinematic',
    type: 'color',
    mediaType: image,
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: image(31),
    role: 'Garth de Bruno Austin'
  },
  {
    slug: 'John Brawley',
    title: 'John Brawley',
    category: 'Cinematic',
    type: 'color',
    mediaType: 'video',
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: '/images/dv3.mp4',
    role: 'John Brawley'
  },
    {
    slug: 'Ben Saffer',
    title: 'Ben Saffer',
    category: 'Cinematic',
    type: 'color',
    mediaType: image,
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: image(35),
    role: 'Ben Saffer'
  },
    {
    slug: 'Ben Safferr',
    title: 'Ben Saffer',
    category: 'Cinematic',
    type: 'color',
    mediaType: 'video',
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: '/images/dv4.mp4',
    role: 'Ben Saffer'
  },
  {
    slug: 'Christopher Schlierf',
    title: 'Christopher Schlierf',
    category: 'Cinematic',
    type: 'color',
    mediaType: image,
    year: '2026',
    description: 'A cinematic treatment built on atmosphere, controlled saturation and rich tonal separation.',
    cover: image(32),
    role: 'Christopher Schlierf'
  },




]

export const colorProjects = projects
