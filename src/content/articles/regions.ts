import type { Article } from "@/lib/types";

// Ancient regions and early archaeological sites of Bengal — drafts awaiting fact-check.
// Coordinates are approximate and must be verified before publication.
const U = "2026-12-05";

export const REGION_ARTICLES: Article[] = [
  {
    slug: "vanga",
    section: "ancient", kind: "region", period: "ancient",
    title: "Vanga", titleBn: "বঙ্গ",
    answer: "Vanga was an ancient region of the deltaic south and east of Bengal, mentioned in Sanskrit literature and early inscriptions. Its name is the source of the words 'Bangla' and 'Bengal', though its boundaries changed considerably over time.",
    body: [
      { heading: "Name and sources", paragraphs: [
        "Vanga appears in the Sanskrit epics and in later classical literature as the name of a people and a land in the east. Inscriptions of the early medieval period refer to Vanga as a distinct territory alongside Gauda and other regions.",
        "The modern name of the whole land — Bangla in Bengali, Bengal in English — is generally traced to Vanga, through forms such as the Persian 'Bangalah' used in the Sultanate period."
      ] },
      { heading: "Geography", paragraphs: [
        "Most historians place Vanga in the central and eastern delta, broadly including areas around present-day Dhaka, Faridpur and Barisal, though in some periods the name seems to cover a wider area. Kingdoms such as the Chandras ruled parts of Vanga from Vikramapura, near Munshiganj."
      ] },
    ],
    facts: [
      { label: "Location", value: "Central and eastern delta (boundaries varied)" },
      { label: "Legacy", value: "Root of the name Bangla / Bengal" },
    ],
    faq: [
      { q: "Is Bengal named after Vanga?", a: "The name Bangla/Bengal is generally traced back to the ancient region of Vanga, via the Persian form Bangalah." },
      { q: "Where was ancient Vanga?", a: "Broadly in the central and eastern Bengal delta, though its extent changed over the centuries." },
    ],
    related: ["/ancient-bengal/gauda/", "/ancient-bengal/samatata/", "/dynasties/chandra-dynasty/", "/history/ancient-bengal-overview/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "gauda",
    section: "ancient", kind: "region", period: "ancient",
    title: "Gauda", titleBn: "গৌড়",
    answer: "Gauda was a historical region of north-western Bengal, broadly around present-day Murshidabad and Malda. It was the kingdom of Shashanka in the seventh century, and the name was later used for much of Bengal and for the medieval city of Gaur.",
    body: [
      { heading: "Shashanka's Gauda", paragraphs: [
        "In the early seventh century Shashanka, styled king of Gauda, ruled from Karnasuvarna, identified with the archaeological site of Rajbadidanga near Murshidabad. Gauda's power extended well beyond Bengal at its height."
      ] },
      { heading: "A wider meaning", paragraphs: [
        "In later centuries 'Gauda' was used loosely for Bengal as a whole; the Pala and Sena kings sometimes styled themselves lords of Gauda. The term also survives in the names of traditions such as Gaudiya Vaishnavism."
      ] },
      { heading: "The city of Gaur", paragraphs: [
        "The city of Lakhnauti, later known as Gaur, in present-day Malda, served as a capital under the Senas and then under the Bengal Sultanate. Its ruins span the modern India–Bangladesh border."
      ] },
    ],
    geo: { lat: 24.87, lng: 88.13, approximate: true, district: "Malda", country: "IN" },
    facts: [
      { label: "Location", value: "North-western Bengal (Murshidabad–Malda area)" },
      { label: "Associated capitals", value: "Karnasuvarna; Lakhnauti/Gaur" },
    ],
    faq: [
      { q: "Where was Gauda?", a: "In north-western Bengal, broadly around present-day Murshidabad and Malda districts." },
      { q: "What does 'Gaudiya' mean?", a: "It means 'of Gauda', a name used for Bengal; Gaudiya Vaishnavism is thus the Bengali Vaishnava tradition." },
    ],
    related: ["/dynasties/shashanka/", "/religion/gaudiya-vaishnavism/", "/dynasties/bengal-sultanate/", "/ancient-bengal/vanga/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "pundravardhana",
    section: "ancient", kind: "region", period: "ancient",
    title: "Pundravardhana", titleBn: "পুণ্ড্রবর্ধন",
    answer: "Pundravardhana was an ancient region and administrative division of northern Bengal, associated with the Pundra people. Its principal city, Pundranagara, is generally identified with the archaeological site of Mahasthangarh in Bogra district, Bangladesh.",
    body: [
      { heading: "The Pundras", paragraphs: [
        "The Pundras are mentioned in early Sanskrit texts as an eastern people. By the Gupta period, Pundravardhana appears in copperplate inscriptions as a bhukti, or province, administered by governors on behalf of the Gupta emperors."
      ] },
      { heading: "Mahasthangarh", paragraphs: [
        "Mahasthangarh, on the Karatoya river, is one of the oldest urban archaeological sites in Bengal. A fortified citadel and surrounding mounds show occupation over many centuries. The Mahasthan Brahmi inscription found there is usually dated to the Mauryan period."
      ] },
      { heading: "Later history", paragraphs: [
        "Under the Palas, northern Bengal was known as Varendra, overlapping with the former Pundravardhana. The region remained important in Buddhist history; the great vihara at Paharpur lies within it."
      ] },
    ],
    geo: { lat: 24.96, lng: 89.34, approximate: true, district: "Bogra", country: "BD" },
    faq: [
      { q: "Where is Pundranagara?", a: "Pundranagara is generally identified with Mahasthangarh in Bogra district, Bangladesh." },
      { q: "What was a bhukti?", a: "A provincial administrative division in the Gupta and later periods; Pundravardhana was one such bhukti." },
    ],
    related: ["/history/ancient-bengal-overview/", "/dynasties/pala-dynasty/", "/ancient-bengal/gauda/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "rarh",
    section: "ancient", kind: "region", period: "ancient",
    title: "Rarh", titleBn: "রাঢ়",
    answer: "Rarh (Radha) is the historical region of Bengal lying west of the Bhagirathi–Hooghly river, covering much of present-day Bardhaman, Birbhum, Bankura, Hooghly and neighbouring areas. It was traditionally divided into northern (Uttara) and southern (Dakshina) Rarh.",
    body: [
      { heading: "Early references", paragraphs: [
        "Jain tradition, in the Acharanga Sutra, refers to Ladha — generally identified with Rarh — as a harsh land through which Mahavira wandered. Later inscriptions and texts distinguish Uttara Radha and Dakshina Radha."
      ] },
      { heading: "Landscape and culture", paragraphs: [
        "Rarh includes the lateritic uplands of western Bengal as well as fertile river plains. It is known for its terracotta temples, such as those of Bishnupur, and for distinctive folk traditions."
      ] },
      { heading: "Social history", paragraphs: [
        "The name survives in community designations such as Rarhi, used for certain Brahmin and Kayastha groups. Such designations are traditional and do not by themselves establish any individual family's origin."
      ] },
    ],
    faq: [
      { q: "Where is the Rarh region?", a: "West of the Bhagirathi–Hooghly river in West Bengal, including areas such as Bardhaman, Birbhum and Bankura." },
      { q: "What does 'Rarhi' mean?", a: "It means 'of Rarh' and is used in some community names; it does not by itself establish a family's history." },
    ],
    related: ["/history/ancient-bengal-overview/", "/gotra/", "/ancient-bengal/gauda/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "samatata",
    section: "ancient", kind: "region", period: "ancient",
    title: "Samatata", titleBn: "সমতট",
    answer: "Samatata was an ancient region of south-eastern Bengal, broadly around present-day Comilla and the lower Meghna. It was visited by the Chinese pilgrim Xuanzang in the seventh century and was ruled by local dynasties such as the Khadgas and Devas; the Buddhist remains at Mainamati lie within it.",
    body: [
      { heading: "Sources", paragraphs: [
        "Samatata is mentioned in the Allahabad pillar inscription of Samudragupta as a frontier kingdom. Xuanzang described Samatata in the seventh century as a land with many Buddhist monasteries."
      ] },
      { heading: "Mainamati", paragraphs: [
        "The Lalmai–Mainamati ridge near Comilla holds excavated Buddhist monasteries, including Shalban Vihara, along with coins, seals and terracotta plaques that illuminate the region's early medieval history."
      ] },
    ],
    geo: { lat: 23.43, lng: 91.12, approximate: true, district: "Comilla", country: "BD" },
    faq: [
      { q: "Where was Samatata?", a: "In south-eastern Bengal, broadly around present-day Comilla in Bangladesh." },
      { q: "What is Mainamati?", a: "A ridge near Comilla with excavated Buddhist monastic sites from Samatata's early medieval past." },
    ],
    related: ["/ancient-bengal/harikela/", "/dynasties/deva-dynasty/", "/dynasties/chandra-dynasty/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "harikela",
    section: "ancient", kind: "region", period: "ancient",
    title: "Harikela", titleBn: "হরিকেল",
    answer: "Harikela was an early medieval region at the eastern edge of Bengal, generally associated with Chittagong and sometimes Sylhet and adjacent areas. Its exact extent is debated; it is mentioned by Chinese Buddhist travellers and in inscriptions, and is known for a distinctive silver coinage.",
    body: [
      { heading: "Location", paragraphs: [
        "Scholars have placed Harikela variously in the Chittagong region and in Sylhet, and the name seems to have applied to different areas at different times. The Chinese pilgrim Yijing (I-tsing) refers to Harikela as the eastern limit of eastern India."
      ] },
      { heading: "Coinage", paragraphs: [
        "Silver coins bearing the name Harikela have been found widely in south-eastern Bangladesh, indicating a monetised economy linked to coastal and overland trade."
      ] },
    ],
    faq: [
      { q: "Where was Harikela?", a: "At the eastern edge of Bengal, generally associated with the Chittagong region; its precise extent is debated." },
    ],
    related: ["/ancient-bengal/samatata/", "/dynasties/chandra-dynasty/"],
    refs: ["majumdar-hob-1", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "chandraketugarh",
    section: "ancient", kind: "region", period: "ancient",
    title: "Chandraketugarh", titleBn: "চন্দ্রকেতুগড়",
    answer: "Chandraketugarh is an archaeological site in North 24 Parganas, West Bengal, with remains of an early historic settlement dating from around the last centuries BCE. It is famous for its finely made terracotta plaques and figurines, which point to a prosperous urban centre involved in trade.",
    body: [
      { heading: "The site", paragraphs: [
        "Chandraketugarh lies near Berachampa, on the Bidyadhari river system. Excavations, beginning in the mid-twentieth century, revealed a fortified settlement occupied over several periods."
      ] },
      { heading: "Terracotta", paragraphs: [
        "Its terracotta art — female figures, animals, narrative plaques and toys — is among the finest of its period in eastern India. Many objects found their way into private collections and the antiquities trade, which complicates their documentation."
      ] },
      { heading: "Identification", paragraphs: [
        "Some scholars have linked Chandraketugarh with the Gangaridai of Greek and Latin sources or with a port mentioned in classical geography. These identifications are proposals rather than established facts."
      ] },
    ],
    geo: { lat: 22.69, lng: 88.69, approximate: true, district: "North 24 Parganas", country: "IN" },
    faq: [
      { q: "Why is Chandraketugarh important?", a: "It is one of the major early historic urban sites of Bengal, renowned for its terracotta art." },
      { q: "Was Chandraketugarh the capital of the Gangaridai?", a: "This has been proposed by some scholars but is not established." },
    ],
    related: ["/ancient-bengal/wari-bateshwar/", "/history/ancient-bengal-overview/"],
    refs: ["asi", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "wari-bateshwar",
    section: "ancient", kind: "region", period: "ancient",
    title: "Wari-Bateshwar", titleBn: "উয়ারী-বটেশ্বর",
    answer: "Wari-Bateshwar is an archaeological site in Narsingdi district, Bangladesh, comprising the remains of an early historic fortified settlement. Finds include punch-marked silver coins, semi-precious stone beads and evidence of planned roads, suggesting an important trading centre in the centuries BCE.",
    body: [
      { heading: "Discovery and excavation", paragraphs: [
        "Local collectors drew attention to finds at Wari and Bateshwar villages in the twentieth century, and systematic excavations began in the 1990s and 2000s, led by Bangladeshi archaeologists."
      ] },
      { heading: "Significance", paragraphs: [
        "The site has yielded a fortified enclosure, a paved road, punch-marked coins and bead-making debris, pointing to craft production and long-distance trade. Some researchers have proposed identifying it with 'Sounagoura' mentioned by Ptolemy; this remains a hypothesis. Dates proposed by excavators are discussed in the literature."
      ] },
    ],
    geo: { lat: 24.08, lng: 90.83, approximate: true, district: "Narsingdi", country: "BD" },
    faq: [
      { q: "Where is Wari-Bateshwar?", a: "In Belabo upazila of Narsingdi district, Bangladesh." },
      { q: "How old is Wari-Bateshwar?", a: "Excavators date its main occupation to the centuries BCE; exact dates are discussed among archaeologists." },
    ],
    related: ["/ancient-bengal/chandraketugarh/", "/history/ancient-bengal-overview/"],
    refs: ["banglapedia"],
    status: "fact_check_pending", updated: U,
  },
];
