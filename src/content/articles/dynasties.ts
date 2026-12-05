import type { Article } from "@/lib/types";

// Kingdoms and dynasties of Bengal — drafts awaiting fact-check. Regnal dates for early
// rulers are approximate and vary between authorities; they are marked "c.".
const U = "2026-12-05";

export const DYNASTY_ARTICLES: Article[] = [
  {
    slug: "shashanka",
    section: "dynasties", kind: "dynasty", period: "ancient",
    title: "Shashanka and the Kingdom of Gauda", titleBn: "শশাঙ্ক ও গৌড় রাজ্য",
    answer: "Shashanka was king of Gauda in the early seventh century, ruling from Karnasuvarna near present-day Murshidabad. He is often regarded as the first major independent ruler of a large part of Bengal and was a rival of Harsha of Kannauj.",
    body: [
      { heading: "Rise to power", paragraphs: [
        "Shashanka emerged after the decline of the later Guptas. Inscriptions and coins attest to his rule, and his capital Karnasuvarna is identified with the site of Rajbadidanga in Murshidabad district."
      ] },
      { heading: "Rivalry with Harsha", paragraphs: [
        "Shashanka was involved in the conflicts of north India, including the death of Rajyavardhana, Harsha's elder brother. Accounts of this come mainly from Harsha's court poet Banabhatta and from the Chinese pilgrim Xuanzang, both hostile to Shashanka, so their portrayals — including claims of persecution of Buddhists — are treated cautiously by historians."
      ] },
      { heading: "Legacy", paragraphs: [
        "After Shashanka's death, usually placed around 637, Bengal entered a period of fragmentation. Some writers have connected the start of the Bengali calendar era with Shashanka; this is a hypothesis, not an established fact."
      ] },
    ],
    timeline: [
      { date: "Early 7th century", label: "Shashanka rules Gauda", kind: "documented" },
      { date: "c. 637", label: "Death of Shashanka (approximate)", kind: "scholarly" },
    ],
    facts: [
      { label: "Capital", value: "Karnasuvarna" },
      { label: "Contemporaries", value: "Harsha of Kannauj, Bhaskaravarman of Kamarupa" },
    ],
    faq: [
      { q: "Who was Shashanka?", a: "The king of Gauda in the early seventh century, often seen as the first major independent ruler of Bengal." },
      { q: "Did Shashanka start the Bengali calendar?", a: "Some writers suggest it, but this is a hypothesis without firm evidence; the origin of the Bengali era is debated." },
    ],
    related: ["/ancient-bengal/gauda/", "/history/ancient-bengal-overview/", "/dynasties/pala-dynasty/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "pala-dynasty",
    section: "dynasties", kind: "dynasty", period: "early-medieval",
    title: "The Pala Dynasty", titleBn: "পাল রাজবংশ",
    answer: "The Pala dynasty ruled Bengal and, at its height, much of eastern and northern India from around the mid-eighth to the twelfth century. Founded by Gopala, who according to a Pala inscription was chosen to end a period of anarchy, the Palas were great patrons of Buddhism, founding monasteries such as Vikramashila and Somapura.",
    body: [
      { heading: "Foundation", paragraphs: [
        "The Khalimpur copperplate of Dharmapala describes how Gopala was made king to end matsyanyaya — 'the law of the fishes', a state of anarchy in which the strong devoured the weak. Gopala's accession is usually placed around 750."
      ] },
      { heading: "Imperial expansion", paragraphs: [
        "Dharmapala and his son Devapala expanded Pala power far beyond Bengal. The Palas contended with the Gurjara-Pratiharas and the Rashtrakutas for control of Kannauj in what historians call the tripartite struggle. Their fortunes fluctuated, but under Devapala the empire reached its greatest extent."
      ] },
      { heading: "Buddhism and learning", paragraphs: [
        "The Palas patronised Mahayana and Vajrayana Buddhism. Dharmapala founded Vikramashila, and the Somapura Mahavihara at Paharpur, now a UNESCO World Heritage Site, is attributed to him. Nalanda flourished under Pala patronage. Scholars from these centres, such as Atisha Dipankara, carried Buddhism to Tibet. The Palas also patronised Hindu institutions."
      ] },
      { heading: "Revival and decline", paragraphs: [
        "After a period of decline, Mahipala I restored Pala power around the late tenth century. Under Mahipala II a rebellion in Varendra led by the Kaivarta chief Divya took northern Bengal; Ramapala later recovered it, an episode recounted in Sandhyakara Nandi's Ramacharita. Pala power faded in the twelfth century as the Senas rose."
      ] },
    ],
    timeline: [
      { date: "c. 750", label: "Gopala becomes king", kind: "documented" },
      { date: "c. 770s–810s", label: "Reign of Dharmapala (dates vary)", kind: "scholarly" },
      { date: "9th century", label: "Devapala; empire at its height", kind: "documented" },
      { date: "c. late 10th century", label: "Pala revival under Mahipala I", kind: "scholarly" },
      { date: "c. 11th century", label: "Varendra rebellion under Divya", kind: "documented" },
      { date: "12th century", label: "Decline and rise of the Senas", kind: "documented" },
    ],
    facts: [
      { label: "Founder", value: "Gopala" },
      { label: "Religion of patronage", value: "Primarily Buddhist; also Hindu institutions" },
      { label: "Major monasteries", value: "Vikramashila, Somapura (Paharpur), Nalanda (patronage)" },
    ],
    faq: [
      { q: "Who were the Pala kings?", a: "A dynasty founded by Gopala around 750, including Dharmapala, Devapala, Mahipala I and Ramapala, which ruled Bengal and much of eastern India until the twelfth century." },
      { q: "What is matsyanyaya?", a: "Literally 'the law of the fishes', it describes the anarchy before Gopala's accession, according to a Pala inscription." },
      { q: "Is Paharpur a Pala monument?", a: "Yes, the Somapura Mahavihara at Paharpur is attributed to Dharmapala and is a UNESCO World Heritage Site." },
    ],
    related: ["/dynasties/sena-dynasty/", "/personalities/atisha-dipankara/", "/ancient-bengal/pundravardhana/", "/dynasties/shashanka/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "unesco-paharpur", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "sena-dynasty",
    section: "dynasties", kind: "dynasty", period: "early-medieval",
    title: "The Sena Dynasty", titleBn: "সেন রাজবংশ",
    answer: "The Sena dynasty ruled Bengal from the late eleventh or early twelfth century until the early thirteenth century, succeeding the Palas. Of south Indian (Karnata) origin, the Senas — notably Vijayasena, Ballalasena and Lakshmanasena — patronised Brahmanical Hinduism and Sanskrit literature, and their rule in western Bengal ended with Bakhtiyar Khalji's raid around 1204.",
    body: [
      { heading: "Origins", paragraphs: [
        "Sena inscriptions describe the family as Brahmakshatriyas from Karnata in the south. Samantasena settled in Rarh, and Vijayasena established the dynasty as a major power, extending control over most of Bengal."
      ] },
      { heading: "Ballalasena and Lakshmanasena", paragraphs: [
        "Ballalasena is credited with Sanskrit works such as the Danasagara. Later genealogical tradition attributes to him the institution of kulinism among Brahmins and Kayasthas; historians treat this attribution as traditional rather than documented.",
        "Lakshmanasena's court was a centre of Sanskrit poetry; Jayadeva, author of the Gita Govinda, is traditionally associated with it."
      ] },
      { heading: "End of Sena rule", paragraphs: [
        "Around 1204 Bakhtiyar Khalji made a surprise raid on Nadia, and Lakshmanasena withdrew east. Sena rulers continued for some decades in eastern Bengal, around Vikramapura, before giving way to other powers."
      ] },
    ],
    timeline: [
      { date: "c. late 11th–12th century", label: "Vijayasena establishes Sena power", kind: "scholarly" },
      { date: "12th century", label: "Ballalasena reigns", kind: "documented" },
      { date: "c. 1204", label: "Bakhtiyar Khalji's raid on Nadia", kind: "documented" },
    ],
    facts: [
      { label: "Key rulers", value: "Vijayasena, Ballalasena, Lakshmanasena" },
      { label: "Patronage", value: "Brahmanical Hinduism, Sanskrit literature" },
    ],
    faq: [
      { q: "Did Ballalasena create kulinism?", a: "Later genealogical texts attribute it to him, but historians regard this as a traditional account rather than an established fact." },
      { q: "How did Sena rule end?", a: "Bakhtiyar Khalji's raid on Nadia around 1204 ended Sena rule in western Bengal; Sena successors continued in eastern Bengal for some time." },
    ],
    related: ["/dynasties/pala-dynasty/", "/dynasties/bengal-sultanate/", "/dynasties/deva-dynasty/", "/gotra/"],
    refs: ["majumdar-hob-1", "inden-marriage-rank", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "deva-dynasty",
    section: "dynasties", kind: "dynasty", period: "early-medieval",
    title: "The Deva Dynasty", titleBn: "দেব রাজবংশ",
    answer: "'Deva dynasty' refers chiefly to a Hindu dynasty that ruled parts of south-eastern Bengal in the thirteenth century, after the Senas, with rulers such as Damodaradeva and Dasharathadeva. An earlier, unrelated Deva dynasty ruled Samatata in the eighth century, so the name can be ambiguous.",
    body: [
      { heading: "The later Devas", paragraphs: [
        "Copperplate inscriptions record kings of the Deva family in the Comilla–Noakhali–Chittagong area in the thirteenth century. Damodaradeva is attested by inscriptions, and Dasharathadeva appears to have extended authority over parts of the former Sena realm in eastern Bengal."
      ] },
      { heading: "The early Devas of Samatata", paragraphs: [
        "Separately, inscriptions and finds from Mainamati attest to a Buddhist Deva dynasty in Samatata during the eighth century. Readers should check which dynasty a source refers to."
      ] },
    ],
    faq: [
      { q: "Where did the Deva dynasty rule?", a: "The later Deva dynasty ruled parts of south-eastern Bengal in the thirteenth century; an earlier Deva dynasty ruled Samatata in the eighth." },
    ],
    related: ["/ancient-bengal/samatata/", "/dynasties/sena-dynasty/", "/dynasties/chandra-dynasty/"],
    refs: ["majumdar-hob-1", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "chandra-dynasty",
    section: "dynasties", kind: "dynasty", period: "early-medieval",
    title: "The Chandra Dynasty", titleBn: "চন্দ্র রাজবংশ",
    answer: "The Chandra dynasty ruled eastern and south-eastern Bengal — Vanga, Samatata and Harikela — in roughly the tenth and eleventh centuries, contemporary with the Palas. Its most prominent ruler, Srichandra, governed from Vikramapura, and the dynasty patronised Buddhism.",
    body: [
      { heading: "Rule", paragraphs: [
        "Copperplate inscriptions record the Chandra kings, beginning with Trailokyachandra and including Srichandra, whose reign is regarded as the dynasty's peak. Their capital was at Vikramapura, in present-day Munshiganj district."
      ] },
      { heading: "Culture", paragraphs: [
        "The Chandras were Buddhists, and Mainamati and other sites have yielded evidence of their period. Their rule ended in the eleventh century, after which the Varmans and then the Senas held eastern Bengal."
      ] },
    ],
    facts: [
      { label: "Capital", value: "Vikramapura" },
      { label: "Notable ruler", value: "Srichandra" },
    ],
    faq: [
      { q: "Who were the Chandras?", a: "A Buddhist dynasty ruling eastern Bengal in roughly the tenth and eleventh centuries, with its capital at Vikramapura." },
    ],
    related: ["/ancient-bengal/vanga/", "/ancient-bengal/samatata/", "/ancient-bengal/harikela/", "/dynasties/pala-dynasty/"],
    refs: ["majumdar-hob-1", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "bengal-sultanate",
    section: "dynasties", kind: "dynasty", period: "sultanate",
    title: "The Bengal Sultanate", titleBn: "বাংলা সালতানাত",
    answer: "The Bengal Sultanate was the independent Muslim state that ruled Bengal from the mid-fourteenth century, when Shamsuddin Ilyas Shah united the region around 1352, until the sixteenth century. Ruling from Pandua and Gaur, its sultans built notable mosques and patronised Bengali literature alongside Persian.",
    body: [
      { heading: "From conquest to independence", paragraphs: [
        "After Bakhtiyar Khalji's campaign around 1204, Bengal was governed for over a century by Turkic governors, sometimes loyal to Delhi and sometimes in revolt. In the 1340s and 1350s Shamsuddin Ilyas Shah united the regional centres of Lakhnauti, Satgaon and Sonargaon, founding an independent sultanate that resisted attempts by the Delhi sultans to reconquer it."
      ] },
      { heading: "Dynasties", paragraphs: [
        "The Ilyas Shahi dynasty ruled with an interruption during which Raja Ganesha and his descendants held power in the early fifteenth century. The restored Ilyas Shahis were followed by a period of rule by Abyssinian (Habshi) commanders and then by the Hussain Shahi dynasty from 1494. Sher Shah Suri took Gaur in 1538, and later Afghan rulers, the Karranis, held Bengal until the Mughal conquest of the 1570s."
      ] },
      { heading: "Architecture and culture", paragraphs: [
        "The Adina Mosque at Pandua, built under Sikandar Shah in the fourteenth century, was among the largest mosques in the subcontinent. The Mosque City of Bagerhat, associated with Khan Jahan Ali, is a UNESCO World Heritage Site. Sultans patronised Bengali poets, and Bengali works based on the Sanskrit epics were produced at or near their courts."
      ] },
    ],
    timeline: [
      { date: "c. 1204", label: "Bakhtiyar Khalji's campaign", kind: "documented" },
      { date: "c. 1352", label: "Ilyas Shah unites Bengal", kind: "documented" },
      { date: "Early 15th century", label: "Raja Ganesha and his successors", kind: "documented" },
      { date: "1494", label: "Hussain Shahi dynasty begins", kind: "documented" },
      { date: "1538", label: "Sher Shah takes Gaur", kind: "documented" },
      { date: "1575–76", label: "Mughal conquest", kind: "documented" },
    ],
    facts: [
      { label: "Capitals", value: "Pandua, Gaur (Lakhnauti), Sonargaon" },
      { label: "Founder of independence", value: "Shamsuddin Ilyas Shah" },
    ],
    faq: [
      { q: "Who founded the Bengal Sultanate?", a: "Shamsuddin Ilyas Shah, who united Bengal's regional centres around 1352." },
      { q: "Did the sultans support Bengali literature?", a: "Yes; several sultans and their officials patronised Bengali poets, including works based on the Ramayana and Mahabharata." },
    ],
    related: ["/dynasties/ilyas-shahi-dynasty/", "/dynasties/hussain-shahi-dynasty/", "/history/mughal-bengal/", "/ancient-bengal/gauda/"],
    refs: ["sarkar-hob-2", "eaton-rise-of-islam", "unesco-bagerhat", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "ilyas-shahi-dynasty",
    section: "dynasties", kind: "dynasty", period: "sultanate",
    title: "The Ilyas Shahi Dynasty", titleBn: "ইলিয়াস শাহী রাজবংশ",
    answer: "The Ilyas Shahi dynasty was the first ruling house of the independent Bengal Sultanate, founded by Shamsuddin Ilyas Shah in the mid-fourteenth century. It ruled in two phases, interrupted in the early fifteenth century by Raja Ganesha and his successors, and ended in 1487.",
    body: [
      { heading: "First phase", paragraphs: [
        "Ilyas Shah united Bengal and withstood an invasion by Firuz Shah Tughluq of Delhi. His son Sikandar Shah built the Adina Mosque at Pandua and also repelled a Delhi campaign. Ghiyasuddin Azam Shah, the next sultan, is remembered for diplomatic contacts with Ming China and with the Persian poet Hafiz, according to tradition."
      ] },
      { heading: "Interruption and restoration", paragraphs: [
        "In the early fifteenth century Raja Ganesha, a Hindu noble, seized power; his son converted to Islam and ruled as Jalaluddin Muhammad Shah. The Ilyas Shahi line was restored under Nasiruddin Mahmud Shah and ruled until 1487."
      ] },
    ],
    facts: [{ label: "Capitals", value: "Pandua, later Gaur" }],
    faq: [
      { q: "Who built the Adina Mosque?", a: "Sultan Sikandar Shah of the Ilyas Shahi dynasty, in the fourteenth century." },
    ],
    related: ["/dynasties/bengal-sultanate/", "/dynasties/hussain-shahi-dynasty/"],
    refs: ["sarkar-hob-2", "eaton-rise-of-islam", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "hussain-shahi-dynasty",
    section: "dynasties", kind: "dynasty", period: "sultanate",
    title: "The Hussain Shahi Dynasty", titleBn: "হোসেন শাহী রাজবংশ",
    answer: "The Hussain Shahi dynasty ruled the Bengal Sultanate from 1494 to 1538. Its founder, Alauddin Hussain Shah, is remembered for stable rule, territorial expansion and patronage of Bengali literature; his era coincided with the life of Chaitanya Mahaprabhu.",
    body: [
      { heading: "Alauddin Hussain Shah", paragraphs: [
        "Hussain Shah came to power in 1494 after the turbulent period of Habshi rule. He restored order, extended the sultanate's frontiers, and reigned until 1519. Bengali tradition remembers him favourably, and poets of the period praised him."
      ] },
      { heading: "Successors and culture", paragraphs: [
        "His son Nasiruddin Nusrat Shah continued his policies and built monuments at Gaur, including the Bara Sona Masjid, completed in his reign. Officials of the sultans commissioned Bengali renderings of the Mahabharata. The dynasty ended when Sher Shah captured Gaur in 1538."
      ] },
    ],
    timeline: [
      { date: "1494", label: "Hussain Shah takes power", kind: "documented" },
      { date: "1519", label: "Nusrat Shah succeeds", kind: "documented" },
      { date: "1538", label: "Sher Shah captures Gaur", kind: "documented" },
    ],
    faq: [
      { q: "Why is Hussain Shah remembered?", a: "For stable rule, expansion of the sultanate and patronage of Bengali literature." },
    ],
    related: ["/dynasties/bengal-sultanate/", "/personalities/chaitanya-mahaprabhu/", "/dynasties/ilyas-shahi-dynasty/"],
    refs: ["sarkar-hob-2", "eaton-rise-of-islam", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "baro-bhuiyan",
    section: "dynasties", kind: "dynasty", period: "mughal",
    title: "The Baro-Bhuiyan", titleBn: "বারো ভূঁইয়া",
    answer: "The Baro-Bhuiyan ('twelve landlords') were powerful chieftains of late sixteenth- and early seventeenth-century Bengal who resisted Mughal conquest, especially in the riverine east known as Bhati. The best known include Isa Khan and his son Musa Khan; 'twelve' is conventional and does not indicate a fixed number.",
    body: [
      { heading: "Resistance", paragraphs: [
        "After the fall of the Karrani Afghans, local chiefs with fleets and fortified bases resisted Mughal commanders for decades. Isa Khan, based around Sonargaon and Katrabo, confronted Akbar's generals, and his son Musa Khan continued resistance until submitting to Islam Khan in the early seventeenth century."
      ] },
      { heading: "Other figures", paragraphs: [
        "Chiefs such as Pratapaditya of Jessore and Kedar Rai of Vikrampur are often counted among the Bhuiyans, and became heroes in later Bengali literature and nationalist memory. Lists of the twelve vary between sources."
      ] },
    ],
    faq: [
      { q: "Were there exactly twelve Bhuiyans?", a: "No. 'Twelve' is a conventional number; sources name different chiefs." },
      { q: "Who was Isa Khan?", a: "The leading Bhuiyan chief of the late sixteenth century, based in eastern Bengal, who resisted Mughal forces." },
    ],
    related: ["/history/mughal-bengal/", "/dynasties/bengal-sultanate/"],
    refs: ["sarkar-hob-2", "eaton-rise-of-islam", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
];
