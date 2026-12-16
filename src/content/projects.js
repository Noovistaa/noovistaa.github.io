// ─────────────────────────────────────────────────────────────
//  PROJECTS: shown on the Projects page (and on Home if featured).
//
//  To add a project: copy one block { ... }, paste it, and edit it.
//    slug      short unique id used in the link, lowercase-with-dashes
//    category  becomes a filter tab automatically (e.g. 'Hardware', 'Software')
//    image     optional. Put a file in public/images/projects/ and write
//              'images/projects/your-file.jpg'. With no image, a generated
//              circuit/code illustration is shown instead.
//    featured  true = also shown on the Home page (up to 3)
// ─────────────────────────────────────────────────────────────

export const projectsHeader = {
  eyebrow: 'Projects',
  title: 'Work that ships.',
  subtitle: 'Software, hardware and AI work we have designed and built. Click any project for the full story.',
}

export const projects = [
  {
    slug: 'precision-motion-control',
    title: 'Precision Motion Control',
    category: 'Robotics',
    year: '', // add the year when you know it
    featured: true,
    image: '', // e.g. 'images/projects/your-file.jpg' (a photo replaces the illustration)
    summary: 'A control system built for precise, stable movement in robotic and automated machines.',
    challenge:
      'Moving machines constantly deal with outside disturbances, sensor noise and changing loads. Holding an exact position and moving smoothly along a path takes fast, carefully tuned control that reacts in real time.',
    solution:
      'A complete control system: sensor fusion that combines motion and position data; tuned control loops for stable movement; firmware running on the embedded controller; and an operator dashboard for sending commands and watching live telemetry.',
    results: [
      'Stable, accurate position hold',
      'Smooth, precise movement along set paths',
      'Fast response to operator commands',
      'Live telemetry for monitoring and tuning',
    ],
    tech: ['Embedded systems', 'Sensor fusion', 'Control systems', 'Telemetry'],
  },
]
