/* ============================================================
   INDIAN ART THROUGH TIME — Interactive Digital Timeline
   JavaScript Application Logic
   ============================================================ */

// ─── Period Data ───────────────────────────────────────────────
const periods = [
  {
    id: 'indus-valley',
    name: 'Indus Valley Civilization',
    dateRange: 'c. 3300–1300 BCE',
    timelineDate: '2500 BCE',
    description: 'One of the world\'s earliest urban civilizations, the Indus Valley produced remarkable artworks including sophisticated bronze sculptures, painted pottery, terracotta figurines, and intricately carved seals. Their art reveals a highly advanced society with a keen aesthetic sensibility and mastery of metallurgy.',
    color: '#8B6914',
    accentColor: '#D2B48C',
    icon: '🏺'
  },
  {
    id: 'mauryan',
    name: 'Mauryan Empire',
    dateRange: 'c. 322–185 BCE',
    timelineDate: '3rd c. BCE',
    description: 'The Mauryan Empire, under rulers like Ashoka, produced monumental stone architecture and sculpture. Highly polished stone pillars, lion capitals, and Buddhist stupas define this era. Mauryan art represents the first major royal patronage of art in Indian history.',
    color: '#5C4033',
    accentColor: '#A0522D',
    icon: '🦁'
  },
  {
    id: 'gupta',
    name: 'Gupta Empire',
    dateRange: 'c. 320–550 CE',
    timelineDate: '5th c. CE',
    description: 'Often called the "Golden Age" of Indian art, the Gupta period produced some of the finest examples of Indian sculpture, painting, and architecture. Buddha images from this era set the standard for Buddhist art across Asia, while temple architecture reached new heights of refinement.',
    color: '#B8860B',
    accentColor: '#FFD700',
    icon: '✨'
  },
  {
    id: 'chola',
    name: 'Chola Dynasty',
    dateRange: 'c. 9th–13th Century CE',
    timelineDate: '10th c. CE',
    description: 'Chola artists became renowned for their sophisticated bronze sculptures, particularly representations of Hindu deities. The Chola period represents the pinnacle of South Indian bronze casting, producing works of extraordinary grace, dynamism, and spiritual power.',
    color: '#CD7F32',
    accentColor: '#E8A954',
    icon: '🕉️'
  },
  {
    id: 'mughal',
    name: 'Mughal Period',
    dateRange: 'c. 1526–1857 CE',
    timelineDate: '16th c. CE',
    description: 'Mughal art represents a magnificent synthesis of Persian, Central Asian, and Indian artistic traditions. Known for exquisite miniature paintings, elaborate architectural masterpieces like the Taj Mahal, and refined decorative arts, Mughal art set new standards of luxury and sophistication.',
    color: '#1B4D3E',
    accentColor: '#50C878',
    icon: '🕌'
  },
  {
    id: 'rajput',
    name: 'Rajput Painting',
    dateRange: 'c. 16th–19th Century CE',
    timelineDate: '17th c. CE',
    description: 'Rajput painting flourished in the royal courts of Rajasthan and the Punjab Hills. Characterized by bold colors, lyrical themes, and devotional subjects, these paintings depict legends of Krishna, epic tales, and courtly life with a distinctly Indian sensibility.',
    color: '#C41E3A',
    accentColor: '#FF6B6B',
    icon: '🎨'
  },
  {
    id: 'bengal-school',
    name: 'Bengal School',
    dateRange: 'c. Early 20th Century',
    timelineDate: 'Early 20th c.',
    description: 'The Bengal School of Art emerged as a nationalist movement that rejected Western academic art in favor of a revived Indian aesthetic. Led by Abanindranath Tagore, it drew inspiration from Mughal miniatures, Ajanta murals, and Japanese wash techniques.',
    color: '#6B4226',
    accentColor: '#D4A574',
    icon: '🖌️'
  },
  {
    id: 'modern',
    name: 'Modern Indian Art',
    dateRange: 'c. 20th Century Onwards',
    timelineDate: '20th c.',
    description: 'Modern Indian art represents a bold fusion of Western techniques with Indian themes, subjects, and sensibilities. Pioneering artists like Amrita Sher-Gil and M.F. Husain created distinctive works that addressed identity, tradition, and modernity in the Indian context.',
    color: '#4A148C',
    accentColor: '#CE93D8',
    icon: '🖼️'
  }
];

// ─── Artifact Data ─────────────────────────────────────────────
const artifacts = [
  {
    id: 1, name: 'Dancing Girl', period: 'Indus Valley Civilization', periodId: 'indus-valley',
    date: 'c. 2500 BCE', medium: 'Lost-wax Bronze Casting',
    location: 'National Museum, New Delhi', region: 'Mohenjo-daro, Sindh',
    shortDescription: 'A captivating bronze figurine of a young girl in a confident, naturalistic pose — one of the finest examples of Indus Valley metallurgy.',
    historicalContext: 'Discovered during excavations at Mohenjo-daro in 1926 by archaeologist Ernest Mackay, the Dancing Girl dates to approximately 2500 BCE. She belongs to the mature Harappan phase of the Indus Valley Civilization, one of the world\'s most advanced ancient urban cultures. The figurine reveals a society capable of sophisticated bronze casting thousands of years before such techniques became widespread.',
    artisticSignificance: 'Standing just 10.5 cm tall, the Dancing Girl is created using the lost-wax (cire perdue) casting technique — one of the earliest known uses of this method. Her naturalistic pose, with one hand on her hip and bangles adorning her left arm, shows remarkable artistic confidence. Unlike the rigid, formal art of contemporary civilizations, this figurine exhibits a freedom and dynamism that feels astonishingly modern.',
    culturalSignificance: 'The Dancing Girl challenges assumptions about ancient civilizations. Her confident posture, elaborate jewelry (25 bangles on her left arm alone), and relaxed demeanor suggest a society that valued individual expression and personal adornment. She may represent a dancer, a performer, or simply a young woman of the community.',
    didYouKnow: 'When British archaeologist Mortimer Wheeler first saw this figurine, he remarked: "She\'s about fifteen years old I should think, not more, but she stands there with bangles all the way up her arm and nothing else on. A girl perfectly, for the moment, perfectly confident of herself and the world. There\'s nothing like her, I think, in the world."',
    gradient: 'linear-gradient(135deg, #8B6914 0%, #D2B48C 50%, #A0522D 100%)', pattern: 'indus', image: './assets/dancing_girl_indus_1787240295911.jpg'
  },
  {
    id: 2, name: 'Priest-King', period: 'Indus Valley Civilization', periodId: 'indus-valley',
    date: 'c. 2400–1900 BCE', medium: 'Steatite (Soapstone)',
    location: 'National Museum of Pakistan, Karachi', region: 'Mohenjo-daro, Sindh',
    shortDescription: 'A dignified steatite bust depicting a bearded figure with a decorated robe, believed to be a priest, king, or important community leader.',
    historicalContext: 'Excavated at Mohenjo-daro in 1927, this iconic bust dates to the mature Harappan period. Despite its common name "Priest-King," the figure\'s true identity remains unknown — the Indus script has never been deciphered. The bust represents one of the few naturalistic human representations from this civilization.',
    artisticSignificance: 'Carved from white steatite (soapstone), the bust measures 17.5 cm in height. The sculptor demonstrated remarkable skill in rendering the trefoil-patterned cloak, the carefully groomed beard, the fillet headband, and the half-closed, meditative eyes. Red pigment traces suggest the robe was originally painted.',
    culturalSignificance: 'The Priest-King offers crucial insights into Indus Valley social hierarchy, religious practices, and clothing traditions. The elaborate trefoil-pattern robe suggests ceremonial dress, while the armband and headband indicate status or authority.',
    didYouKnow: 'The "Priest-King" is one of only a handful of stone sculptures recovered from the entire Indus Valley Civilization. Despite ruling vast cities with populations of over 40,000, the Indus people left remarkably few monumental sculptures — preferring small-scale art like seals, figurines, and jewelry.',
    gradient: 'linear-gradient(135deg, #A0522D 0%, #DEB887 50%, #8B7355 100%)', pattern: 'indus', image: './assets/priest_king_indus_1787240317359.jpg'
  },
  {
    id: 3, name: 'Lion Capital of Ashoka', period: 'Mauryan Empire', periodId: 'mauryan',
    date: 'c. 250 BCE', medium: 'Polished Chunar Sandstone',
    location: 'Sarnath Museum, Uttar Pradesh', region: 'Sarnath, Uttar Pradesh',
    shortDescription: 'A magnificent sandstone capital featuring four Asiatic lions standing back to back — now the National Emblem of India.',
    historicalContext: 'Commissioned by Emperor Ashoka around 250 BCE, the Lion Capital originally crowned a pillar at Sarnath, the site where Buddha first taught the Dharma. Ashoka erected pillars throughout his empire to propagate Buddhist principles and his edicts of moral governance.',
    artisticSignificance: 'The capital demonstrates extraordinary technical mastery. Four Asiatic lions sit atop a circular abacus featuring an elephant, horse, bull, and lion separated by dharma wheels — all carved from a single block of polished Chunar sandstone. The Mauryan polish represents a lost technique that has never been fully replicated.',
    culturalSignificance: 'The Lion Capital embodies Ashoka\'s vision of dharma (righteous rule). The four lions symbolize power and courage; the dharma wheel represents Buddha\'s first sermon. Adopted as the National Emblem of independent India in 1950, the capital\'s dharma wheel also appears on the Indian flag.',
    didYouKnow: 'The original Lion Capital had a large dharma wheel (Ashoka Chakra) on top, which has been found broken nearby. The 24-spoke wheel from this capital was adopted as the central symbol on the Indian national flag.',
    gradient: 'linear-gradient(135deg, #5C4033 0%, #C4A882 50%, #8B7355 100%)', pattern: 'mauryan', image: './assets/lion_capital_ashoka_1787240360969.jpg'
  },
  {
    id: 4, name: 'Ashoka Pillar at Vaishali', period: 'Mauryan Empire', periodId: 'mauryan',
    date: 'c. 3rd Century BCE', medium: 'Polished Sandstone',
    location: 'Vaishali, Bihar (in situ)', region: 'Vaishali, Bihar',
    shortDescription: 'A towering monolithic sandstone pillar crowned with a single lion, marking one of the important Buddhist sites visited by Emperor Ashoka.',
    historicalContext: 'The Ashoka Pillar at Vaishali is one of several monolithic pillars erected by Emperor Ashoka across the Indian subcontinent in the 3rd century BCE. Vaishali was where Buddha preached his last sermon, and Ashoka visited it as part of his pilgrimage to Buddhist holy sites.',
    artisticSignificance: 'The Vaishali pillar is a remarkable feat of ancient engineering — a single column of polished sandstone rising approximately 18 meters. The pillar\'s signature Mauryan polish gives the stone a lustrous, mirror-like surface. The crowning lion sculpture faces north, toward the direction Buddha took on his last journey.',
    culturalSignificance: 'Ashoka\'s pillars served as both monuments and media — their inscribed edicts communicated the emperor\'s principles of non-violence, religious tolerance, and social welfare to his subjects. The Vaishali pillar connects to one of the most poignant episodes in Buddhist history.',
    didYouKnow: 'The Mauryan pillars weigh up to 50 tons each and were quarried at Chunar, near Varanasi, then transported hundreds of kilometers to their installation sites. The logistics of moving and erecting these monolithic columns remains a topic of scholarly debate.',
    gradient: 'linear-gradient(135deg, #6B4423 0%, #B8926A 50%, #8B6F47 100%)', pattern: 'mauryan', image: './assets/ashoka_pillar_vaishali_1787240439287.jpg'
  },
  {
    id: 5, name: 'Buddha of Sarnath', period: 'Gupta Empire', periodId: 'gupta',
    date: 'c. 5th Century CE', medium: 'Chunar Sandstone',
    location: 'Sarnath Museum, Uttar Pradesh', region: 'Sarnath, Uttar Pradesh',
    shortDescription: 'The quintessential Gupta-period Buddha, depicted in the dharmachakra mudra, representing the ideal of spiritual serenity and artistic perfection.',
    historicalContext: 'Created during the golden age of the Gupta Empire (5th century CE), this seated Buddha was found at Sarnath — the site where Buddha delivered his first sermon. The Gupta period is considered the classical zenith of Indian sculpture, and this image has become the archetypal representation of the Buddha in art.',
    artisticSignificance: 'The sculpture exemplifies Gupta aesthetic principles at their most refined. The Buddha sits in padmasana, hands in dharmachakra pravartana mudra. The drapery is rendered as sheer fabric clinging to the body — almost transparent. The downcast eyes, gentle smile, and elongated earlobes follow classical lakshana. The intricately carved halo features celestial beings and floral motifs.',
    culturalSignificance: 'This image established the canonical form of Buddha representation that spread throughout Southeast Asia, East Asia, and Central Asia. The Gupta Buddha ideal — with its perfect proportions, serene expression, and spiritual transcendence — became the gold standard for Buddhist art worldwide.',
    didYouKnow: 'The Gupta-era sculptors developed a unique "wet drapery" technique — carving fabric so thin that the Buddha appears almost nude despite being fully clothed. This technique was so admired that it influenced Buddhist sculpture in China, Japan, Korea, and Southeast Asia for over a thousand years.',
    gradient: 'linear-gradient(135deg, #B8860B 0%, #FFD700 50%, #DAA520 100%)', pattern: 'gupta', image: './assets/buddha_sarnath_1787240469725.jpg'
  },
  {
    id: 6, name: 'Gupta Temple Sculpture', period: 'Gupta Empire', periodId: 'gupta',
    date: 'c. 5th–6th Century CE', medium: 'Sandstone',
    location: 'Deogarh, Uttar Pradesh', region: 'Deogarh, Uttar Pradesh',
    shortDescription: 'Masterfully carved narrative relief panels from the Dashavatara Temple at Deogarh, depicting Vishnu in various avatars with extraordinary grace.',
    historicalContext: 'The Dashavatara Temple at Deogarh, built during the late Gupta period (c. 500 CE), is one of the earliest surviving Hindu stone temples in India. Its sculptural panels represent the finest examples of Gupta-era narrative relief carving, establishing conventions that influenced Indian temple art for centuries.',
    artisticSignificance: 'The Deogarh panels are masterpieces of compositional design. The famous "Vishnu Reclining on Ananta" panel shows the god resting on the cosmic serpent while Lakshmi massages his feet and Brahma emerges from his navel on a lotus. Figures exhibit the characteristic Gupta grace — fluid lines, idealized proportions, and serene expressions.',
    culturalSignificance: 'The Deogarh sculptures represent the flowering of Hindu temple art during the Gupta golden age. They demonstrate how artists translated complex theological concepts — cosmic creation, divine protection, the cycle of avatars — into visual narratives accessible to worshippers.',
    didYouKnow: 'The Dashavatara Temple at Deogarh is one of the first Hindu temples to feature a shikhara (tower) — a design element that would become the defining feature of North Indian temple architecture for the next thousand years.',
    gradient: 'linear-gradient(135deg, #DAA520 0%, #F5DEB3 50%, #CD853F 100%)', pattern: 'gupta', image: './assets/gupta_temple_sculpture_1787240769266.jpg'
  },
  {
    id: 7, name: 'Nataraja Bronze', period: 'Chola Dynasty', periodId: 'chola',
    date: 'c. 10th–12th Century CE', medium: 'Bronze (Lost-wax casting)',
    location: 'Various museums worldwide', region: 'Tamil Nadu',
    shortDescription: 'The iconic representation of Shiva as the Lord of Dance, performing the cosmic dance of creation and destruction within a circle of flames.',
    historicalContext: 'The Chola Nataraja represents the pinnacle of South Indian bronze sculpture, created during the golden age of the Chola dynasty (10th–12th centuries CE). The Chola rulers were great patrons of art and architecture, and their bronze casters achieved a level of technical mastery that remains unmatched.',
    artisticSignificance: 'The Nataraja is created using the lost-wax (cire perdue) bronze casting technique. Shiva dances within a prabhamandala (arch of flames) representing samsara. His four arms hold a damaru (drum of creation), agni (fire of destruction), while one hand shows abhaya mudra and one foot crushes Apasmara (the demon of ignorance). The perfect balance of dynamic movement and serene composure is a triumph of sculptural art.',
    culturalSignificance: 'The Nataraja encapsulates profound Hindu philosophical concepts in visual form: creation, preservation, destruction, embodiment, and release. Physicist Fritjof Capra noted parallels between Nataraja symbolism and modern physics. A statue of Nataraja stands at CERN, the European particle physics laboratory.',
    didYouKnow: 'A 2-meter tall Nataraja statue was gifted by the Indian government to CERN in Geneva in 2004, symbolizing the connection between ancient Indian philosophy and modern physics — the cosmic dance mirroring the dance of subatomic particles.',
    gradient: 'linear-gradient(135deg, #CD7F32 0%, #E8A954 40%, #8B5E3C 100%)', pattern: 'chola', image: './assets/nataraja_bronze_1787240830759.jpg'
  },
  {
    id: 8, name: 'Chola Temple Sculpture', period: 'Chola Dynasty', periodId: 'chola',
    date: 'c. 11th Century CE', medium: 'Granite',
    location: 'Brihadeeswarar Temple, Thanjavur', region: 'Thanjavur, Tamil Nadu',
    shortDescription: 'Magnificent granite sculptures adorning the Brihadeeswarar Temple, a UNESCO World Heritage Site and the crowning achievement of Chola architecture.',
    historicalContext: 'The Brihadeeswarar Temple, completed in 1010 CE by Raja Raja Chola I, is one of the largest and most magnificent Hindu temples ever built. Its sculptural program includes hundreds of carved figures executed in hard granite with extraordinary precision.',
    artisticSignificance: 'The temple sculptures demonstrate mastery of granite carving on a monumental scale. Figures exhibit the characteristic Chola style — elongated proportions, elaborate jewelry, dynamic poses, and finely detailed clothing. The dvarapala (guardian) figures stand over 4 meters tall.',
    culturalSignificance: 'The Brihadeeswarar Temple was built as a statement of Chola imperial power and devotion to Shiva. It functioned not just as a place of worship but as an economic and cultural center, supporting hundreds of dancers, musicians, and craftspeople.',
    didYouKnow: 'The Brihadeeswarar Temple\'s crowning stone weighs approximately 80 tons and sits at a height of 66 meters. It\'s believed to have been hauled up using a 6-kilometer ramp — one of the great engineering feats of the ancient world.',
    gradient: 'linear-gradient(135deg, #8B5E3C 0%, #D4A76A 50%, #A0522D 100%)', pattern: 'chola', image: './assets/chola_temple_sculpture_1787240846900.jpg'
  },
  {
    id: 9, name: 'Mughal Miniature Painting', period: 'Mughal Period', periodId: 'mughal',
    date: 'c. 16th–17th Century CE', medium: 'Watercolor and Gold on Paper',
    location: 'Various collections worldwide', region: 'Mughal Court, North India',
    shortDescription: 'Exquisitely detailed miniature paintings combining Persian, Central Asian, and Indian artistic traditions, depicting court scenes, nature studies, and historical events.',
    historicalContext: 'Mughal miniature painting flourished under imperial patronage from the mid-16th to the early 18th century. Emperor Akbar established the royal atelier (karkhana), bringing together Persian masters and Indian artists. His successors Jahangir and Shah Jahan further refined the tradition.',
    artisticSignificance: 'Mughal miniatures are characterized by meticulous detail, rich color palettes, and sophisticated composition. Artists used natural pigments ground from minerals and even crushed gemstones, applied with brushes made from a few hairs of a squirrel\'s tail. Gold and silver leaf were extensively used.',
    culturalSignificance: 'Mughal miniatures document one of India\'s most culturally vibrant periods. They record historical events, natural history, and daily court life with precision and beauty, including remarkable illustrated manuscripts of Persian and Hindi literature.',
    didYouKnow: 'Emperor Jahangir was so passionate about miniature painting that he claimed he could identify which artist had painted each part of a group composition — the face, the body, the background — simply by examining the brushwork.',
    gradient: 'linear-gradient(135deg, #1B4D3E 0%, #50C878 50%, #2E8B57 100%)', pattern: 'mughal', image: './assets/mughal_miniature_1787241019399.jpg'
  },
  {
    id: 10, name: 'Mughal Portrait', period: 'Mughal Period', periodId: 'mughal',
    date: 'c. 17th Century CE', medium: 'Watercolor, Ink, and Gold on Paper',
    location: 'Various museums and private collections', region: 'Mughal Court, North India',
    shortDescription: 'Refined imperial portraits capturing the likeness, personality, and status of Mughal emperors and courtiers with remarkable psychological depth.',
    historicalContext: 'Mughal portrait painting reached its zenith during the reign of Emperor Jahangir (r. 1605–1627), who had a deep personal interest in art. Court painters like Bishndas, Abu\'l Hasan, and Mansur created portraits of extraordinary psychological depth.',
    artisticSignificance: 'Mughal portraits show a remarkable evolution from stylized conventions to individualized likeness. Artists captured character and mood through subtle details — the tilt of a head, the expression in the eyes. Profiles are rendered with fine lines; costumes are depicted with painstaking attention to textile patterns.',
    culturalSignificance: 'Mughal portraits served important political and diplomatic functions. They were exchanged between courts, sent to distant provinces, and collected in albums (muraqqa). They provide invaluable historical records of Mughal rulers and court life.',
    didYouKnow: 'Mughal artists sometimes incorporated European influences. Emperor Jahangir received paintings from the English court of King James I and encouraged his artists to study Western techniques, creating a unique Indo-European artistic fusion centuries before globalization.',
    gradient: 'linear-gradient(135deg, #2E4A3E 0%, #6B8F71 50%, #1B4D3E 100%)', pattern: 'mughal', image: './assets/mughal_portrait_1787241035163.jpg'
  },
  {
    id: 11, name: 'Rajput Miniature Painting', period: 'Rajput Painting', periodId: 'rajput',
    date: 'c. 17th–18th Century CE', medium: 'Natural Pigments on Paper',
    location: 'Various museums and royal collections', region: 'Rajasthan',
    shortDescription: 'Vivid, emotionally charged miniature paintings from the royal courts of Rajasthan, depicting themes of love, devotion, courtly life, and the changing seasons.',
    historicalContext: 'Rajput painting emerged in the royal courts of Rajasthan from the 16th century onwards, developing into distinct regional schools — Mewar, Bundi, Kota, Jaipur, Jodhpur, and Kishangarh among others. While influenced by Mughal techniques, Rajput artists developed a uniquely Indian style.',
    artisticSignificance: 'Rajput miniatures are distinguished by their vibrant color palette — intense reds, blues, yellows, and greens in flat, saturated fields. Unlike Mughal naturalism, Rajput art embraces stylization, decorative patterning, and emotional intensity. Landscape treatment is symbolic rather than realistic.',
    culturalSignificance: 'Rajput paintings are deeply rooted in Hindu devotional culture, particularly the Bhakti movement. They illustrate episodes from Krishna\'s life, the Ramayana, ragamala series, and baramasa cycles. These paintings served as visual poetry of extraordinary beauty.',
    didYouKnow: 'The Kishangarh school of Rajput painting is famous for its distinctive portrayal of women with elongated, almond-shaped eyes — inspired by the poet-king Sawant Singh\'s beloved, Bani Thani. This style is sometimes called the "Indian Mona Lisa."',
    gradient: 'linear-gradient(135deg, #C41E3A 0%, #FF6B6B 40%, #DC143C 100%)', pattern: 'rajput', image: './assets/rajput_miniature_1787241053236.jpg'
  },
  {
    id: 12, name: 'Krishna and Radha Painting', period: 'Rajput Painting', periodId: 'rajput',
    date: 'c. 18th Century CE', medium: 'Natural Pigments and Gold on Paper',
    location: 'Various museums and collections', region: 'Rajasthan / Punjab Hills',
    shortDescription: 'A luminous painting depicting the divine love of Krishna and Radha, central to the devotional art of the Rajput courts and the Bhakti tradition.',
    historicalContext: 'Paintings of Krishna and Radha form the most beloved genre of Rajput art. These works were inspired by devotional poetry — particularly Jayadeva\'s Gita Govinda and the poems of Vidyapati, Surdas, and Bihari.',
    artisticSignificance: 'Krishna-Radha paintings showcase luminous colors, graceful figures, elaborate natural settings, and sophisticated symbolism. Krishna is depicted with blue-black skin, wearing a yellow dhoti and peacock-feather crown. Landscapes of lotus-filled ponds, flowering trees, and moonlit skies create atmospheres of transcendence.',
    culturalSignificance: 'The love of Krishna and Radha represents the soul\'s longing for the divine in Hindu Bhakti theology. Their union symbolizes the merging of the individual soul with the supreme being. These paintings made abstract theological concepts emotionally accessible.',
    didYouKnow: 'In Pahari painting traditions, artists often painted themselves into scenes as minor characters — a servant holding a fan, a musician in the background — as devotional participation in the divine play (lila) of Krishna and Radha.',
    gradient: 'linear-gradient(135deg, #B22222 0%, #FFD700 50%, #8B0000 100%)', pattern: 'rajput', image: './assets/krishna_radha_painting_1787241076320.jpg'
  },
  {
    id: 13, name: 'Bharat Mata', period: 'Bengal School', periodId: 'bengal-school',
    date: 'c. 1905', medium: 'Watercolor on Paper',
    location: 'Victoria Memorial Hall, Kolkata', region: 'Bengal',
    shortDescription: 'Abanindranath Tagore\'s iconic painting personifying India as a saffron-clad goddess, a powerful symbol of the Indian independence movement.',
    historicalContext: 'Painted by Abanindranath Tagore around 1905 — the year of the controversial partition of Bengal — Bharat Mata became one of the most powerful visual symbols of Indian nationalism. Abanindranath was the founder of the Bengal School of Art.',
    artisticSignificance: 'Bharat Mata depicts India as a four-armed goddess in saffron robes, holding a book, sheaves of rice, white cloth, and prayer beads — representing education, food, clothing, and spiritual strength. The technique draws from Mughal miniature traditions and Japanese wash painting.',
    culturalSignificance: 'Bharat Mata transformed the abstract concept of nationhood into a deeply personal, devotional image. By depicting India as a mother-goddess, Tagore connected the independence movement to deep Hindu devotional traditions, making patriotism a form of worship.',
    didYouKnow: 'Abanindranath Tagore deliberately studied Japanese painting techniques with visiting artists Yokoyama Taikan and Hishida Shunsō in 1903 — this cross-Asian artistic exchange was itself a form of cultural resistance against Western colonial dominance.',
    gradient: 'linear-gradient(135deg, #6B4226 0%, #D4A574 50%, #8B6914 100%)', pattern: 'bengal', image: './assets/bharat_mata_1787241199459.jpg'
  },
  {
    id: 14, name: 'Bengal School Painting', period: 'Bengal School', periodId: 'bengal-school',
    date: 'c. 1910–1930', medium: 'Watercolor and Tempera on Paper',
    location: 'Various galleries and private collections', region: 'Bengal',
    shortDescription: 'Ethereal paintings by Bengal School artists like Nandalal Bose, reviving Indian artistic traditions through a dreamy, wash-painting aesthetic.',
    historicalContext: 'Following Abanindranath Tagore\'s pioneering work, the Bengal School flourished through artists like Nandalal Bose, Asit Kumar Haldar, and Sunayani Devi. The movement was closely associated with Rabindranath Tagore\'s Santiniketan.',
    artisticSignificance: 'Bengal School paintings are characterized by soft, atmospheric washes of color, lyrical compositions, and subjects drawn from Indian mythology and rural life. The technique combines Ajanta mural painting, Mughal miniatures, and Japanese wash painting to create a distinctly Indian modernism.',
    culturalSignificance: 'The Bengal School represented a crucial turning point — the first conscious effort to create modern Indian art that was neither imitative of the West nor merely revivalist. Nandalal Bose\'s contributions to Gandhi\'s independence movement cemented the connection between art and national identity.',
    didYouKnow: 'Nandalal Bose was personally chosen by Mahatma Gandhi to create the illustrations for the original handwritten Constitution of India (1950). Each page features Bose\'s paintings depicting scenes from Indian history and mythology.',
    gradient: 'linear-gradient(135deg, #8B7355 0%, #DEB887 50%, #A0826E 100%)', pattern: 'bengal'
  },
  {
    id: 15, name: 'Amrita Sher-Gil Painting', period: 'Modern Indian Art', periodId: 'modern',
    date: 'c. 1930s', medium: 'Oil on Canvas',
    location: 'National Gallery of Modern Art, New Delhi', region: 'India / Hungary',
    shortDescription: 'Bold, evocative oil paintings by Amrita Sher-Gil, who fused Western Post-Impressionist techniques with Indian subjects to create a new visual language.',
    historicalContext: 'Amrita Sher-Gil (1913–1941), often called the "Frida Kahlo of India," trained at the École des Beaux-Arts in Paris. She returned to India in 1934, creating a body of work that bridged Western modernism and Indian traditions in her tragically brief career.',
    artisticSignificance: 'Sher-Gil\'s paintings combine Post-Impressionist color with Ajanta mural-inspired figures. Works like "Three Girls" and "Bride\'s Toilet" feature simplified forms, warm earth tones, and a melancholic mood capturing the quiet dignity of Indian rural life.',
    culturalSignificance: 'Sher-Gil represented a new direction — neither Bengal School romanticism nor Western imitation, but a genuine synthesis addressing Indian reality with modern tools. She is recognized as a National Treasure; her works cannot be exported from India.',
    didYouKnow: 'Amrita Sher-Gil was elected as an Associate of the Grand Salon in Paris at just 19 years old — one of the youngest and the only Asian artist to receive this honor at the time. Her painting "Three Girls" is one of the most expensive Indian paintings ever sold.',
    gradient: 'linear-gradient(135deg, #4A148C 0%, #CE93D8 50%, #7B1FA2 100%)', pattern: 'modern'
  },
  {
    id: 16, name: 'M.F. Husain Painting', period: 'Modern Indian Art', periodId: 'modern',
    date: 'c. Mid-20th Century', medium: 'Oil on Canvas',
    location: 'Various galleries worldwide', region: 'India',
    shortDescription: 'Dynamic, boldly colored paintings by M.F. Husain — the "Picasso of India" — whose expressive works depicting horses, Mother Teresa, and Indian mythology defined modern Indian art.',
    historicalContext: 'Maqbool Fida Husain (1915–2011) rose from billboard painter to India\'s most internationally recognized modern artist. A founding member of the Bombay Progressive Artists\' Group (1947), Husain\'s career spanning six decades produced thousands of paintings.',
    artisticSignificance: 'Husain\'s paintings are characterized by bold, sweeping brushstrokes, vibrant colors, and dynamic compositions combining Cubist fragmentation with Indian iconography. His recurring subjects — horses, the Mahabharata, Mother Teresa, Bollywood — are rendered with extraordinary energy.',
    culturalSignificance: 'Husain bridged high art and popular culture, painting Bollywood heroines alongside Hindu goddesses. As a Muslim artist deeply engaged with Hindu mythology, he represented India\'s syncretic cultural traditions. The Bombay Progressive Artists\' Group he co-founded launched Indian art into the international scene.',
    didYouKnow: 'M.F. Husain was famously always barefoot — a habit he maintained whether walking Mumbai streets or attending New York gallery openings. He once said he wanted to "feel the earth" wherever he went.',
    gradient: 'linear-gradient(135deg, #E65100 0%, #FFB74D 40%, #4A148C 100%)', pattern: 'modern'
  }
];

// ─── DOM Elements ──────────────────────────────────────────────
const DOM = {
  nav: document.getElementById('main-nav'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  mobileMenu: document.getElementById('mobile-menu'),
  heroExploreBtn: document.getElementById('hero-explore-btn'),
  timelinePoints: document.getElementById('timeline-points'),
  periodInfo: document.getElementById('period-info'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  filterBtns: document.getElementById('filter-buttons'),
  artifactsGrid: document.getElementById('artifacts-grid'),
  artifactsCount: document.getElementById('artifacts-count'),
  modal: document.getElementById('artifact-modal'),
  modalContent: document.getElementById('modal-content'),
  modalClose: document.getElementById('modal-close'),
  modalOverlay: document.getElementById('modal-overlay')
};

let state = { activePeriod: null, activeFilter: 'all', searchQuery: '', modalOpen: false };

function init() {
  renderTimeline();
  renderFilterButtons();
  renderArtifacts(artifacts);
  setupEventListeners();
  setupScrollAnimations();
  setupNavScroll();
}

function renderTimeline() {
  const c = DOM.timelinePoints; c.innerHTML = '';
  periods.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'timeline-point'; btn.dataset.period = p.id;
    btn.setAttribute('aria-label', `Select ${p.name}`);
    btn.innerHTML = `<span class="timeline-dot" style="--dot-color:${p.color}"><span class="timeline-icon">${p.icon}</span></span><span class="timeline-label">${p.name}</span><span class="timeline-date">${p.timelineDate}</span>`;
    btn.addEventListener('click', () => selectPeriod(p.id));
    c.appendChild(btn);
  });
}

function selectPeriod(id) {
  const p = periods.find(x => x.id === id); if (!p) return;
  state.activePeriod = id; state.activeFilter = id;
  document.querySelectorAll('.timeline-point').forEach(el => el.classList.toggle('active', el.dataset.period === id));
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === id));
  showPeriodInfo(p);
  renderArtifacts(artifacts.filter(a => a.periodId === id));
  setTimeout(() => document.getElementById('artifacts')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
}

function showPeriodInfo(p) {
  DOM.periodInfo.innerHTML = `<div class="period-info-card" style="--period-color:${p.color};--period-accent:${p.accentColor}"><div class="period-info-icon">${p.icon}</div><h3 class="period-info-name">${p.name}</h3><p class="period-info-date">${p.dateRange}</p><p class="period-info-desc">${p.description}</p></div>`;
  DOM.periodInfo.classList.add('visible');
}

function renderFilterButtons() {
  const c = DOM.filterBtns; c.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active'; allBtn.dataset.filter = 'all'; allBtn.textContent = 'All';
  allBtn.addEventListener('click', () => filterArtifacts('all')); c.appendChild(allBtn);
  periods.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn'; btn.dataset.filter = p.id;
    btn.textContent = p.name.replace(/ Civilization| Empire| Dynasty| Period| Painting| School/g, '');
    btn.addEventListener('click', () => filterArtifacts(p.id)); c.appendChild(btn);
  });
}

function filterArtifacts(f) {
  state.activeFilter = f; state.searchQuery = '';
  if (DOM.searchInput) DOM.searchInput.value = '';
  if (DOM.searchClear) DOM.searchClear.style.display = 'none';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === f));
  document.querySelectorAll('.timeline-point').forEach(el => el.classList.toggle('active', f !== 'all' && el.dataset.period === f));
  if (f === 'all') { state.activePeriod = null; DOM.periodInfo.classList.remove('visible'); renderArtifacts(artifacts); }
  else { state.activePeriod = f; const p = periods.find(x => x.id === f); if (p) showPeriodInfo(p); renderArtifacts(artifacts.filter(a => a.periodId === f)); }
}

function handleSearch(q) {
  state.searchQuery = q.toLowerCase().trim();
  if (DOM.searchClear) DOM.searchClear.style.display = state.searchQuery ? 'flex' : 'none';
  if (!state.searchQuery) { filterArtifacts(state.activeFilter); return; }
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  renderArtifacts(artifacts.filter(a => `${a.name} ${a.period} ${a.medium} ${a.region} ${a.location} ${a.shortDescription} ${a.date}`.toLowerCase().includes(state.searchQuery)));
}

function renderArtifacts(list) {
  const g = DOM.artifactsGrid; if (!g) return;
  if (DOM.artifactsCount) DOM.artifactsCount.textContent = `${list.length} artifact${list.length !== 1 ? 's' : ''} found`;
  if (!list.length) { g.innerHTML = '<div class="no-results"><div class="no-results-icon">🔍</div><h3>No artifacts found</h3><p>Try adjusting your search or filter criteria.</p></div>'; return; }
  g.innerHTML = list.map((a, i) => `
    <article class="artifact-card" data-id="${a.id}" style="--delay:${i * 0.08}s;--card-gradient:${a.gradient}">
      <div class="artifact-card-image" role="img" aria-label="${a.name}">
        ${a.image ? `<img src="${a.image}" alt="${a.name}" class="artifact-image-actual">` : `<div class="artifact-image-placeholder ${a.pattern}"><div class="artifact-image-overlay"></div></div>`}
        <div class="artifact-title-container"><span class="artifact-image-title">${a.name}</span></div>
        <div class="artifact-card-period-badge" style="background:${a.gradient}">${a.period.replace(/ Civilization| Empire| Dynasty| Period| Painting| School/g, '')}</div>
      </div>
      <div class="artifact-card-body">
        <h3 class="artifact-card-name">${a.name}</h3>
        <div class="artifact-card-meta"><span>${a.date}</span><span class="artifact-card-divider">•</span><span>${a.medium}</span></div>
        <p class="artifact-card-location">📍 ${a.location}</p>
        <p class="artifact-card-desc">${a.shortDescription}</p>
        <button class="artifact-explore-btn" onclick="openModal(${a.id})" aria-label="Explore ${a.name}">Explore Artifact <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
      </div>
    </article>`).join('');
  requestAnimationFrame(() => g.querySelectorAll('.artifact-card').forEach((c, i) => setTimeout(() => c.classList.add('visible'), i * 80)));
}

function openModal(id) {
  const a = artifacts.find(x => x.id === id); if (!a) return;
  DOM.modalContent.innerHTML = `
    <div class="modal-header" style="background: ${a.image ? `linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%), url('${a.image}') center/cover` : a.gradient}">
      ${a.image ? '' : `<div class="modal-header-pattern ${a.pattern}"></div>`}
      <div class="modal-header-content"><span class="modal-period-badge">${a.period}</span><h2 class="modal-title">${a.name}</h2><p class="modal-subtitle">${a.date}</p></div>
    </div>
    <div class="modal-body">
      <div class="modal-quick-facts"><h3 class="modal-section-title">Quick Facts</h3><div class="quick-facts-grid">
        <div class="quick-fact"><span class="quick-fact-label">Period</span><span class="quick-fact-value">${a.period}</span></div>
        <div class="quick-fact"><span class="quick-fact-label">Date</span><span class="quick-fact-value">${a.date}</span></div>
        <div class="quick-fact"><span class="quick-fact-label">Region</span><span class="quick-fact-value">${a.region}</span></div>
        <div class="quick-fact"><span class="quick-fact-label">Medium</span><span class="quick-fact-value">${a.medium}</span></div>
        <div class="quick-fact"><span class="quick-fact-label">Current Location</span><span class="quick-fact-value">${a.location}</span></div>
      </div></div>
      <div class="modal-section"><h3 class="modal-section-title"><span class="section-icon">📜</span> Historical Context</h3><p class="modal-text">${a.historicalContext}</p></div>
      <div class="modal-section"><h3 class="modal-section-title"><span class="section-icon">🎨</span> Artistic Significance</h3><p class="modal-text">${a.artisticSignificance}</p></div>
      <div class="modal-section"><h3 class="modal-section-title"><span class="section-icon">🏛️</span> Cultural Significance</h3><p class="modal-text">${a.culturalSignificance}</p></div>
      <div class="modal-did-you-know"><div class="dyk-header"><span class="dyk-icon">💡</span><h3 class="dyk-title">Did You Know?</h3></div><p class="dyk-text">${a.didYouKnow}</p></div>
    </div>`;
  DOM.modal.classList.add('open'); document.body.style.overflow = 'hidden'; state.modalOpen = true; DOM.modalClose.focus();
}

function closeModal() { DOM.modal.classList.remove('open'); document.body.style.overflow = ''; state.modalOpen = false; }

function setupEventListeners() {
  DOM.searchInput?.addEventListener('input', e => handleSearch(e.target.value));
  DOM.searchClear?.addEventListener('click', () => { DOM.searchInput.value = ''; handleSearch(''); DOM.searchInput.focus(); });
  DOM.modalClose?.addEventListener('click', closeModal);
  DOM.modalOverlay?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.modalOpen) closeModal(); });
  DOM.mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
  DOM.heroExploreBtn?.addEventListener('click', e => { e.preventDefault(); document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' }); });
  document.querySelectorAll('a[href^="#"]').forEach(l => l.addEventListener('click', e => {
    e.preventDefault(); const t = document.querySelector(l.getAttribute('href'));
    if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); closeMobileMenu(); }
  }));
}

function toggleMobileMenu() {
  const o = DOM.mobileMenu.classList.toggle('open');
  DOM.mobileMenuBtn.classList.toggle('open');
  DOM.mobileMenuBtn.setAttribute('aria-expanded', o);
}
function closeMobileMenu() {
  DOM.mobileMenu?.classList.remove('open');
  DOM.mobileMenuBtn?.classList.remove('open');
  DOM.mobileMenuBtn?.setAttribute('aria-expanded', 'false');
}

function setupNavScroll() {
  window.addEventListener('scroll', () => {
    DOM.nav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });
}

function setupScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('animate-in'); obs.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));

  const sObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); sObs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  const s = document.getElementById('stats'); if (s) sObs.observe(s);
}

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target), suffix = el.dataset.suffix || '', dur = 2000, start = performance.now();
    (function upd(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
      if (p < 1) requestAnimationFrame(upd);
    })(start);
  });
}

document.addEventListener('DOMContentLoaded', init);
