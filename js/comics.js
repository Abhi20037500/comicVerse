// ComicVerse Comics Data
const comics = [
  {
    id: '001',
    title: 'Phoenix Rising #1',
    publisher: 'Marvel',
    character: 'Phoenix',
    genre: 'Action',
    price: 4.99,
    releaseDate: '2024-01-15',
    coverImage: 'assets/comic-cover-1.jpg',
    description: 'When cosmic forces threaten Earth, a new Phoenix rises from the ashes. Witness the birth of the most powerful hero in the universe as she battles ancient cosmic entities to save humanity.',
    creators: {
      writer: 'Sarah Chen',
      artist: 'Marcus Rodriguez'
    },
    featured: true,
    popular: true
  },
  {
    id: '002',
    title: 'Techno Knight #12',
    publisher: 'DC',
    character: 'Techno Knight',
    genre: 'Sci-Fi',
    price: 3.99,
    releaseDate: '2024-02-01',
    coverImage: 'assets/comic-cover-2.jpg',
    description: 'In a future metropolis where technology and magic collide, one hero stands between order and chaos. Armed with cutting-edge armor and ancient wisdom, Techno Knight faces his greatest challenge yet.',
    creators: {
      writer: 'James Morrison',
      artist: 'Yuki Tanaka'
    },
    featured: true,
    popular: true
  },
  {
    id: '003',
    title: 'Mystic Shadows Vol. 2',
    publisher: 'Image',
    character: 'The Mystic',
    genre: 'Mystery',
    price: 5.99,
    releaseDate: '2024-01-20',
    coverImage: 'assets/comic-cover-3.jpg',
    description: 'Dark magic stirs in the forgotten temples. The Mystic must unlock ancient secrets and confront supernatural forces that threaten to tear reality apart. Mystery and magic intertwine in this spellbinding tale.',
    creators: {
      writer: 'Elena Volkov',
      artist: 'Ahmed Hassan'
    },
    featured: true,
    popular: false
  },
  {
    id: '004',
    title: 'Lightning Striker #25',
    publisher: 'DC',
    character: 'Lightning Striker',
    genre: 'Action',
    price: 3.99,
    releaseDate: '2024-02-10',
    coverImage: 'assets/comic-cover-4.jpg',
    description: 'Faster than lightning, stronger than steel! The Lightning Striker races against time to stop a catastrophic event that could destroy the entire city. High-speed action at every turn!',
    creators: {
      writer: 'David Park',
      artist: 'Isabella Santos'
    },
    popular: true
  },
  {
    id: '005',
    title: 'Shadow Archer Chronicles',
    publisher: 'Marvel',
    character: 'Shadow Archer',
    genre: 'Adventure',
    price: 4.99,
    releaseDate: '2024-01-25',
    coverImage: 'assets/comic-cover-5.jpg',
    description: 'When darkness falls on the city, the Shadow Archer emerges. A master marksman with unparalleled skills, he hunts down crime in the shadows. Justice has never been so precise.',
    creators: {
      writer: 'Robert Wilson',
      artist: 'Li Wei'
    }
  },
  {
    id: '006',
    title: 'Cosmic Warrior Saga',
    publisher: 'Dark Horse',
    character: 'Cosmic Warrior',
    genre: 'Sci-Fi',
    price: 6.99,
    releaseDate: '2024-02-05',
    coverImage: 'assets/comic-cover-6.jpg',
    description: 'From the far reaches of space comes a warrior destined to defend Earth. With alien technology and incredible powers, the Cosmic Warrior battles intergalactic threats in this epic space saga.',
    creators: {
      writer: 'Nina Patel',
      artist: 'Carlos Mendez'
    },
    popular: true
  },
  {
    id: '007',
    title: 'Iron Defender #8',
    publisher: 'Marvel',
    character: 'Iron Defender',
    genre: 'Action',
    price: 4.99,
    releaseDate: '2024-01-30',
    coverImage: 'assets/comic-cover-1.jpg',
    description: 'Armored. Powerful. Unstoppable. The Iron Defender faces a new threat that pushes his technology to its limits. Can his genius and courage save the day once again?',
    creators: {
      writer: 'Michael Torres',
      artist: 'Emma Johnson'
    }
  },
  {
    id: '008',
    title: 'Quantum Paradox #3',
    publisher: 'Image',
    character: 'Dr. Quantum',
    genre: 'Sci-Fi',
    price: 5.99,
    releaseDate: '2024-02-15',
    coverImage: 'assets/comic-cover-2.jpg',
    description: 'Reality bends. Time fractures. Dr. Quantum navigates parallel dimensions to prevent a quantum catastrophe that threatens all of existence. Mind-bending sci-fi action!',
    creators: {
      writer: 'Alexandra Kim',
      artist: 'Omar Farah'
    }
  },
  {
    id: '009',
    title: 'Dark Vigilante Returns',
    publisher: 'DC',
    character: 'Dark Vigilante',
    genre: 'Mystery',
    price: 4.99,
    releaseDate: '2024-02-20',
    coverImage: 'assets/comic-cover-3.jpg',
    description: "The city's darkest protector returns from the shadows. After years away, the Dark Vigilante must confront both old enemies and new mysteries in this noir-inspired thriller.",
    creators: {
      writer: 'Thomas Gray',
      artist: 'Sofia Romano'
    }
  },
  {
    id: '010',
    title: 'Elemental Force #15',
    publisher: 'Marvel',
    character: 'Elemental',
    genre: 'Fantasy',
    price: 3.99,
    releaseDate: '2024-01-28',
    coverImage: 'assets/comic-cover-4.jpg',
    description: "Master of the four elements, the Elemental wields nature's fury against those who would harm the planet. Epic battles and environmental stakes in this action-packed series.",
    creators: {
      writer: 'Rachel Green',
      artist: 'Kenji Watanabe'
    }
  },
  {
    id: '011',
    title: 'Stellar Guardians United',
    publisher: 'Dark Horse',
    character: 'Stellar Guardians',
    genre: 'Sci-Fi',
    price: 5.99,
    releaseDate: '2024-02-12',
    coverImage: 'assets/comic-cover-5.jpg',
    description: 'When Earth faces its greatest threat from beyond the stars, six heroes unite to form the Stellar Guardians. Teamwork, sacrifice, and cosmic adventure await!',
    creators: {
      writer: 'Daniel Foster',
      artist: 'Priya Sharma'
    }
  },
  {
    id: '012',
    title: 'Crimson Avenger Origins',
    publisher: 'Image',
    character: 'Crimson Avenger',
    genre: 'Action',
    price: 4.99,
    releaseDate: '2024-02-08',
    coverImage: 'assets/comic-cover-6.jpg',
    description: 'Discover the origin story of the Crimson Avenger! From tragedy to triumph, witness the making of a hero who will stop at nothing to protect the innocent.',
    creators: {
      writer: 'Laura Martinez',
      artist: 'Jason Lee'
    }
  }
];
