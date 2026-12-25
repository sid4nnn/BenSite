import fluxBanner from '../../assets/fluxbanner.png';
import motionQrIcon from '../../assets/motion-qr.svg';
import sentinelIcon from '../../assets/sentinalbanner.png';
import kbetIcon from '../../assets/kbeticon.png';

export type ViewId = 'about' | 'projects' | 'contact';

type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  stack: string;
  assetPath: string;
  hasWordmark?: boolean;
  links: ProjectLink[];
};

export type SocialLink = {
  label: string;
  href: string | null;
};

export const views: ViewId[] = ['about', 'projects', 'contact'];

export const siteContent = {
  ownerName: 'Ben Damti',
  cvUrl: '/Ben-Damti-CV.pdf',
  topLabel: '',
  hero: {
    prefix: 'I’m',
    name: 'Ben',
    suffix: ',',
    subtitle: 'an iOS and full-stack engineer in Tel Aviv.',
  },
  about: {
    kicker: 'About',
    headline: 'I build iOS and web apps with TypeScript.',
    intro:
      'I shipped Flux TV Player on the App Store. Behind the guide you see on screen, my code reads playlists, matches channels to schedules and stores the library on your phone. I also work on computer vision projects, from reading QR codes in moving dots to running face recognition on a Jetson.',
    skills: ['API design', 'Data modeling', 'Performance', 'Prototyping', 'Testing'],
    languages: ['TypeScript', 'JavaScript', 'Python', 'Swift', 'SQL', 'C', 'Java'],
    technologies: ['React Native', 'Expo', 'React', 'Node.js', 'Express', 'Prisma', 'SQLite', 'OpenCV', 'InsightFace'],
    areas: ['iOS development', 'Full-stack web development', 'Media playback', 'Computer vision'],
  },
  projects: [
    {
      title: 'Flux TV Player',
      stack: 'React Native · Expo · SQLite',
      description:
        'An iOS player that turns your playlists into a library of live TV, films and series. Browse the guide to see what’s on now.',
      assetPath: fluxBanner,
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/us/app/flux-tv-player/id6760364318' },
        { label: 'Showcase', href: 'https://github.com/sid4nnn/flux-showcase' },
        { label: 'Site', href: 'https://www.getflux.tv/' },
      ],
    },
    {
      title: 'MotionQR',
      stack: 'Python · OpenCV',
      description:
        'Pause the video and you see random dots. Play it and a QR code appears. The scanner reads it by comparing consecutive frames.',
      assetPath: motionQrIcon,
      links: [
        { label: 'Animation', href: 'https://github.com/TwoThread/MotionQR/blob/main/docs/demo.gif' },
        { label: 'GitHub', href: 'https://github.com/TwoThread/MotionQR' },
      ],
    },
    {
      title: 'Sentinel Eye',
      stack: 'Python · InsightFace · Jetson',
      description:
        'A dual-camera prototype that recognizes faces locally on an NVIDIA Jetson. A web dashboard shows both feeds and device metrics.',
      assetPath: sentinelIcon,
      hasWordmark: true,
      links: [
        { label: 'GitHub', href: 'https://github.com/TwoThread/Sentinel-Eye' },
        { label: 'Dashboard demo', href: 'https://github.com/TwoThread/Sentinel-Eye/blob/main/docs/control-panel.gif' },
      ],
    },
    {
      title: 'KBet',
      stack: 'React · Express · Prisma',
      description:
        'Play blackjack with virtual coins and follow live football scores. A wallet tracks your balance and records each bet.',
      assetPath: kbetIcon,
      hasWordmark: true,
      links: [
        { label: 'GitHub', href: 'https://github.com/sid4nnn/kbet' },
        { label: 'Screenshot', href: 'https://github.com/sid4nnn/kbet/blob/main/docs/blackjack.webp' },
      ],
    },
  ] satisfies Project[],
  contact: {
    heading: 'Let’s talk.',
    intro: 'Reach out through whichever channel is easiest.',
    socialLinks: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-damti-3a2b12207' },
      { label: 'GitHub', href: 'https://github.com/sid4nnn' },
      { label: 'Email', href: 'mailto:hello@bendamti.dev' },
    ] satisfies SocialLink[],
  },
};
