const profile = {
  name: 'Karan Bhatt',
  role: 'CS & AI Developer',
  location: 'Jalandhar, IN',
  cityFull: 'Jalandhar, Punjab, India',
  hometown: 'Haldwani, Uttarakhand',
  institution: 'NIT Jalandhar',
  email: 'karanbhatt160608@gmail.com',
  phone: '+91 9286436153',
  phoneHref: '+919286436153',
  summary:
    'Computer Science undergraduate at NIT Jalandhar with strong foundations in Data Structures, Algorithms, Object-Oriented Design, and problem solving. Built full-stack and AI applications using C++, Java, Python, JavaScript, Node.js, and Flutter. Solved 700+ LeetCode problems and actively participate in competitive programming.',
  stats: [
    ['700+', 'LeetCode Problems Solved'],
    ['1610', 'LeetCode Contest Rating'],
    ['1391', 'Codeforces Rating'],
    ['8.76', 'B.Tech CSE CGPA / 10'],
  ],
  education: [
    {
      period: '2025 – 2029',
      school: 'Dr. B.R. Ambedkar National Institute of Technology Jalandhar',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      location: 'Jalandhar, Punjab',
      score: 'CGPA: 8.76 / 10',
    },
    {
      period: '2025',
      school: 'Ever Green Sr. Sec. School',
      degree: 'Senior Secondary (Class XII)',
      location: 'Haldwani, Uttarakhand',
      score: 'Percentage: 96.6%',
    },
    {
      period: '2023',
      school: 'Ever Green Sr. Sec. School',
      degree: 'Secondary (Class X)',
      location: 'Haldwani, Uttarakhand',
      score: 'Percentage: 97.4%',
    },
  ],
  skills: [
    ['Languages', ['C', 'C++', 'Java', 'Python', 'JavaScript', 'Dart', 'Rust']],
    [
      'CS Fundamentals',
      [
        'Data Structures & Algorithms',
        'Object-Oriented Design',
        'DBMS',
        'Problem Solving',
        'Debugging & Troubleshooting',
      ],
    ],
    [
      'Scripting & Development',
      ['Python', 'JavaScript', 'REST APIs', 'Node.js', 'Express.js', 'Flutter'],
    ],
    ['Databases', ['MySQL', 'Firebase Firestore']],
    [
      'Machine Learning',
      [
        'Scikit-learn',
        'NumPy',
        'Pandas',
        'Matplotlib',
        'OpenCV',
        'TensorFlow',
        'PyTorch',
        'Astropy',
        'Lightkurve',
      ],
    ],
    ['Developer Tools', ['Git', 'GitHub', 'VS Code']],
  ],
  achievements: [
    {
      tag: '01',
      title: '1st Place — Coding Comp',
      subtitle: 'NIT Jalandhar · Rs. 1,000 Cash Prize',
      detail: 'Winner, College Coding Competition, NIT Jalandhar — Awarded a cash prize of Rs. 1,000.',
    },
    {
      tag: '02',
      title: '2nd Place — 6-Hr Hackathon',
      subtitle: 'NIT Jalandhar · Rs. 2,000 Cash Prize',
      detail: 'Second Place, 6-Hour Team Hackathon, NIT Jalandhar — Awarded a cash prize of Rs. 2,000.',
    },
    {
      tag: '03',
      title: '700+ LeetCode Solved',
      subtitle: 'Rating: 1610',
      detail:
        'Solved 700+ Data Structures and Algorithms problems on LeetCode and achieved a contest rating of 1610.',
    },
    {
      tag: '04',
      title: 'Codeforces Rating 1391',
      subtitle: 'Competitive Programming',
      detail: 'Achieved a Codeforces rating of 1391 through active participation in competitive programming.',
    },
  ],
  handles: ['GitHub', 'LinkedIn', 'LeetCode', 'Codeforces'],
}

const projects = [
  {
    id: 'campus',
    title: 'VibeU',
    fullTitle: 'VibeU — Campus Social Networking Platform',
    liveUrl: 'https://valentine-544b0.web.app/',
    year: 2025,
    role: 'Full-Stack Mobile Application',
    surface: '#ff542f',
    color: '#14110f',
    alt: 'Geometric network illustration for VibeU campus social networking app showing interconnected student nodes, chat messages, and audio waveforms.',
    media: 'Flutter · Dart · Node.js · Express.js · MySQL · Firebase',
    stack: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'MySQL', 'Firebase'],
    lead: 'VibeU brings campus chat, calling, posts, and mini-games together.',
    brief:
      'Built and deployed VibeU, a complete social networking experience tailored for campus life—combining friend requests, real-time chat, voice calling, feeds, and built-in mini-games in one application.',
    heading: 'Hybrid REST & real-time backbone',
    story:
      'Structured data such as user profiles, posts, and friend connections flow through RESTful APIs built with Node.js, Express.js, and MySQL, while Firebase services power secure authentication and low-latency real-time communication.',
    caption: 'VibeU system architecture — Flutter client, REST API, and Firebase real-time layer',
    detail:
      'Designed a responsive Flutter interface with clean profile management and secure authentication flows so every feature feels cohesive across screen sizes.',
    bullets: [
      'Developed and deployed VibeU, a full-stack campus social networking application with friend requests, real-time chat, voice calling, posts, and mini-games.',
      'Built RESTful APIs using Node.js, Express.js, and MySQL, integrating Firebase services for authentication and real-time communication.',
      'Designed a responsive Flutter interface with secure authentication and profile management.',
    ],
  },
  {
    id: 'diarization',
    title: 'Diarization',
    fullTitle: 'AI Speaker Diarization',
    year: 2026,
    role: 'Deep Learning',
    surface: '#1039a5',
    color: '#ddff65',
    alt: 'Geometric waveform illustration for AI Speaker Diarization separating overlapping two-speaker speech into distinct color-coded streams.',
    media: 'Python · PyTorch',
    stack: ['Python', 'PyTorch'],
    lead: 'Separating overlapping two-speaker conversations into clear individual audio streams.',
    brief:
      'Multi-speaker recordings blur voices together whenever people talk in turn or overlap. This deep learning system identifies who is speaking and isolates each voice into its own audio track.',
    heading: 'Who spoke when, cleanly split',
    story:
      'Built with Python and PyTorch, the pipeline applies speaker diarization techniques to distinguish speaker characteristics and reconstruct separate speech streams from a single mixed recording.',
    caption: 'Visual representation — mixed waveform segmented into two isolated speaker streams',
    detail:
      'Focuses on reliable speaker identification and speech separation to make raw conversational audio easier to analyze, transcribe, or process downstream.',
    bullets: [
      'Built a deep learning system to separate two-speaker conversations into individual audio streams.',
      'Applied speaker diarization techniques for accurate speaker identification and speech separation.',
    ],
  },
  {
    id: 'exoplanet',
    title: 'Exoplanet',
    fullTitle: 'AI-Based Exoplanet Detection',
    year: 2026,
    role: 'Machine Learning',
    surface: '#ffda36',
    color: '#14110f',
    alt: 'Geometric astronomy poster for AI-Based Exoplanet Detection showing a star, an orbiting planet, and a NASA TESS transit light-curve dip.',
    media: 'Python · Scikit-learn · NumPy · Pandas · Astropy · Lightkurve',
    stack: ['Python', 'Scikit-learn', 'NumPy', 'Pandas', 'Astropy', 'Lightkurve'],
    lead: 'Detecting distant worlds inside NASA TESS light-curve time series.',
    brief:
      'When an exoplanet crosses in front of its host star, brightness dips slightly on a repeating schedule. This project turns raw NASA TESS observations into structured signals for automated classification.',
    heading: 'From raw telescope flux to transit signals',
    story:
      'Using Astropy and Lightkurve for astronomical data handling alongside NumPy and Pandas, the pipeline preprocesses light curves, extracts informative features, and trains Scikit-learn classification models to flag potential transit candidates.',
    caption: 'Transit light-curve diagram — periodic stellar brightness dips caused by planetary crossing',
    detail:
      'Combines domain-specific scientific Python tooling with classical machine learning workflows to sift through noisy stellar brightness measurements.',
    bullets: [
      'Developed a machine learning pipeline to detect exoplanets using NASA TESS light-curve data.',
      'Performed preprocessing, feature extraction, and trained classification models to identify potential exoplanet transit signals.',
    ],
  },
  {
    id: 'signify',
    title: 'Speech to Sign',
    fullTitle: 'Speech-to-Sign Language Conversion',
    year: 2026,
    role: 'Artificial Intelligence',
    surface: '#f7f5ee',
    color: '#151515',
    alt: 'Minimal editorial poster for Speech-to-Sign Language Conversion illustrating sound waves mapping into geometric hand-sign symbols.',
    media: 'Python · TensorFlow · OpenCV',
    stack: ['Python', 'TensorFlow', 'OpenCV'],
    lead: 'Real-time spoken language translation into accessible sign language representations.',
    brief:
      'Communication gaps affect millions of hearing-impaired individuals every day. This AI-powered application bridges speech and visual signing by translating spoken input into sign language representations.',
    heading: 'Built for real-time accessibility',
    story:
      'Combining speech recognition with deep learning models in TensorFlow and visual processing via OpenCV, the application maps recognized spoken phrases into clear visual sign outputs designed for live use.',
    caption: 'Pipeline concept — spoken input captured, recognized, and rendered as visual sign sequences',
    detail:
      'Engineered with accessibility at the center, streamlining the path from microphone audio to understandable visual sign language cues.',
    bullets: [
      'Developed an AI-powered application to convert spoken language into sign language representations.',
      'Implemented speech recognition and deep learning techniques for real-time translation.',
      'Designed the solution to improve accessibility for hearing-impaired users.',
    ],
  },
]

const stories = {
  campus: {
    ink: '#ff492c',
    plate: '#151513',
    question: 'How do REST APIs and real-time events work together?',
    note: 'VibeU handles two distinct workloads: structured relational records (profiles, posts, friend graphs) and instant updates (live chat messages, call signaling, mini-game states). Splitting responsibilities keeps the backend clean.',
    draft: 'Architecture & modules',
    process:
      'The mobile client is written in Flutter and Dart for smooth cross-platform rendering. Persistent data lives in MySQL behind Express.js REST endpoints, while Firebase handles authentication and real-time communication streams.',
    trial: 'Core system layers',
    options: [
      ['Flutter UI', 'Responsive screens for profiles, posts, friend requests, chat, and mini-games.'],
      ['Node + MySQL', 'Express.js RESTful APIs managing relational entities and structured queries.'],
      ['Firebase Sync', 'Authentication and real-time messaging backbone powering instant updates.'],
    ],
    challenge: 'One campus app uniting social posts, real-time chat, voice calls, and games.',
    lab: 'Explore the topology',
    instruction:
      'Switch between architecture views or adjust the active-node density slider to inspect how VibeU clients route between the REST API and Firebase real-time layer.',
    object: 'Production stack',
    application:
      'Every component behind VibeU—Flutter, Dart, Node.js, Express.js, MySQL, and Firebase—plays a clear, decoupled role from authentication to live interaction.',
    lesson:
      'Separating relational state from real-time transport made adding features like voice calling and mini-games straightforward without bloating core APIs.',
    caption: 'Interactive architectural diagram of VibeU',
  },
  diarization: {
    ink: '#b2ffa8',
    plate: '#103ba2',
    question: 'How do you untangle two voices in one recording?',
    note: 'Single-channel conversational audio mixes both speakers into one waveform. Speaker diarization models learn distinct acoustic signatures so each segment can be attributed and separated cleanly.',
    draft: 'Two-stream pipeline',
    process:
      'Using Python and PyTorch, the system ingests a mixed two-speaker recording, identifies speaker traits across time frames, and splits the conversation into individual audio streams.',
    trial: 'Pipeline stages',
    options: [
      ['Mixed Signal', 'Two speakers sharing one waveform with alternating turns and overlap regions.'],
      ['Speaker ID', 'Deep learning model clusters and tags acoustic representations per speaker.'],
      ['Isolated Tracks', 'Reconstructed output streams assigning each voice to its own channel.'],
    ],
    challenge: 'Cleanly identifying who is speaking and separating overlapping dialogue.',
    lab: 'Separate the streams',
    instruction:
      'Toggle between the mixed waveform, separated tracks, and timeline labels. Slide the separation control to pull Speaker A and Speaker B apart.',
    object: 'Deep learning core',
    application:
      'Built entirely around Python and PyTorch so model training, inference, and audio tensor operations stay tightly integrated.',
    lesson:
      'Focusing first on clear two-speaker separation creates a solid foundation for meeting transcription, indexing, and conversational analytics.',
    caption: 'Speaker diarization waveform separation diagram',
  },
  exoplanet: {
    ink: '#ffcc23',
    plate: '#ed4921',
    question: 'How do algorithms spot a planet light-years away?',
    note: 'NASA TESS records the brightness of stars over time. A faint, repeating U-shaped dip in flux can signal an orbiting exoplanet temporarily blocking a fraction of starlight.',
    draft: 'Data-to-classification workflow',
    process:
      'Raw light-curve files are loaded and cleaned with Astropy and Lightkurve. NumPy and Pandas structure the time series for feature extraction before Scikit-learn classifiers flag candidate transits.',
    trial: 'ML pipeline stages',
    options: [
      ['Light Curve', 'Raw stellar brightness measurements collected by NASA TESS over time.'],
      ['Preprocessing', 'Cleaning noise and extracting transit-sensitive features using Astropy and Lightkurve.'],
      ['Classification', 'Scikit-learn models trained to score and surface potential exoplanet signals.'],
    ],
    challenge: 'Finding subtle periodic brightness dips inside real astronomical time-series data.',
    lab: 'Bend the transit dip',
    instruction:
      'Switch between raw scatter and folded transit curves. Adjust the planet size slider to visualize how a larger orbiting body deepens the brightness dip.',
    object: 'Scientific Python stack',
    application:
      'Combines astronomy-native packages (Astropy, Lightkurve) with standard data science tools (NumPy, Pandas, Scikit-learn) inside a reproducible Python pipeline.',
    lesson:
      'Good preprocessing and domain-aware feature extraction matter just as much as classifier choice when working with telescope light curves.',
    caption: 'NASA TESS exoplanet transit light-curve visualization',
  },
  signify: {
    ink: '#ff492c',
    plate: '#1a1a19',
    question: 'How can spoken words become instant visual signs?',
    note: 'Accessibility tools only help when they stay fast and legible. Converting speech to sign language requires capturing live audio, recognizing the spoken words accurately, and presenting clear visual representations.',
    draft: 'End-to-end translation flow',
    process:
      'Built with Python, TensorFlow, and OpenCV, the application links speech recognition with deep learning classification and visual rendering so hearing-impaired users can follow spoken language in real time.',
    trial: 'System components',
    options: [
      ['Audio Input', 'Captures spoken language and prepares audio frames for recognition.'],
      ['Deep Learning', 'Speech recognition and TensorFlow models translate words into sign tokens.'],
      ['Visual Output', 'OpenCV renders clear sign language representations for immediate comprehension.'],
    ],
    challenge: 'Translating live speech into accessible visual sign cues with minimal friction.',
    lab: 'Step through the flow',
    instruction:
      'Choose a sample phrase and step across the four translation stages to inspect how speech becomes structured visual sign output.',
    object: 'Accessibility focus',
    application:
      'Designed specifically to support hearing-impaired users by pairing AI-based recognition with straightforward visual presentation.',
    lesson:
      'Keeping the translation pipeline modular makes it easier to swap recognition models or expand the supported sign vocabulary over time.',
    caption: 'Speech-to-sign language conversion pipeline diagram',
  },
}
