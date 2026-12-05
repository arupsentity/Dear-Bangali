import type { Article } from "@/lib/types";

const base = { section: "temples", kind: "temple", status: "fact_check_pending", updated: "2026-12-05" } as const;

/** Coordinates are approximate and flagged as such until verified by an editor. Visiting information is deliberately omitted until verified. */
export const TEMPLE_ARTICLES: Article[] = [
  {
    ...base, slug: "kalighat", tradition: "shakta", period: "colonial",
    title: "Kalighat Kali Temple", titleBn: "কালীঘাট কালী মন্দির",
    geo: { lat: 22.5204, lng: 88.3424, approximate: true, district: "Kolkata", country: "IN" },
    answer: "Kalighat is one of the most important Kali temples in Bengal, located in south Kolkata beside the Adi Ganga. It is traditionally counted among the Shakti Peethas, and the city's name is popularly, though not conclusively, linked with it.",
    facts: [
      { label: "Deity", value: "Kali (Dakshina Kali form)" },
      { label: "Location", value: "Kalighat, Kolkata, West Bengal" },
      { label: "Tradition", value: "Shakta; traditionally a Shakti Peetha" },
      { label: "Architecture", value: "Bengali chala-style roof (present structure generally dated to the early 19th century)" },
    ],
    body: [
      { heading: "History", paragraphs: [
        "Worship at Kalighat is believed to be considerably older than the present building, which is generally dated to the early nineteenth century; patronage of the temple is traditionally associated with the Sabarna Roy Choudhury family. Precise early dates require verification.",
        "In traditional belief, Kalighat is the place where the toes of Sati's right foot fell, making it one of the Shakti Peethas. Lists of the Peethas differ between texts.",
      ] },
      { heading: "The image and worship", paragraphs: [
        "The image of Kali is distinctive, with large eyes, a long golden tongue and gold-covered hands. The temple is busiest on Tuesdays, Saturdays and on Kali Puja.",
      ] },
      { heading: "Kalighat and art", paragraphs: [
        "The bazaar around the temple gave its name to Kalighat painting, a nineteenth-century school of bold watercolours on paper sold to pilgrims, now held in museum collections worldwide.",
      ] },
    ],
    faq: [
      { q: "Is Kalighat a Shakti Peetha?", a: "It is traditionally counted among the Shakti Peethas, though the lists of these sites vary between texts." },
      { q: "Is Kolkata named after Kalighat?", a: "This is a popular explanation, but the origin of the name 'Kolkata' is debated and not established." },
    ],
    related: ["/gods-and-goddesses/goddess-kali/", "/festivals/kali-puja/", "/culture/kalighat-painting/", "/religion/shaktism/"],
    refs: ["banglapedia", "kinsley-goddesses"],
  },
  {
    ...base, slug: "dakshineswar-kali-temple", tradition: "shakta", period: "colonial",
    title: "Dakshineswar Kali Temple", titleBn: "দক্ষিণেশ্বর কালী মন্দির",
    geo: { lat: 22.6548, lng: 88.3575, approximate: true, district: "North 24 Parganas", country: "IN" },
    answer: "The Dakshineswar Kali Temple, on the east bank of the Hooghly north of Kolkata, was founded by Rani Rashmoni and consecrated in 1855. It is dedicated to Kali as Bhavatarini and is famous as the place where Sri Ramakrishna served as priest.",
    timeline: [
      { date: "1855", label: "Temple consecrated under Rani Rashmoni", kind: "documented" },
    ],
    facts: [
      { label: "Deity", value: "Bhavatarini (Kali)" },
      { label: "Founder", value: "Rani Rashmoni" },
      { label: "Architecture", value: "Navaratna (nine-spired) temple, with twelve Shiva temples along the river" },
    ],
    body: [
      { heading: "Foundation", paragraphs: [
        "Rani Rashmoni, a wealthy and charitable zamindar of Kolkata, built the temple complex in the mid-nineteenth century. The main temple follows the navaratna style, with nine spires in two tiers.",
        "The complex includes a row of twelve aat-chala Shiva temples facing the Ganga and a Radha-Krishna temple.",
      ] },
      { heading: "Sri Ramakrishna", paragraphs: [
        "Gadadhar Chattopadhyay, later known as Sri Ramakrishna, became priest at the temple soon after its consecration. His spiritual practice there, and the disciples who gathered around him, including Narendranath Datta (Swami Vivekananda), made Dakshineswar a centre of modern Bengali spirituality.",
      ] },
    ],
    faq: [{ q: "Who built the Dakshineswar temple?", a: "Rani Rashmoni, a zamindar of Kolkata; the temple was consecrated in 1855." }],
    related: ["/personalities/sri-ramakrishna/", "/personalities/swami-vivekananda/", "/temples/belur-math/", "/gods-and-goddesses/goddess-kali/", "/architecture/bengal-temple-architecture/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "tarapith", tradition: "shakta",
    title: "Tarapith", titleBn: "তারাপীঠ",
    geo: { lat: 24.1137, lng: 87.7974, approximate: true, district: "Birbhum", country: "IN" },
    answer: "Tarapith is a temple town in Birbhum district dedicated to the goddess Tara, a form of the Goddess closely associated with Kali. It is renowned as a centre of Shakta and Tantric practice and for the nineteenth-century saint Bamakhepa.",
    body: [
      { heading: "The goddess Tara", paragraphs: [
        "Tara is one of the ten Mahavidyas, the Tantric forms of the Goddess. At Tarapith she is worshipped in a form traditionally described as nursing Shiva, illustrating her maternal aspect.",
        "Tarapith is often counted among the Shakti Peethas in popular tradition, though it does not appear on every list.",
      ] },
      { heading: "Cremation ground and saints", paragraphs: [
        "The cremation ground (mahashmashan) beside the Dwarka river has long attracted Tantric practitioners. Bamakhepa, the 'mad one of Bama', is the most famous of the sadhakas associated with Tarapith.",
      ] },
    ],
    faq: [{ q: "Who was Bamakhepa?", a: "A Tantric saint of Tarapith in the nineteenth century, revered for his devotion to the goddess Tara." }],
    related: ["/religion/shakta-tantra/", "/gods-and-goddesses/goddess-kali/", "/religion/shaktism/"],
    refs: ["mcdaniel-offering-flowers", "banglapedia"],
  },
  {
    ...base, slug: "belur-math", tradition: "vedanta", period: "colonial",
    title: "Belur Math", titleBn: "বেলুড় মঠ",
    geo: { lat: 22.6322, lng: 88.3560, approximate: true, district: "Howrah", country: "IN" },
    answer: "Belur Math, on the west bank of the Hooghly in Howrah district, is the headquarters of the Ramakrishna Math and Ramakrishna Mission founded by Swami Vivekananda. Its main temple, dedicated to Sri Ramakrishna, combines elements of Hindu, Buddhist, Islamic and Christian architecture.",
    timeline: [
      { date: "1897", label: "Ramakrishna Mission founded by Swami Vivekananda", kind: "documented" },
      { date: "1898", label: "Belur Math established on the present site", kind: "documented" },
      { date: "1938", label: "Main temple of Sri Ramakrishna dedicated", kind: "documented" },
    ],
    body: [
      { heading: "Foundation", paragraphs: [
        "After returning from the West, Swami Vivekananda organised the disciples of Sri Ramakrishna into a monastic order and a mission devoted to service. Belur Math became its permanent home.",
      ] },
      { heading: "Architecture", paragraphs: [
        "The main temple was designed to express the harmony of religions taught by Sri Ramakrishna, drawing on forms from several traditions. The grounds also hold shrines to Sri Sarada Devi and Swami Vivekananda.",
      ] },
    ],
    faq: [{ q: "Is Belur Math a temple or a monastery?", a: "Both: it is the headquarters monastery of the Ramakrishna Order and includes temples dedicated to Sri Ramakrishna, Sri Sarada Devi and Swami Vivekananda." }],
    related: ["/personalities/swami-vivekananda/", "/personalities/sri-ramakrishna/", "/temples/dakshineswar-kali-temple/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "bishnupur-terracotta-temples", tradition: "vaishnava", period: "mughal",
    title: "Terracotta Temples of Bishnupur", titleBn: "বিষ্ণুপুরের টেরাকোটা মন্দির",
    geo: { lat: 23.0745, lng: 87.3197, approximate: true, district: "Bankura", country: "IN" },
    answer: "Bishnupur in Bankura district is famous for the brick and laterite temples built by the Malla kings, mostly in the seventeenth and eighteenth centuries. Temples such as the Rasmancha, Shyam Rai and Jor Bangla are richly decorated with terracotta panels depicting Krishna legends, epics and daily life.",
    facts: [
      { label: "Patrons", value: "Malla kings of Bishnupur" },
      { label: "Notable temples", value: "Rasmancha, Shyam Rai, Jor Bangla (Keshta Rai), Madan Mohan, Lalji" },
      { label: "Styles", value: "Chala, jor-bangla and ratna temple forms" },
    ],
    body: [
      { heading: "The Malla kings", paragraphs: [
        "The Malla rulers of Mallabhum adopted Vaishnavism, traditionally from the time of Bir Hambir, and built a series of temples dedicated to Krishna in his various forms.",
      ] },
      { heading: "Architecture and terracotta", paragraphs: [
        "The temples display the full range of Bengali temple forms: the curved chala roof derived from village huts, the twin-hut jor-bangla, and multi-spired ratna temples. Their walls carry terracotta panels showing the Ramayana, Mahabharata, Krishna-lila, hunting scenes, ships and soldiers.",
        "The Rasmancha, on a stepped pyramidal plan, was used to display images during the Rash festival.",
      ] },
    ],
    faq: [{ q: "Why are Bishnupur temples made of brick?", a: "Building stone is scarce in much of Bengal, so brick and terracotta — and laterite where available — became the chief materials." }],
    related: ["/architecture/bengal-temple-architecture/", "/architecture/terracotta-art/", "/gods-and-goddesses/lord-krishna/", "/religion/vaishnavism/"],
    refs: ["mccutchion-temples", "asi", "banglapedia"],
  },
  {
    ...base, slug: "mayapur", tradition: "vaishnava",
    title: "Mayapur", titleBn: "মায়াপুর",
    geo: { lat: 23.4237, lng: 88.3888, approximate: true, district: "Nadia", country: "IN" },
    answer: "Mayapur, at the confluence of the Ganga (Bhagirathi) and Jalangi near Nabadwip in Nadia district, is a major Gaudiya Vaishnava pilgrimage centre. It is identified by many Gaudiya Vaishnavas as the birthplace of Chaitanya Mahaprabhu and is the world headquarters of ISKCON.",
    body: [
      { heading: "Birthplace tradition", paragraphs: [
        "The identification of Chaitanya's birthplace has been debated: Mayapur was promoted as the site in the late nineteenth century, notably by Bhaktivinoda Thakur, while other traditions locate it within present-day Nabadwip town. Dear Bangali records this as an unsettled question.",
      ] },
      { heading: "Today", paragraphs: [
        "Mayapur hosts the headquarters of ISKCON and many other Gaudiya maths. The large Temple of the Vedic Planetarium has been under construction there in recent years.",
      ] },
    ],
    faq: [{ q: "Is Mayapur the birthplace of Chaitanya?", a: "Many Gaudiya Vaishnavas hold that it is; others place his birthplace in Nabadwip town. The question remains debated." }],
    related: ["/religion/gaudiya-vaishnavism/", "/personalities/chaitanya-mahaprabhu/", "/festivals/dol-jatra/"],
    refs: ["banglapedia", "dimock-hidden-moon"],
  },
  {
    ...base, slug: "kantajew-temple", tradition: "vaishnava", period: "mughal",
    title: "Kantajew Temple", titleBn: "কান্তজিউ মন্দির",
    geo: { lat: 25.7906, lng: 88.6556, approximate: true, district: "Dinajpur", country: "BD" },
    answer: "The Kantajew (Kantaji) Temple at Kantanagar in Dinajpur district, Bangladesh, is an eighteenth-century Krishna temple celebrated for having one of the finest surviving schemes of terracotta decoration in Bengal. It was built by the Dinajpur zamindars and completed in the 1750s.",
    body: [
      { heading: "History", paragraphs: [
        "Construction is attributed to Maharaja Pran Nath of Dinajpur and its completion to his successor Ramnath, around 1752. The temple was originally a navaratna with nine spires, which were lost in the great earthquake of 1897.",
      ] },
      { heading: "Terracotta", paragraphs: [
        "Every surface of the brick temple is covered with terracotta plaques showing scenes from the Krishna legends and the epics, along with contemporary life — processions, hunting, boats and European figures.",
      ] },
    ],
    faq: [{ q: "Why does Kantajew temple have no spires?", a: "Its nine spires collapsed in the earthquake of 1897." }],
    related: ["/architecture/terracotta-art/", "/architecture/bengal-temple-architecture/", "/gods-and-goddesses/lord-krishna/"],
    refs: ["banglapedia", "mccutchion-temples"],
  },
  {
    ...base, slug: "somapura-mahavihara", tradition: "buddhist", period: "early-medieval",
    title: "Somapura Mahavihara, Paharpur", titleBn: "সোমপুর মহাবিহার, পাহাড়পুর",
    geo: { lat: 25.0311, lng: 88.9767, approximate: true, district: "Naogaon", country: "BD" },
    answer: "Somapura Mahavihara at Paharpur in Naogaon district, Bangladesh, is the ruin of a great Buddhist monastery built under the Pala king Dharmapala in the late eighth century. It was inscribed as a UNESCO World Heritage Site in 1985.",
    timeline: [
      { date: "Late 8th century", label: "Monastery built under the Pala king Dharmapala", kind: "scholarly" },
      { date: "1985", label: "Inscribed on the UNESCO World Heritage List", kind: "documented" },
    ],
    body: [
      { heading: "The monastery", paragraphs: [
        "The vihara forms a vast square of monastic cells around a central cruciform temple rising in terraces. Its plan is thought to have influenced Buddhist architecture as far away as Southeast Asia.",
        "The temple's walls were decorated with terracotta plaques and stone reliefs, including Brahmanical as well as Buddhist subjects.",
      ] },
      { heading: "Significance", paragraphs: [
        "Somapura was one of the major centres of Buddhist learning in the Pala period, alongside monasteries in Bihar such as Nalanda and Vikramashila.",
      ] },
    ],
    faq: [{ q: "Who built Paharpur?", a: "It is attributed to the Pala king Dharmapala, on the evidence of inscribed seals found at the site." }],
    related: ["/religion/buddhism-in-bengal/", "/dynasties/pala-dynasty/", "/architecture/terracotta-art/"],
    refs: ["unesco-paharpur", "majumdar-hob-1", "banglapedia"],
  },
  {
    ...base, slug: "dhakeshwari-temple", tradition: "shakta",
    title: "Dhakeshwari Temple", titleBn: "ঢাকেশ্বরী মন্দির",
    geo: { lat: 23.7231, lng: 90.3906, approximate: true, district: "Dhaka", country: "BD" },
    answer: "Dhakeshwari Temple in old Dhaka is a Hindu goddess temple regarded as the National Temple of Bangladesh. Tradition attributes its foundation to the Sena king Ballal Sena in the twelfth century, and the city's name is popularly linked to the goddess Dhakeshwari, though neither claim is firmly established.",
    body: [
      { heading: "Origins", paragraphs: [
        "The attribution to Ballal Sena is traditional; the present buildings are much later and have been repaired and rebuilt several times. The original image of the goddess is believed to have been taken to Kolkata at the time of Partition.",
      ] },
      { heading: "Today", paragraphs: [
        "The temple is the focus of Durga Puja and other festivals for the Hindu community of Dhaka.",
      ] },
    ],
    faq: [{ q: "Is Dhaka named after Dhakeshwari?", a: "This is a popular tradition, but the origin of the name Dhaka is not established." }],
    related: ["/festivals/durga-puja/", "/dynasties/sena-dynasty/", "/religion/shaktism/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "chandranath-temple-sitakunda", tradition: "shaiva",
    title: "Chandranath Temple, Sitakunda", titleBn: "চন্দ্রনাথ মন্দির, সীতাকুণ্ড",
    geo: { lat: 22.6396, lng: 91.6900, approximate: true, district: "Chattogram", country: "BD" },
    answer: "The Chandranath Temple is a Shiva temple on the summit of Chandranath Hill near Sitakunda in Chattogram district, Bangladesh. The Sitakunda area is traditionally counted among the Shakti Peethas and draws large numbers of pilgrims, especially on Shivaratri.",
    body: [
      { heading: "Pilgrimage", paragraphs: [
        "Pilgrims climb a long stairway through the hills to reach the hilltop temple. The Shivaratri (Shiva Chaturdashi) fair at Sitakunda is one of the largest Hindu gatherings in Bangladesh.",
        "Several other shrines line the route, and Sitakunda's association with Sita is traditional.",
      ] },
    ],
    faq: [{ q: "When is the main festival at Chandranath?", a: "Shivaratri, in the month of Phalgun, when a major fair is held at Sitakunda." }],
    related: ["/gods-and-goddesses/lord-shiva/", "/religion/shaivism/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "bakreshwar", tradition: "shaiva",
    title: "Bakreshwar", titleBn: "বক্রেশ্বর",
    geo: { lat: 23.8800, lng: 87.3740, approximate: true, district: "Birbhum", country: "IN" },
    answer: "Bakreshwar in Birbhum district is a pilgrimage site known for its hot springs and its cluster of Shiva temples. It is also traditionally counted among the Shakti Peethas, with the goddess worshipped as Mahishamardini.",
    body: [
      { heading: "Temples and springs", paragraphs: [
        "The site has numerous small temples, the principal one dedicated to Shiva as Bakreshwar (Bakranath). Several hot springs nearby, regarded as sacred, are used for ritual bathing.",
      ] },
    ],
    faq: [{ q: "What is special about Bakreshwar?", a: "Its combination of Shiva temples, a Shakti Peetha tradition and natural hot springs." }],
    related: ["/religion/shaivism/", "/gods-and-goddesses/lord-shiva/", "/temples/tarapith/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "kiriteswari", tradition: "shakta",
    title: "Kiriteswari Temple", titleBn: "কিরীটেশ্বরী মন্দির",
    geo: { lat: 24.2425, lng: 88.2390, approximate: true, district: "Murshidabad", country: "IN" },
    answer: "Kiriteswari, near Lalbagh in Murshidabad district, is an old goddess shrine traditionally counted among the Shakti Peethas, where the crown (kirit) of Sati is believed to have fallen. It is regarded locally as one of the oldest temples in the district.",
    body: [
      { heading: "Tradition and worship", paragraphs: [
        "The goddess is worshipped in an aniconic form. The present temple buildings are of relatively recent date, while the antiquity of the site is attested by tradition rather than securely dated evidence.",
      ] },
    ],
    faq: [{ q: "What does 'Kiriteswari' mean?", a: "'Goddess of the crown', after the tradition that Sati's crown fell here." }],
    related: ["/religion/shaktism/", "/history/nawabs-of-bengal/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "hangseswari-temple", tradition: "shakta", period: "colonial",
    title: "Hangseswari Temple, Bansberia", titleBn: "হংসেশ্বরী মন্দির, বাঁশবেড়িয়া",
    geo: { lat: 22.9567, lng: 88.3990, approximate: true, district: "Hooghly", country: "IN" },
    answer: "The Hangseswari Temple at Bansberia in Hooghly district is an early-nineteenth-century goddess temple known for its unusual thirteen-towered design, whose structure is said to symbolise the channels of the body in Tantric yoga. Construction was begun by Raja Nrisinghadeb Roy and completed by Rani Shankari.",
    body: [
      { heading: "Architecture", paragraphs: [
        "Unlike the curved chala and ratna temples typical of Bengal, Hangseswari has thirteen lotus-bud shaped towers (ratnas). Its symbolism of the subtle body is traditionally explained by the founders' Tantric beliefs.",
        "Beside it stands the older Ananta Basudeba temple, a terracotta-decorated ek-ratna temple.",
      ] },
    ],
    faq: [{ q: "Why is Hangseswari temple unusual?", a: "Its thirteen tower design departs from the usual Bengali temple forms and is associated with Tantric ideas of the human body." }],
    related: ["/architecture/bengal-temple-architecture/", "/religion/shakta-tantra/"],
    refs: ["mccutchion-temples", "banglapedia"],
  },
  {
    ...base, slug: "sixty-dome-mosque", tradition: "islamic", period: "sultanate",
    title: "Sixty Dome Mosque (Shat Gambuj Masjid), Bagerhat", titleBn: "ষাট গম্বুজ মসজিদ, বাগেরহাট",
    geo: { lat: 22.6744, lng: 89.7417, approximate: true, district: "Bagerhat", country: "BD" },
    answer: "The Sixty Dome Mosque in Bagerhat, Bangladesh, is a fifteenth-century mosque associated with the saint and ruler Khan Jahan Ali. It is the most famous monument of the Historic Mosque City of Bagerhat, a UNESCO World Heritage Site.",
    body: [
      { heading: "History", paragraphs: [
        "Khan Jahan Ali established a settlement in the region of Bagerhat, then known as Khalifatabad, in the fifteenth century, building mosques, roads and water tanks. His tomb nearby remains a much-visited shrine.",
      ] },
      { heading: "Architecture", paragraphs: [
        "Despite its name, the mosque has more than sixty domes over a large prayer hall supported by stone pillars. Its thick brick walls, curved cornices and corner towers are characteristic of Bengal Sultanate architecture.",
      ] },
    ],
    faq: [{ q: "Does the Sixty Dome Mosque have sixty domes?", a: "It has more than sixty; the popular name is thought to be a loose description or a corruption of an older name." }],
    related: ["/architecture/sultanate-architecture/", "/religion/bengali-islam/", "/temples/adina-mosque/", "/history/bengal-sultanate/"],
    refs: ["unesco-bagerhat", "eaton-rise-of-islam", "banglapedia"],
  },
  {
    ...base, slug: "adina-mosque", tradition: "islamic", period: "sultanate",
    title: "Adina Mosque, Pandua", titleBn: "আদিনা মসজিদ, পাণ্ডুয়া",
    geo: { lat: 25.1450, lng: 88.1580, approximate: true, district: "Malda", country: "IN" },
    answer: "The Adina Mosque at Pandua in Malda district was built in the fourteenth century by Sultan Sikandar Shah of the Ilyas Shahi dynasty. It was one of the largest mosques of the Indian subcontinent and a statement of the Bengal Sultanate's power.",
    body: [
      { heading: "History", paragraphs: [
        "Pandua served as a capital of the Bengal Sultanate in the fourteenth century. Sikandar Shah's mosque, generally dated to the 1370s, reflected the ambitions of an independent sultanate.",
      ] },
      { heading: "Architecture", paragraphs: [
        "The mosque was built around a vast courtyard surrounded by arcades. Re-used carved stone from earlier buildings is visible in parts of the structure. Much of the roof has collapsed, but the scale of the ruins remains striking.",
      ] },
    ],
    faq: [{ q: "Who built the Adina Mosque?", a: "Sultan Sikandar Shah of the Ilyas Shahi dynasty, in the fourteenth century." }],
    related: ["/history/bengal-sultanate/", "/architecture/sultanate-architecture/", "/temples/sixty-dome-mosque/"],
    refs: ["asi", "eaton-rise-of-islam", "banglapedia"],
  },
];
