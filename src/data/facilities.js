export const facilities = [
  {
    id: 'library',
    name: 'Library',
    shortDescription: 'The Central Library is a hub of knowledge with over 95,500 books and digital resources.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800',
    content: {
      about: 'The Central Library of Government College of Engineering, Erode, serves as a primary source for academic and research information. It houses more than 95,500 books and 6,500 titles covering various engineering disciplines.',
      digitalKnowledgeCentre: 'Our Digital Knowledge Centre provides seamless access to internal and external information resources. It is equipped with modern computer systems and high-speed internet for research.',
      rules: [
        'Library is open from 8:30 AM to 7:30 PM on all working days.',
        'Barcode system is implemented for book circulation and user tracking.',
        'Internet access is strictly for academic research and educational purposes.',
        'Registered users must follow the digital library guidelines.',
        'Noise must be kept to a minimum to maintain a study-friendly environment.'
      ],
      resources: [
        { type: 'Mechanical Engineering', volumes: '6269', titles: '3662' },
        { type: 'Electrical & Electronics Engineering', volumes: '5030', titles: '3229' },
        { type: 'Computer Science & Engineering', volumes: '44280', titles: '3355' },
        { type: 'Information Technology', volumes: '3031', titles: '1831' },
        { type: 'Civil Engineering', volumes: '4248', titles: '2432' },
        { type: 'Science & Humanities', volumes: '4492', titles: '3018' },
        { type: 'Automobile Engineering', volumes: '2931', titles: '1587' },
        { type: 'M.E-Computer Science Engineering', volumes: '54', titles: '31' },
        { type: 'M.E-Structural Engineering', volumes: '1174', titles: '624' },
        { type: 'Master of Computer Applications', volumes: '5011', titles: '1941' },
        { type: 'Electronics & Communication Engineering', volumes: '5439', titles: '2581' }
      ],
      eJournals: [
        { discipline: 'Automobile Engineering', publishers: 'Innovative ACR, Pollution Research, Energy and Fuel users Journal, Motor India, Auto car professional, Manufacturing Technology Today' },
        { discipline: 'Electrical & Electronics Engineering', publishers: 'IEEEMA Journal, Ind. Jr. of Power and Valley Development, Electrical India, Jr. of Advanced Research in EEE, Signals and Telecommunication Journal, Translation of Machine Design.' },
        { discipline: 'Computer Science & Engineering', publishers: 'Journal of Recent Trends in CSE, Journal of Networking Technology, Journal of E-Technology, Journal of Data Processing, Progress in computing applications, Data Quest.' },
        { discipline: 'Information Technology', publishers: 'IETE Journal of Research, LINUX for You, Jr. of Digital Information Management, Journal of Information Security Research, International Jr.of Inf.studies, CHIP.' },
        { discipline: 'Civil Engineering', publishers: 'Indian Concrete Journal, Bridge and Structural Engineering, Indian Construction, Civil Engineering construction Review, Indian Highways, Indian Journal of Transport Management.' },
        { discipline: 'Science & Humanities', publishers: 'Indian Journal of Chemical Tech, Parmana Journal of Physics, Employment News, WISDOM, University NEWS, CSR, GK Today, New Generation (Tamil)' },
        { discipline: 'Mechanical Engineering', publishers: 'Indian Foundry Journal, The Machinist, Journal of Manufacturing Engineering, Indian Journal of Scientific and Industrial Research, Journal of Energy, Heat and Mass Transfer.' },
        { discipline: 'M.E-Computer Science Engineering', publishers: 'Journal of Recent trends in CSE, Jr. of Information Organization, Progress in Machines & Systems, Jr. of Information Tech. Review, Journal of Electronic Systems.' },
        { discipline: 'M.E-Structural Engineering', publishers: 'Advances in Vibration Engineering, Bulletin of Material Science, Journal of Structural Engineering, Resonance Journal of Science Ed, Indian Journal of Engineering Material Science, ACI Structural Journal.' },
        { discipline: 'Master of Computer Applications', publishers: 'International of Journal of Web Technology, International Jr. of Computational Linguistic Research, Journal of Information and systems Management, Journal of Intelligent Computing, Information Security Educational Journal, PC Quest, Indian Journal of Pure and Applied Mathematics, Proceedings Mathematical Science, Business India.' },
        { discipline: 'Electronics & Communication Engineering', publishers: 'Electronics for You, IETE Technical Review, Journal of Advances in ECE, Indian Journal of Telecommunication, Progress in signals and Telecomm, Electronic Devices.' }
      ]
    }
  },
  {
    id: 'sports',
    name: 'Sports',
    shortDescription: 'World-class sports infrastructure covering 10 acres for holistic student development.',
    image: 'https://images.unsplash.com/photo-1461896756985-2346a8bce394?auto=format&fit=crop&q=80&w=800',
    content: {
      overview: 'The College is well equipped with outdoor and indoor games facilities for both Boys and Girls. Our college has excellent infrastructure for sports and games with one of the best athletic grounds.',
      outdoor: [
        { name: 'Football', size: '20,000 Square Meters' },
        { name: 'Cricket', size: '20,000 Square Meters' },
        { name: 'Volley Ball', size: '20,000 Square Meters' },
        { name: 'Basket Ball', size: '20,000 Square Meters' },
        { name: 'Kabaddi', size: '20,000 Square Meters' },
        { name: 'Ball Badminton', size: '20,000 Square Meters' }
      ],
      indoor: ['Carom (Men & Women)', 'Chess (Men & Women)', 'Table Tennis (Men & Women)'],
      indoorStadium: '10,000 sq. feet',
      gymnasium: ['Tread Mill', 'Weight Lifting', 'Parallel Bar', 'Horizontal Bar', '12 Station Multi gymnasium'],
      extramural: 'Students are encouraged to participate in Inter-College, States and National Tournaments. The outstanding sports students are permitted to take part in All India Inter University Tournaments, State and National Championship. Special coaching camps are organized for Track and Field Events; Table Tennis, Tennis, Football, Basket Ball, Ball Badminton, Boxing and Cricket coaching are also given by experts every year.',
      intramural: 'An organizing committee consisting of college Team captains and sports representatives is formed for the successful conduct of all the programmes of the department. Intramural Competitions both indoor and outdoor games and annual sports meet are conducted. Cups, medals and certificates are awarded for various disciplines. Mementos are awarded for an outstanding State & National level players.'
    }
  },
  {
    id: 'auditorium',
    name: 'Auditorium',
    shortDescription: 'Spacious and technologically advanced venues for events, seminars, and cultural programs.',
    image: '/images/auditorium/auditorium_front.png',
    gallery: [
      '/images/auditorium/auditorium_interior_1.png',
      '/images/auditorium/auditorium_interior_2.png',
      '/images/auditorium/auditorium_entrance.png',
      '/images/auditorium/auditorium_side.png'
    ],
    content: {
      mainAuditorium: 'A grand main auditorium with a seating capacity of 1,000, perfect for major institutional events.',
      openAir: 'An open-air auditorium with a seating capacity of 500 for evening programs and cultural fests.',
      features: [
        'Wide corridors for easy movement.',
        'Excellent natural lighting and ventilation design.',
        'High-fidelity sound system.',
        'Free Wi-Fi access for interactive sessions.',
        'Stage equipped with modern lighting controls.'
      ]
    }
  },
  {
    id: 'medical',
    name: 'Medical Facilities',
    shortDescription: 'Dedicated healthcare services ensuring the well-being of our students and staff.',
    image: '/images/medical/medical_1.png',
    gallery: [
      '/images/medical/medical_2.png'
    ],
    content: {
      overview: 'The campus dispensary provides essential healthcare and first-aid services.',
      services: [
        'Dedicated hospital support for emergencies.',
        'First aid centres available in hostels.',
        'Campus dispensary with qualified doctor and nurse.',
        'Free consultation and basic medicines for students and staff.',
        'Timings: 2:30 PM to 7:30 PM (Daily except Sunday).',
        'Yoga and physiotherapy centre for holistic health.',
        '24-hour water supply and hygienic environment.'
      ]
    }
  },
  {
    id: 'rules',
    name: 'Rules & Regulations',
    shortDescription: 'Guidelines and discipline standards to maintain academic excellence.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    content: {
      discipline: 'Maintenance of discipline is paramount for an environment of learning and growth.',
      guidelines: [
        { title: 'Attendance', detail: 'Minimum 75% attendance is mandatory to appear for examinations.' },
        { title: 'Dress Code', detail: 'Students are expected to follow the formal dress code prescribed by the college.' },
        { title: 'Mobile Phones', detail: 'Usage of mobile phones inside classrooms and laboratories is restricted.' },
        { title: 'Anti-Ragging', detail: 'Ragging is a strictly prohibited and punishable offense under Tamil Nadu Govt. laws.' },
        { title: 'Academic Behaviour', detail: 'Integrity in exams and respectful interaction with faculty is expected.' },
        { title: 'Leave Procedure', detail: 'Prior permission must be obtained for any planned leave or absence.' }
      ]
    }
  },
  {
    id: 'cafeteria',
    name: 'Cafeteria',
    shortDescription: 'Hygienic and affordable dining options with a diverse daily menu.',
    image: '/images/cafeteria/cafeteria_1.png',
    gallery: [
      '/images/cafeteria/cafeteria_2.png'
    ],
    content: {
      overview: 'Our campus canteen offers a variety of nutritious food options at student-friendly prices.',
      features: [
        'Both Vegetarian and Non-Vegetarian food served.',
        'Dynamic menu that changes daily to provide variety.',
        'Comfortable and spacious dining environment.',
        'Strict adherence to hygiene and cleanliness standards.',
        'Affordable pricing for both students and staff.'
      ]
    }
  },
  {
    id: 'transport',
    name: 'Transport Facilities',
    shortDescription: 'Extensive bus network connecting GCEE to various parts of the Erode district.',
    image: '/images/transport/transport_1.png',
    gallery: [
      '/images/transport/transport_2.png'
    ],
    content: {
      overview: 'GCEE provides efficient transportation facilities for commuting students and staff.',
      details: [
        'Dedicated college buses connecting various sectors of Erode district.',
        'Regular service to and from the college during peak hours.',
        'Excellent support from Tamil Nadu State Transport (TNSTC) buses with stops at the college entrance.',
        'Safe and well-maintained fleet of vehicles.'
      ]
    }
  },
  {
    id: 'scholarships',
    name: 'Scholarships',
    shortDescription: 'Financial aid and support programs for eligible and meritorious students.',
    image: '/images/scholarships/scholarship_stats.png',
    content: {
      overview: 'GCEE provides extensive scholarship support to ensure financial barriers do not hinder academic pursuit. Significant amounts are disbursed annually to eligible students.',
      stats: [
        { category: 'SC/ST', amount: '₹ 1,66,97,630', students: '271' },
        { category: 'BC/MBC', amount: '₹ 40,30,860', students: '602' }
      ],
      schemes: [
        { name: 'TN Govt. BC/MBC Scholarship', details: 'For students belonging to Backward Classes and Most Backward Classes.' },
        { name: 'TN Govt. SC/ST Scholarship', details: 'For students belonging to Scheduled Castes and Scheduled Tribes.' },
        { name: 'Minority Scholarship', details: 'Provided by the Ministry of Minority Affairs for eligible candidates.' },
        { name: 'First Graduate Scholarship', details: 'Support for students who are the first in their family to pursue a degree.' }
      ],
      impact: 'Thousands of student beneficiaries receive significant scholarship amounts annually.'
    }
  },
  {
    id: 'events',
    name: 'Campus Events',
    shortDescription: 'A vibrant campus life with regular workshops, cultural fests, and academic events.',
    image: '/images/events/symposium.png',
    gallery: [
      '/images/events/awards.png',
      '/images/events/workshop.png',
      '/images/events/group_photo.png'
    ],
    content: {
      overview: 'GCEE is a hub of vibrant intellectual and cultural activities, hosting national-level symposiums and workshops annually.',
      categories: [
        { name: 'Technical Symposiums', details: 'National level events organized by various departments to showcase student innovation and technical skills.' },
        { name: 'Events & Guest Lectures', details: 'Academic events including paper presentations and talks by industry experts.' },
        { name: 'Workshops & Hands-on Training', details: 'Sessions on emerging technologies and soft skills for holistic development.' },
        { name: 'Institutional Celebrations', details: 'College Day, Sports Day, Graduate Day, and departmental award ceremonies.' }
      ]
    }
  },
  {
    id: 'student-club',
    name: 'Student Club',
    shortDescription: 'Platforms for students to explore their interests and lead creative initiatives.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
    content: {
      overview: 'Each Department has a Technical Association through which students are encouraged to organize seminars, symposia, and conferences. Students join clubs for various reasons, from finding their niche to sharing common desires and abilities.',
      departmentAssociations: [
        'Association of Electronics and Communication',
        'Association of Computer Science and Engineering',
        'Association of Electrical Engineering',
        'Association of Electrical and Electronics Engineering',
        'Association of Information Technology',
        'Association of Civil Engineering',
        'Association of Mechanical Engineering',
        'Society of Automotive Engineers',
        'Institute of Electrical and Electronics Engineering',
        'Institute of Automotive Engineering',
        'Indian Society for Technical Education',
        'Association of Automobile Engineering'
      ],
      otherAssociations: [
        'Kalai Kuil Tamil Peravai',
        'Literary and Debating Association',
        'Clubs of Fine Arts and Photography',
        'Youth Red Cross Club',
        'Red Ribbon Club',
        'Entrepreneurship Development Cell Club',
        'Leo Club',
        'National Service Scheme',
        'Women Development Cell',
        'Road Safety Cell'
      ]
    }
  },
  {
    id: 'nss',
    name: 'NSS',
    shortDescription: 'National Service Scheme – Building character through community service.',
    image: '/images/nss/nss_camp.png',
    gallery: [
      '/images/nss/nss_banner.png'
    ],
    content: {
      overview: 'National Service Scheme is a student-centered programme and it is complementary to education. It is a noble experiment in academic extension. It inculcates the spirit of voluntary work among students and teachers through sustained community interaction. It brings our academic institutions closer to the society. It is a link between the campus and community, the college and village, knowledge and action. The main aim of National Service Scheme is personality development through social service or community service.',
      details: 'This programme is to inculcate the social without any prejudice. NSS volunteers work hard day and night to ensure that everyone in our society who is needy gets possible help from them. Volunteers themselves learn a lot from the people in villages like how to struggle and how to lead a happy life in the extreme scarcity of resources.',
      activities: [
        'Community service projects in nearby villages.',
        'Health awareness camps and blood donation drives.',
        'Village outreach and literacy programs.',
        'Environmental protection and tree plantation drives.',
        'Personality development through social service.'
      ]
    }
  },
  {
    id: 'top-performers',
    name: 'Top Performers',
    shortDescription: 'Celebrating our students who bring excellence in academics and sports.',
    image: '/images/top-performers/quiz_winner.png',
    content: {
      overview: 'GCEE is proud of its high-achievers who excel in various competitive arenas, from technical innovation to athletic excellence.',
      spotlightAchievements: [
        {
          title: 'First Prize in Technical Quiz Competition ACREX',
          date: 'March 2012',
          image: '/images/top-performers/quiz_winner.png',
          description: 'A moment of pride as our students secured the first position at the prestigious ACREX Technical Quiz.'
        },
        {
          title: 'First Prize in Javelin Throw',
          date: 'November 2015',
          image: '/images/top-performers/javelin_winner.png',
          description: 'Showcasing exceptional athletic prowess, our student won the gold medal in the Javelin Throw competition.'
        }
      ],
      achievements: [
        'Winners of State and National level Technical Quizzes.',
        'Consistently high performers in University examinations.',
        'Top rankers in sports and athletic meets.',
        'Award ceremonies held annually to honor excellence.'
      ]
    }
  },
  {
    id: 'hostels',
    name: 'Hostels',
    shortDescription: 'Separate residential facilities for boys and girls with all essential amenities.',
    image: '/images/hostels/hostel_1.png',
    gallery: [
      '/images/hostels/hostel_2.png'
    ],
    content: {
      overview: 'Separate hostel facilities for boys and girls on campus provide comfortable accommodation with both vegetarian and non-vegetarian food options. The facilities are designed to provide a home away from home with a secure and conducive environment for study.',
      capacity: [
        'Boys Hostel: 500 rooms accommodating 2000 students.',
        'Girls Hostel: 300 rooms accommodating 1400 students.'
      ],
      inventory: 'Each student is provided with a cot, table, chair, and cupboard.',
      management: 'The hostels are under the direct control of the Principal (Ex-officio Warden), assisted by a Superintendent and seven Deputy Wardens for both Boys & Girls hostels.',
      facilities: [
        'High-speed Wi-Fi throughout the residential area.',
        'Well-equipped Reading Rooms for focused study.',
        'In-house Medical Assistant and first-aid kits.',
        'Spacious dining halls with hygienic kitchens.',
        '24/7 security and residential wardens.'
      ],
      rules: [
        'Ragging in any form is strictly prohibited and leads to immediate expulsion.',
        'No female guests in Men\'s hostel and no male guests in Women\'s hostel.',
        'Students should not waste food in the mess.',
        'Cleanliness in the mess and living areas must be maintained.',
        'Smoking and consumption of alcohol are strictly prohibited.',
        'Study hours are observed between 8:30 PM and 10:30 PM.',
        'Playing cards or any form of gambling is strictly prohibited.',
        'Students must obtain an outpass from the Deputy Warden for holidays and outings.',
        'No day scholar is allowed to enter the hostel premises.'
      ]
    }
  }
];
