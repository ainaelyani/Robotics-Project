// ============================================================
//  SHARED SITE DATA - each member edits their own entry here.
// ============================================================

export const project = {
  title: 'Frames & Orientation',
  subtitle: 'How does a robot know where it is facing, and where it will end up?',
  course: 'CSC4702 - Semester 1, 2026/2027',
};

// TODO: replace with real names and matric numbers.
export const team = [
  { name: 'Nuraina Elyani Khairul Ashwad', matric: '223230' },
  { name: 'Siti Fatimah Binti Saniy Wong', matric: '223846' },
  { name: 'Qurratun Aina Sakinah', matric: '222698' },
  { name: '[Member 4 name]', matric: '[Matric no.]' },
  { name: '[Member 5 name]', matric: '[Matric no.]' },
  { name: '[Member 6 name]', matric: '[Matric no.]' },
];

// `src` can be:
//   - ''                         -> shows a "video coming soon" placeholder
//   - 'assets/video1.mp4'        -> a local file in public/assets/ (works offline)
//   - 'https://youtu.be/XXXXXXX' -> a YouTube link (unlisted is fine; needs internet)
export const videos = {
  junior: {
    number: 1,
    route: '#/junior',
    level: 'Junior School (ages 13-15)',
    title: 'Which Way Is the Robot Facing?',
    description:
      'A human robot, a paper arrow and a few simple commands. Learn the difference between ' +
      'where a robot is (position) and which way it faces (orientation), with no maths.',
    // TODO: when the video is ready, put it in public/assets/video1.mp4 and set
    // src: 'assets/video1.mp4'. Keep it offline-friendly (local MP4).
    src: '',
  },
  highSchool: {
    number: 2,
    route: '#/high-school',
    level: 'High School / Pre-University',
    title: 'Where Will the Robot End Up?',
    description:
      'An animated video explaining how a robot finds its final position (x, y) after facing an ' +
      'angle θ and moving a distance d, using trigonometry (x = d cos θ, y = d sin θ), with a ' +
      'worked example and a mini challenge.',
    src: 'assets/Robotic Highschool.mp4', // TODO: put the Video 2 link or file path here
  },
  undergraduate: {
    number: 3,
    route: '#/undergraduate',
    level: 'Undergraduate & Professional',
    title: 'Position and Orientation: Rotation Matrices and Reference Frames',
    description: 
    'An educational video explaining robot position and orientation using rotation matrices ' +
    'and reference frames. It covers coordinate transformations, homogeneous transformation ' +
    'matrices, and spatial mapping with real worked examples.',
    src: 'assets/Robotic Undergraduate.mp4', // TODO (Video 3 owner): put your video link or file path here
  },
};
