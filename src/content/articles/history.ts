import type { Article } from "@/lib/types";

// History of Bengal — editorial drafts awaiting fact-check. Widely established facts only;
// disputed points are flagged in the prose. Do not mark verified without checking sources.
const U = "2026-12-05";

export const HISTORY_ARTICLES: Article[] = [
  {
    slug: "ancient-bengal-overview",
    section: "history", kind: "history", period: "ancient",
    title: "Ancient Bengal: An Overview", titleBn: "প্রাচীন বাংলা: একটি পরিচিতি",
    answer: "Ancient Bengal was not a single kingdom but a group of historical regions — among them Vanga, Gauda, Pundravardhana, Rarh, Samatata and Harikela — each with its own rulers and identity. A broadly unified Bengali political space emerged only gradually, with the kingdom of Shashanka in the seventh century and the Pala empire from the eighth.",
    body: [
      { heading: "A land of many regions", paragraphs: [
        "The territory now divided between West Bengal and Bangladesh was known in antiquity by several regional names rather than one. Sanskrit literature, Buddhist and Jain texts and early inscriptions refer to Vanga, Pundra, Suhma, Rarh (Radha), Gauda, Samatata and Harikela. Their boundaries shifted over time, and historians continue to debate exactly where each lay in particular centuries.",
        "The great rivers — the Ganga and its distributaries, the Padma, the Brahmaputra and the Meghna — shaped settlement, trade and political geography. The active delta in the south and east was continually remade by changing river courses, which helps explain why some early sites survive only as archaeological mounds."
      ] },
      { heading: "Archaeological evidence", paragraphs: [
        "Excavated sites such as Mahasthangarh in Bogra (generally identified with ancient Pundranagara), Chandraketugarh in North 24 Parganas and Wari-Bateshwar in Narsingdi show urban or proto-urban settlements, long-distance trade and craft production in the centuries around the turn of the common era.",
        "A short Brahmi inscription found at Mahasthan is often cited as among the earliest written records from the region and is usually dated to the Mauryan period, although its exact date is discussed by epigraphists."
      ] },
      { heading: "Imperial connections", paragraphs: [
        "Parts of Bengal came under the influence of larger north Indian powers. Gupta-period copperplate inscriptions record land grants in Pundravardhana, which was administered as a bhukti (province). Greek and Latin writers refer to a people called the Gangaridai near the mouths of the Ganga; their precise identification remains a matter of scholarly discussion.",
        "After the decline of Gupta authority, independent rulers appear in the record. Shashanka, king of Gauda in the early seventh century, is often described as the first prominent independent ruler associated with a large part of Bengal."
      ] },
      { heading: "Towards a Bengali polity", paragraphs: [
        "A period of political fragmentation after Shashanka ended with the rise of the Pala dynasty around the middle of the eighth century. Under the Palas and later the Senas, much of Bengal was brought under common rule, laying foundations for later regional identity, though the older regional names long remained in use."
      ] },
    ],
    timeline: [
      { date: "c. 3rd century BCE", label: "Mahasthan Brahmi inscription (date discussed by scholars)", kind: "scholarly" },
      { date: "c. 5th–6th century CE", label: "Gupta-period land grants record Pundravardhana bhukti", kind: "documented" },
      { date: "Early 7th century", label: "Shashanka rules Gauda from Karnasuvarna", kind: "documented" },
      { date: "c. 750", label: "Rise of the Pala dynasty under Gopala", kind: "documented" },
    ],
    facts: [
      { label: "Major regions", value: "Vanga, Gauda, Pundravardhana, Rarh, Samatata, Harikela" },
      { label: "Key sites", value: "Mahasthangarh, Chandraketugarh, Wari-Bateshwar" },
    ],
    faq: [
      { q: "What are the ancient regions of Bengal?", a: "The main historical regions were Vanga, Gauda, Pundravardhana, Rarh, Samatata and Harikela. Their boundaries changed over time and are still debated." },
      { q: "Was ancient Bengal one kingdom?", a: "No. It was a set of regions with separate rulers; broader unification came with Shashanka and, more durably, with the Pala dynasty." },
    ],
    related: ["/ancient-bengal/vanga/", "/ancient-bengal/gauda/", "/ancient-bengal/pundravardhana/", "/ancient-bengal/rarh/", "/ancient-bengal/samatata/", "/ancient-bengal/harikela/", "/dynasties/shashanka/", "/dynasties/pala-dynasty/"],
    refs: ["majumdar-hob-1", "ray-bangalir-itihas", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "mughal-bengal",
    section: "history", kind: "history", period: "mughal",
    title: "Mughal Bengal", titleBn: "মুঘল বাংলা",
    answer: "Mughal Bengal refers to the period, from the late sixteenth to the mid-eighteenth century, when Bengal was a province (subah) of the Mughal Empire. It became one of the empire's wealthiest provinces, with Dhaka and later Murshidabad as its capitals, before effective power passed to the Nawabs and then to the East India Company.",
    body: [
      { heading: "Conquest", paragraphs: [
        "Akbar's forces defeated the Karrani Afghan ruler Daud Khan at the Battle of Tukaroi in 1575, and Daud was killed after the Battle of Rajmahal in 1576. Mughal control nonetheless took decades to consolidate, because local chiefs known collectively as the Baro-Bhuiyan resisted, especially in the riverine east.",
        "Under Jahangir, the governor Islam Khan established the provincial capital at Dhaka, renamed Jahangirnagar, around 1610, and subdued much of the eastern resistance."
      ] },
      { heading: "Administration and economy", paragraphs: [
        "Bengal was governed by a subahdar appointed from the imperial court, with a separate diwan responsible for revenue. The province became renowned for its agricultural surplus, textiles — notably the fine muslins of Dhaka — and its trade, which drew Asian and European merchants alike.",
        "Historians such as Richard Eaton have connected this period with the eastward expansion of rice cultivation into the forested delta and with the growth of Bengal's Muslim population in the east, a thesis that has been influential and also debated."
      ] },
      { heading: "Notable governors", paragraphs: [
        "Shaista Khan, governor for much of the later seventeenth century, captured Chittagong from the Arakanese in 1666. In the early eighteenth century Murshid Quli Khan, as diwan and later governor, moved the revenue headquarters to the town that became Murshidabad, which subsequently served as the capital."
      ] },
      { heading: "Transition", paragraphs: [
        "As imperial authority weakened after Aurangzeb's death in 1707, the governors of Bengal became effectively hereditary rulers, the Nawabs of Bengal, who acknowledged the emperor nominally while governing independently."
      ] },
    ],
    timeline: [
      { date: "1575", label: "Battle of Tukaroi", kind: "documented" },
      { date: "1576", label: "Daud Khan Karrani killed after Battle of Rajmahal", kind: "documented" },
      { date: "c. 1610", label: "Islam Khan establishes capital at Dhaka (Jahangirnagar)", kind: "documented" },
      { date: "1666", label: "Shaista Khan takes Chittagong", kind: "documented" },
      { date: "Early 18th century", label: "Capital shifts to Murshidabad under Murshid Quli Khan", kind: "documented" },
    ],
    facts: [
      { label: "Status", value: "Subah (province) of the Mughal Empire" },
      { label: "Capitals", value: "Rajmahal, Dhaka (Jahangirnagar), Murshidabad" },
    ],
    faq: [
      { q: "When did Bengal become part of the Mughal Empire?", a: "Mughal conquest began with the victories of 1575–76, but control was only consolidated in the early seventeenth century." },
      { q: "Why did the Mughals move the capital to Dhaka?", a: "Dhaka was better placed to control the riverine east, where local chiefs resisted Mughal rule." },
    ],
    related: ["/dynasties/baro-bhuiyan/", "/history/nawabs-of-bengal/", "/dynasties/bengal-sultanate/", "/history/european-settlements/"],
    refs: ["sarkar-hob-2", "eaton-rise-of-islam", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "nawabs-of-bengal",
    section: "history", kind: "history", period: "mughal",
    title: "The Nawabs of Bengal", titleBn: "বাংলার নবাব",
    answer: "The Nawabs of Bengal were the effectively independent rulers of Bengal (with Bihar and Orissa) in the eighteenth century, governing from Murshidabad while nominally serving the Mughal emperor. Their independent power ended after the Battle of Plassey in 1757, when the East India Company became the real authority.",
    body: [
      { heading: "Origins", paragraphs: [
        "Murshid Quli Khan, who reorganised the revenue system and governed from Murshidabad, is generally treated as the first Nawab. After his death in 1727 he was succeeded by his son-in-law Shuja-ud-Din and then by Sarfaraz Khan."
      ] },
      { heading: "Alivardi Khan and the Maratha raids", paragraphs: [
        "Alivardi Khan seized power in 1740 after defeating Sarfaraz Khan. His reign was dominated by repeated Maratha incursions, remembered in Bengali folk memory as the raids of the bargis, which devastated western Bengal during the 1740s. A settlement in 1751 ceded revenue from Orissa to the Marathas."
      ] },
      { heading: "Siraj-ud-Daulah and the fall of the Nawabs", paragraphs: [
        "Alivardi's grandson Siraj-ud-Daulah succeeded him in 1756. Disputes with the English East India Company over fortifications and trading privileges led him to capture Calcutta that year. The Company's counter-attack and a conspiracy involving members of the Nawab's own court culminated in his defeat at Plassey in June 1757.",
        "Later Nawabs, beginning with Mir Jafar, ruled under Company influence. After the grant of the diwani in 1765 the Nawabs retained ceremonial status, while the Company controlled revenue and, increasingly, government."
      ] },
    ],
    timeline: [
      { date: "1727", label: "Death of Murshid Quli Khan", kind: "documented" },
      { date: "1740", label: "Alivardi Khan takes power", kind: "documented" },
      { date: "1740s", label: "Maratha (bargi) raids in western Bengal", kind: "documented" },
      { date: "1756", label: "Siraj-ud-Daulah becomes Nawab; captures Calcutta", kind: "documented" },
      { date: "1757", label: "Battle of Plassey", kind: "documented" },
    ],
    facts: [
      { label: "Capital", value: "Murshidabad" },
      { label: "Territory", value: "Bengal, Bihar and Orissa" },
    ],
    faq: [
      { q: "Who was the last independent Nawab of Bengal?", a: "Siraj-ud-Daulah is usually regarded as the last independent Nawab; his successors ruled under East India Company influence." },
      { q: "Who were the bargis?", a: "Bargi is the Bengali name for the Maratha cavalry raiders who attacked western Bengal during the 1740s." },
    ],
    related: ["/history/battle-of-plassey/", "/history/mughal-bengal/", "/history/east-india-company-rule/"],
    refs: ["sarkar-hob-2", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "battle-of-plassey",
    section: "history", kind: "history", period: "colonial",
    title: "The Battle of Plassey (1757)", titleBn: "পলাশীর যুদ্ধ",
    answer: "The Battle of Plassey was fought on 23 June 1757 near Palashi in present-day Nadia district between the forces of Nawab Siraj-ud-Daulah and the English East India Company under Robert Clive. The Company won largely because key commanders of the Nawab, including Mir Jafar, did not fight, and the result opened the way to British rule in Bengal.",
    body: [
      { heading: "Background", paragraphs: [
        "Relations between Siraj-ud-Daulah and the East India Company deteriorated soon after his accession in 1756, over the Company's fortification of Calcutta, its misuse of trade privileges and its sheltering of fugitives. The Nawab captured Calcutta in June 1756; a Company force from Madras under Clive retook it early in 1757."
      ] },
      { heading: "The battle", paragraphs: [
        "Clive had entered into a secret understanding with Mir Jafar, the Nawab's commander, and with influential figures including the banking house of the Jagat Seths. On the battlefield a large part of the Nawab's army remained inactive. The fighting itself was limited, and the Nawab's forces withdrew after the loss of loyal commanders.",
        "Siraj-ud-Daulah fled, was captured and killed shortly afterwards. Mir Jafar was installed as Nawab."
      ] },
      { heading: "Consequences", paragraphs: [
        "Plassey gave the Company decisive influence over the Nawab's government and access to Bengal's revenues. Its position was confirmed by victory at Buxar in 1764 and the grant of the diwani of Bengal, Bihar and Orissa by the Mughal emperor in 1765. Historians regard Plassey as a turning point, though many stress that it was the culmination of political intrigue as much as a military contest."
      ] },
    ],
    timeline: [
      { date: "1756", label: "Siraj-ud-Daulah captures Calcutta", kind: "documented" },
      { date: "1757-06-23", label: "Battle of Plassey", kind: "documented" },
      { date: "1764", label: "Battle of Buxar", kind: "documented" },
      { date: "1765", label: "Company receives the diwani", kind: "documented" },
    ],
    facts: [
      { label: "Date", value: "23 June 1757" },
      { label: "Location", value: "Palashi, Nadia district, West Bengal" },
      { label: "Result", value: "East India Company victory" },
    ],
    faq: [
      { q: "Why did Siraj-ud-Daulah lose at Plassey?", a: "Mainly because a large part of his army, under commanders such as Mir Jafar who had a secret agreement with Clive, did not engage." },
      { q: "Where is Plassey?", a: "Plassey (Palashi) is in Nadia district of West Bengal, on the Bhagirathi river." },
    ],
    related: ["/history/nawabs-of-bengal/", "/history/east-india-company-rule/"],
    refs: ["sarkar-hob-2", "banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "european-settlements",
    section: "history", kind: "history", period: "colonial",
    title: "European Settlements in Bengal", titleBn: "বাংলায় ইউরোপীয় বসতি",
    answer: "From the sixteenth century, Portuguese, Dutch, French, Danish and English traders established settlements along the Hooghly (Bhagirathi) river to trade in Bengal's textiles, saltpetre, silk and rice. The English settlement at Calcutta eventually eclipsed all the others and became the capital of British India.",
    body: [
      { heading: "The Portuguese", paragraphs: [
        "Portuguese traders were active in Bengal from the early sixteenth century at Chittagong and Satgaon, and established a settlement at Hooghly around 1579–80. The Mughals expelled them from Hooghly in 1632. Portuguese influence survives in Bengali vocabulary, in words such as chabi (key) and janala (window)."
      ] },
      { heading: "Dutch, French and Danes", paragraphs: [
        "The Dutch East India Company established itself at Chinsurah, the French at Chandernagore (Chandannagar), and the Danes at Serampore. These enclaves were small but culturally important; Serampore, for instance, became a centre of Baptist missionary printing in Bengali in the early nineteenth century. Chandannagar remained French until after Indian independence."
      ] },
      { heading: "The English and Calcutta", paragraphs: [
        "Job Charnock of the English East India Company established a settlement at Sutanuti in 1690, which, with the villages of Kalikata and Gobindapur, grew into Calcutta. Fort William was built to protect it. Calcutta became the seat of British power in Bengal after 1757 and the capital of British India until 1911."
      ] },
    ],
    timeline: [
      { date: "c. 1579–80", label: "Portuguese settlement at Hooghly", kind: "documented" },
      { date: "1632", label: "Mughals expel the Portuguese from Hooghly", kind: "documented" },
      { date: "1690", label: "Job Charnock settles at Sutanuti", kind: "documented" },
      { date: "1911", label: "Capital of British India moves from Calcutta to Delhi", kind: "documented" },
    ],
    facts: [
      { label: "Portuguese", value: "Hooghly, Chittagong" },
      { label: "Dutch", value: "Chinsurah" },
      { label: "French", value: "Chandernagore" },
      { label: "Danish", value: "Serampore" },
      { label: "English", value: "Calcutta" },
    ],
    faq: [
      { q: "Which European powers had settlements in Bengal?", a: "The Portuguese, Dutch, French, Danes and English all established settlements, mainly along the Hooghly river." },
      { q: "When was Calcutta founded?", a: "The English settlement is conventionally dated to Job Charnock's arrival at Sutanuti in 1690, although the villages that formed Calcutta existed earlier." },
    ],
    related: ["/history/east-india-company-rule/", "/history/mughal-bengal/", "/history/battle-of-plassey/"],
    refs: ["banglapedia", "district-gazetteers"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "east-india-company-rule",
    section: "history", kind: "history", period: "colonial",
    title: "East India Company Rule in Bengal", titleBn: "বাংলায় ইস্ট ইন্ডিয়া কোম্পানির শাসন",
    answer: "East India Company rule in Bengal began in practice after the Battle of Plassey (1757) and was formalised with the grant of the diwani in 1765. It lasted until 1858, when the British Crown took over, and was marked by the famine of 1770, the Permanent Settlement of 1793 and Calcutta's rise as the capital of British India.",
    body: [
      { heading: "From traders to rulers", paragraphs: [
        "After Plassey the Company controlled successive Nawabs. Victory at Buxar in 1764 led to the Treaty of Allahabad in 1765, under which the Mughal emperor granted the Company the diwani — the right to collect revenue — of Bengal, Bihar and Orissa. The resulting division of authority between Company and Nawab is often called the 'dual system'."
      ] },
      { heading: "The famine of 1770", paragraphs: [
        "A catastrophic famine struck Bengal in 1769–70, remembered as the Chhiyattorer Manvantar after the Bengali year 1176. Contemporary and later estimates of mortality vary widely, but it is generally agreed that a very large proportion of the population died and that Company revenue policy worsened the suffering."
      ] },
      { heading: "Administration and land", paragraphs: [
        "The Regulating Act of 1773 created the post of Governor-General, first held by Warren Hastings, at Calcutta. In 1793 Lord Cornwallis introduced the Permanent Settlement, fixing land revenue in perpetuity with zamindars, who became proprietors. It profoundly shaped rural society, creating a powerful landed class and burdening cultivators."
      ] },
      { heading: "End of Company rule", paragraphs: [
        "After the uprising of 1857, the Government of India Act 1858 transferred authority from the Company to the British Crown."
      ] },
    ],
    timeline: [
      { date: "1765", label: "Diwani granted to the Company", kind: "documented" },
      { date: "1769–70", label: "Great Bengal Famine", kind: "documented" },
      { date: "1773", label: "Regulating Act; Warren Hastings Governor-General", kind: "documented" },
      { date: "1793", label: "Permanent Settlement", kind: "documented" },
      { date: "1858", label: "Crown assumes direct rule", kind: "documented" },
    ],
    facts: [
      { label: "Period", value: "1757/1765–1858" },
      { label: "Seat of government", value: "Calcutta (Fort William)" },
    ],
    faq: [
      { q: "What was the Permanent Settlement?", a: "A 1793 arrangement under Lord Cornwallis that fixed land revenue permanently and recognised zamindars as owners of the land." },
      { q: "What was the famine of 1770?", a: "A devastating famine in Bengal in 1769–70, known in Bengali as Chhiyattorer Manvantar, worsened by Company revenue policies." },
    ],
    related: ["/history/battle-of-plassey/", "/history/bengal-renaissance/", "/history/european-settlements/"],
    refs: ["banglapedia", "nai-abhilekh"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "bengal-renaissance",
    section: "history", kind: "history", period: "colonial",
    title: "The Bengal Renaissance", titleBn: "বাংলার নবজাগরণ",
    answer: "The Bengal Renaissance is the name given to the intellectual, social, religious and literary ferment in Bengal, centred on Calcutta, from the early nineteenth to the early twentieth century. Associated with figures such as Ram Mohan Roy, Vidyasagar, Bankim Chandra and Rabindranath Tagore, it reshaped Bengali prose, education and social reform, though historians debate the term and its reach.",
    body: [
      { heading: "Origins", paragraphs: [
        "Calcutta's position as the colonial capital brought Western education, printing and new professions into contact with Sanskrit, Persian and Bengali learning. The founding of Hindu College in 1817, the growth of a Bengali press and the activities of the Serampore missionaries and Fort William College all contributed."
      ] },
      { heading: "Thought and reform", paragraphs: [
        "Ram Mohan Roy founded the Brahmo Sabha in 1828, later the Brahmo Samaj, and campaigned against sati. The Young Bengal group associated with Henry Louis Vivian Derozio challenged orthodoxy. Ishwar Chandra Vidyasagar championed widow remarriage and women's education and modernised Bengali prose."
      ] },
      { heading: "Literature and science", paragraphs: [
        "Michael Madhusudan Dutt, Bankim Chandra Chattopadhyay and later Rabindranath Tagore transformed Bengali literature. In science, Jagadish Chandra Bose, Prafulla Chandra Ray and later Satyendra Nath Bose gained international recognition."
      ] },
      { heading: "Debate", paragraphs: [
        "Historians have questioned the term 'Renaissance', pointing out that the movement was largely confined to an urban, upper-caste, mostly Hindu elite, and that it developed within colonial structures. Others emphasise its lasting impact on Bengali language, institutions and public life. Both perspectives are part of the scholarly record."
      ] },
    ],
    timeline: [
      { date: "1817", label: "Hindu College founded", kind: "documented" },
      { date: "1828", label: "Brahmo Sabha founded by Ram Mohan Roy", kind: "documented" },
      { date: "1856", label: "Hindu Widows' Remarriage Act", kind: "documented" },
      { date: "1913", label: "Tagore awarded the Nobel Prize in Literature", kind: "documented" },
    ],
    facts: [
      { label: "Centre", value: "Calcutta" },
      { label: "Period", value: "c. 1815–1920s (definitions vary)" },
    ],
    faq: [
      { q: "Who started the Bengal Renaissance?", a: "No single person started it, but Raja Ram Mohan Roy is commonly regarded as its pioneering figure." },
      { q: "Why is the term 'Bengal Renaissance' debated?", a: "Critics note it was confined to a narrow urban elite and shaped by colonial rule; supporters emphasise its lasting cultural impact." },
    ],
    related: ["/personalities/raja-ram-mohan-roy/", "/personalities/ishwar-chandra-vidyasagar/", "/personalities/rabindranath-tagore/", "/history/social-reform-movements/", "/personalities/bankim-chandra-chattopadhyay/"],
    refs: ["banglapedia", "sen-sahitya"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "social-reform-movements",
    section: "history", kind: "history", period: "colonial",
    title: "Social Reform Movements in Bengal", titleBn: "বাংলার সমাজ সংস্কার আন্দোলন",
    answer: "Nineteenth- and early twentieth-century Bengal saw movements to abolish sati, legalise widow remarriage, oppose child marriage and promote education for women. Key figures included Ram Mohan Roy, Ishwar Chandra Vidyasagar and Begum Rokeya, and key outcomes included the abolition of sati in 1829 and the Hindu Widows' Remarriage Act of 1856.",
    body: [
      { heading: "Sati abolition", paragraphs: [
        "Ram Mohan Roy wrote and campaigned against sati, the burning of widows on their husbands' funeral pyres. Governor-General Lord William Bentinck's Regulation XVII of 1829 declared the practice illegal in the Bengal Presidency."
      ] },
      { heading: "Widow remarriage and education", paragraphs: [
        "Ishwar Chandra Vidyasagar argued from Sanskrit scripture for the remarriage of Hindu widows, leading to the Hindu Widows' Remarriage Act of 1856. He also promoted schools for girls. The Bethune School for girls was founded in Calcutta in 1849."
      ] },
      { heading: "Muslim women's education", paragraphs: [
        "Begum Rokeya Sakhawat Hossain founded the Sakhawat Memorial Girls' School and wrote powerfully on women's emancipation, including her utopian story Sultana's Dream. Her work is central to the history of women's rights in Bengal."
      ] },
      { heading: "Religious reform", paragraphs: [
        "The Brahmo Samaj and its later branches campaigned against caste rigidity and child marriage. Reform was contested: orthodox groups such as the Dharma Sabha opposed sati abolition, and debates over reform were part of wider arguments about tradition and colonial authority."
      ] },
    ],
    timeline: [
      { date: "1829", label: "Sati declared illegal (Regulation XVII)", kind: "documented" },
      { date: "1849", label: "Bethune School founded", kind: "documented" },
      { date: "1856", label: "Hindu Widows' Remarriage Act", kind: "documented" },
    ],
    faq: [
      { q: "Who abolished sati in Bengal?", a: "Sati was declared illegal by Lord William Bentinck's Regulation XVII of 1829, following a campaign in which Ram Mohan Roy was prominent." },
      { q: "What did Vidyasagar achieve for widows?", a: "His campaign led to the Hindu Widows' Remarriage Act of 1856, which legalised the remarriage of Hindu widows." },
    ],
    related: ["/personalities/raja-ram-mohan-roy/", "/personalities/ishwar-chandra-vidyasagar/", "/personalities/begum-rokeya/", "/history/bengal-renaissance/"],
    refs: ["banglapedia", "nai-abhilekh"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "freedom-movement-in-bengal",
    section: "history", kind: "history", period: "colonial",
    title: "Bengal and the Freedom Movement", titleBn: "বাংলার স্বাধীনতা আন্দোলন",
    answer: "Bengal was a central arena of India's struggle against British rule, from the Swadeshi movement against the 1905 partition to revolutionary societies such as Anushilan Samiti and Jugantar, the Chittagong armoury raid of 1930 and Subhas Chandra Bose's Indian National Army.",
    body: [
      { heading: "Swadeshi", paragraphs: [
        "The partition of Bengal in 1905 provoked the Swadeshi movement, which promoted Indian-made goods, boycotted British products and encouraged national education. Rabindranath Tagore composed songs for the movement, and it gave lasting impetus to Indian nationalism."
      ] },
      { heading: "Revolutionary nationalism", paragraphs: [
        "Secret societies such as the Anushilan Samiti and the Jugantar group pursued armed resistance. Khudiram Bose was executed in 1908 at a young age after a bomb attack in Muzaffarpur. In April 1930 revolutionaries led by Surya Sen raided the armouries at Chittagong."
      ] },
      { heading: "Mass politics and Netaji", paragraphs: [
        "Bengal leaders such as Chittaranjan Das were prominent in Congress politics in the 1920s. Subhas Chandra Bose, twice Congress president, later broke with the Congress leadership and, during the Second World War, led the Indian National Army in South-East Asia."
      ] },
    ],
    timeline: [
      { date: "1905", label: "Swadeshi movement begins", kind: "documented" },
      { date: "1908", label: "Execution of Khudiram Bose", kind: "documented" },
      { date: "1930", label: "Chittagong armoury raid", kind: "documented" },
      { date: "1943", label: "Azad Hind provisional government proclaimed by Bose", kind: "documented" },
    ],
    faq: [
      { q: "What was the Swadeshi movement?", a: "A movement launched in response to the 1905 partition of Bengal, promoting Indian goods and boycotting British products." },
      { q: "What was the Chittagong armoury raid?", a: "An armed attack in April 1930 by revolutionaries led by Surya Sen on the police and auxiliary armouries in Chittagong." },
    ],
    related: ["/history/partition-of-bengal-1905/", "/personalities/subhas-chandra-bose/", "/personalities/rabindranath-tagore/"],
    refs: ["banglapedia", "nai-abhilekh"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "partition-of-bengal-1905",
    section: "history", kind: "history", period: "colonial",
    title: "The Partition of Bengal (1905)", titleBn: "বঙ্গভঙ্গ (১৯০৫)",
    answer: "The 1905 Partition of Bengal, ordered under Viceroy Lord Curzon, split the Bengal Presidency and created a new province of Eastern Bengal and Assam with its capital at Dacca. It took effect on 16 October 1905, provoked the Swadeshi movement and was annulled in 1911.",
    body: [
      { heading: "The decision", paragraphs: [
        "The official justification was administrative: the Bengal Presidency was very large. Nationalists saw it as an attempt to weaken Bengali political unity and to divide Hindus and Muslims, since the new eastern province had a Muslim majority."
      ] },
      { heading: "Protest", paragraphs: [
        "Opposition was widespread. Boycott and Swadeshi spread across Bengal. On the day partition took effect, Rabindranath Tagore called for Rakhi Bandhan, the tying of threads as a symbol of unity between Bengalis. Songs written at this time, including Amar Sonar Bangla, became enduring symbols."
      ] },
      { heading: "Annulment", paragraphs: [
        "At the Delhi Durbar of December 1911 the partition was annulled, and at the same time the capital of British India was moved from Calcutta to Delhi. Bihar and Orissa and Assam were separated from Bengal as distinct provinces."
      ] },
    ],
    timeline: [
      { date: "1905-07", label: "Partition announced", kind: "documented" },
      { date: "1905-10-16", label: "Partition takes effect", kind: "documented" },
      { date: "1911-12", label: "Partition annulled at the Delhi Durbar", kind: "documented" },
    ],
    facts: [
      { label: "Viceroy", value: "Lord Curzon" },
      { label: "New province", value: "Eastern Bengal and Assam (capital Dacca)" },
    ],
    faq: [
      { q: "Why was Bengal partitioned in 1905?", a: "Officially for administrative convenience; critics saw it as an attempt to divide Bengali nationalism along religious lines." },
      { q: "When was the 1905 partition reversed?", a: "It was annulled in December 1911 at the Delhi Durbar." },
    ],
    related: ["/history/freedom-movement-in-bengal/", "/history/partition-of-bengal/", "/personalities/rabindranath-tagore/"],
    refs: ["banglapedia", "nai-abhilekh"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "partition-of-bengal",
    section: "history", kind: "history", period: "modern",
    title: "The Partition of Bengal (1947)", titleBn: "দেশভাগ (১৯৪৭)",
    answer: "In 1947, at the end of British rule, Bengal was divided along a boundary drawn by the Radcliffe commission: the Muslim-majority east became East Bengal, part of Pakistan, while the west became the Indian state of West Bengal. The partition caused large-scale violence and displacement whose effects shaped both societies for decades.",
    body: [
      { heading: "Background", paragraphs: [
        "Communal tensions intensified in the 1940s. The Calcutta killings that followed the Muslim League's Direct Action Day on 16 August 1946, and the violence in Noakhali later that year, deepened distrust. Proposals for a united, independent Bengal were discussed in 1947 but did not succeed."
      ] },
      { heading: "The division", paragraphs: [
        "In June 1947 members of the Bengal Legislative Assembly voted in separate sections, which resulted in a decision to partition the province. A boundary commission chaired by Sir Cyril Radcliffe drew the line, which was made public on 17 August 1947, two days after independence."
      ] },
      { heading: "Aftermath", paragraphs: [
        "East Bengal became the eastern wing of Pakistan and was renamed East Pakistan in the mid-1950s. Migration across the new border continued in waves for many years, and the experience of partition and loss of homeland became a central theme in Bengali literature and cinema."
      ] },
    ],
    timeline: [
      { date: "1946-08-16", label: "Direct Action Day and Calcutta killings", kind: "documented" },
      { date: "1947-06", label: "Bengal Legislative Assembly votes leading to partition", kind: "documented" },
      { date: "1947-08-15", label: "Independence; West Bengal and East Bengal created", kind: "documented" },
      { date: "1947-08-17", label: "Radcliffe award made public", kind: "documented" },
    ],
    faq: [
      { q: "Who drew the border between West Bengal and East Bengal?", a: "A boundary commission chaired by Sir Cyril Radcliffe; the line is known as the Radcliffe Line." },
      { q: "What happened to East Bengal after 1947?", a: "It became part of Pakistan, was renamed East Pakistan, and became independent Bangladesh in 1971." },
    ],
    related: ["/history/refugee-migration/", "/history/formation-of-west-bengal/", "/history/bangladesh-liberation-war/", "/history/partition-of-bengal-1905/"],
    refs: ["banglapedia", "nai-abhilekh"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "refugee-migration",
    section: "history", kind: "history", period: "modern",
    title: "Refugee Migration after Partition", titleBn: "দেশভাগ-পরবর্তী উদ্বাস্তু অভিবাসন",
    answer: "The partition of Bengal set off migration that lasted for decades, unlike the more concentrated movement in Punjab. Millions of Hindus moved from East Bengal to West Bengal, Tripura and Assam, and many Muslims moved in the other direction, in waves associated with 1947, 1950, 1964 and 1971.",
    body: [
      { heading: "Waves of migration", paragraphs: [
        "Movement began in 1947 but intensified after communal violence in East Bengal in 1950, which also prompted the Nehru–Liaquat agreement on minorities. Further waves followed the disturbances of 1964 and, on the largest scale, the 1971 war, when millions of refugees crossed into India; many of those returned after Bangladesh's independence."
      ] },
      { heading: "Resettlement", paragraphs: [
        "Refugees settled in colonies around Calcutta, often self-organised, and elsewhere in West Bengal, Tripura and Assam. The Indian government also resettled people in other regions, including the Dandakaranya project in central India. The Marichjhapi episode in the Sundarbans in 1979, when refugees who had left Dandakaranya were evicted, remains a painful and debated chapter."
      ] },
      { heading: "Legacy", paragraphs: [
        "The refugee experience transformed the demography, politics and culture of West Bengal and Tripura. Memories of ancestral villages in East Bengal — 'desh' — remain important in many family histories, which is why family records of origin are valuable to preserve."
      ] },
    ],
    timeline: [
      { date: "1947", label: "Partition and first migration", kind: "documented" },
      { date: "1950", label: "Violence and large migration; Nehru–Liaquat Pact", kind: "documented" },
      { date: "1964", label: "Renewed disturbances and migration", kind: "documented" },
      { date: "1971", label: "Mass refugee flight during the Liberation War", kind: "documented" },
      { date: "1979", label: "Marichjhapi eviction", kind: "documented" },
    ],
    faq: [
      { q: "Why did Bengal's partition migration last so long?", a: "Migration came in waves triggered by successive episodes of violence and insecurity, notably in 1950, 1964 and 1971, rather than in a single movement." },
      { q: "Where did East Bengali refugees settle?", a: "Mainly in West Bengal (especially around Kolkata), Tripura and Assam, with some resettled in other parts of India." },
    ],
    related: ["/history/partition-of-bengal/", "/history/bangladesh-liberation-war/", "/family-archives/"],
    refs: ["banglapedia", "census-india"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "formation-of-west-bengal",
    section: "history", kind: "history", period: "modern",
    title: "The Formation of West Bengal", titleBn: "পশ্চিমবঙ্গ গঠন",
    answer: "West Bengal came into being on 15 August 1947 as the Indian share of the partitioned province of Bengal. Its territory later grew with the merger of Cooch Behar in 1950, of Chandannagar from French rule in the mid-1950s, and of the Purulia area from Bihar in 1956.",
    body: [
      { heading: "Creation", paragraphs: [
        "With independence and partition, the western, Hindu-majority districts of Bengal formed the state of West Bengal within India, with Calcutta as its capital. Prafulla Chandra Ghosh became the first Chief Minister and was succeeded in 1948 by Bidhan Chandra Roy, who led the state until his death in 1962."
      ] },
      { heading: "Territorial changes", paragraphs: [
        "The princely state of Cooch Behar was merged into West Bengal in 1950. Chandannagar, a French settlement, was transferred to India and then incorporated into West Bengal. Under the States Reorganisation of 1956, a portion of Manbhum district of Bihar was transferred to West Bengal and became Purulia district."
      ] },
      { heading: "Calcutta to Kolkata", paragraphs: [
        "The state capital, Calcutta, was officially renamed Kolkata in 2001, reflecting its Bengali pronunciation."
      ] },
    ],
    timeline: [
      { date: "1947-08-15", label: "West Bengal created", kind: "documented" },
      { date: "1950", label: "Cooch Behar merged", kind: "documented" },
      { date: "1956", label: "Purulia transferred from Bihar", kind: "documented" },
      { date: "2001", label: "Calcutta renamed Kolkata", kind: "documented" },
    ],
    faq: [
      { q: "When was West Bengal formed?", a: "On 15 August 1947, when Bengal was partitioned at Indian independence." },
      { q: "Who was the first Chief Minister of West Bengal?", a: "Prafulla Chandra Ghosh, followed in 1948 by Bidhan Chandra Roy." },
    ],
    related: ["/history/partition-of-bengal/", "/history/refugee-migration/"],
    refs: ["banglapedia", "census-india"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "bangladesh-liberation-war",
    section: "history", kind: "history", period: "modern",
    title: "The Bangladesh Liberation War (1971)", titleBn: "বাংলাদেশের মুক্তিযুদ্ধ",
    answer: "The Bangladesh Liberation War of 1971 was the conflict in which East Pakistan won independence from Pakistan as Bangladesh. It began after the Pakistani army's crackdown of 25 March 1971 and ended with the surrender of Pakistani forces in Dhaka on 16 December 1971, after India entered the war in early December.",
    body: [
      { heading: "Background", paragraphs: [
        "Grievances in East Pakistan over language, economic disparity and political exclusion grew from the Language Movement of 1952 onwards. Sheikh Mujibur Rahman's Six-Point programme of 1966 demanded autonomy. In the 1970 general election the Awami League won an overall majority, but the transfer of power was postponed."
      ] },
      { heading: "The war", paragraphs: [
        "On the night of 25 March 1971 the Pakistani army launched Operation Searchlight in Dhaka. Independence was proclaimed, and a government-in-exile was formed at Mujibnagar in April. The Mukti Bahini (liberation forces) waged guerrilla war, and millions of refugees fled to India.",
        "Mass killings of civilians, including intellectuals, and widespread sexual violence took place. The total number of deaths is disputed, with estimates varying widely."
      ] },
      { heading: "Victory", paragraphs: [
        "India formally entered the war on 3 December 1971. On 16 December Pakistani forces surrendered in Dhaka to the joint command of Indian and Bangladeshi forces. The day is celebrated in Bangladesh as Victory Day, and 26 March as Independence Day."
      ] },
    ],
    timeline: [
      { date: "1966", label: "Six-Point programme", kind: "documented" },
      { date: "1970-12", label: "Awami League wins general election", kind: "documented" },
      { date: "1971-03-25", label: "Operation Searchlight", kind: "documented" },
      { date: "1971-03-26", label: "Independence Day of Bangladesh", kind: "documented" },
      { date: "1971-04-17", label: "Mujibnagar government sworn in", kind: "documented" },
      { date: "1971-12-03", label: "India enters the war", kind: "documented" },
      { date: "1971-12-16", label: "Surrender in Dhaka; Victory Day", kind: "documented" },
    ],
    faq: [
      { q: "When did Bangladesh become independent?", a: "Independence was declared on 26 March 1971, and the war ended with Pakistani surrender on 16 December 1971." },
      { q: "How many people died in the 1971 war?", a: "Estimates vary widely and remain disputed; no single figure is agreed by historians." },
    ],
    related: ["/language/language-movement-1952/", "/personalities/sheikh-mujibur-rahman/", "/history/refugee-migration/", "/history/partition-of-bengal/"],
    refs: ["banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "bengal-famine-1943",
    section: "history", kind: "history", period: "colonial",
    title: "The Bengal Famine of 1943", titleBn: "পঞ্চাশের মন্বন্তর",
    answer: "The Bengal famine of 1943, known in Bengali as Panchasher Manvantar after the Bengali year 1350, killed an estimated two to three million people during the Second World War. Its causes are debated, but historians emphasise wartime policy, inflation, disruption of rice supplies after the fall of Burma, and inadequate relief rather than a simple shortage of food.",
    body: [
      { heading: "Context", paragraphs: [
        "Japan's occupation of Burma in 1942 cut off rice imports, and a cyclone in October 1942 damaged crops in coastal Bengal. Wartime demand and military priorities, the removal or destruction of boats and rice in coastal areas, and rapid price inflation followed."
      ] },
      { heading: "Explanations", paragraphs: [
        "Amartya Sen's influential analysis argued that the famine stemmed from a collapse in the ability of rural labourers to buy food, rather than from an absolute fall in supply. Other historians stress crop disease, administrative failure and the decisions of the provincial and imperial governments. The relative weight of these causes remains debated."
      ] },
      { heading: "Memory", paragraphs: [
        "The famine is remembered through art and literature, including the sketches of Zainul Abedin and Chittaprosad and works of fiction and film."
      ] },
    ],
    timeline: [
      { date: "1942", label: "Fall of Burma; October cyclone", kind: "documented" },
      { date: "1943", label: "Famine at its height", kind: "documented" },
    ],
    faq: [
      { q: "How many people died in the 1943 Bengal famine?", a: "Estimates are commonly between about two and three million deaths." },
      { q: "What caused the Bengal famine of 1943?", a: "A combination of wartime policy, inflation, loss of Burmese rice, a cyclone and inadequate relief; historians debate the weight of each factor." },
    ],
    related: ["/history/freedom-movement-in-bengal/", "/history/partition-of-bengal/"],
    refs: ["banglapedia"],
    status: "fact_check_pending", updated: U,
  },
  {
    slug: "modern-bengali-identity",
    section: "history", kind: "history", period: "modern",
    title: "Modern Bengali Identity", titleBn: "আধুনিক বাঙালি পরিচয়",
    answer: "Modern Bengali identity is shared by people across Bangladesh, the Indian states of West Bengal and Tripura, parts of Assam and a worldwide diaspora. It is anchored above all in the Bengali language and its literature, while encompassing many religions, regions and communities.",
    body: [
      { heading: "A language-based identity", paragraphs: [
        "Bengali is among the most widely spoken languages in the world. The Language Movement of 1952 made language a defining political symbol, and 21 February is now observed by UNESCO as International Mother Language Day."
      ] },
      { heading: "Plurality", paragraphs: [
        "Bengalis include Muslims, Hindus, Buddhists, Christians and others, and Bengali culture draws on Shakta and Vaishnava devotion, Sufi and Baul traditions, folk religion and secular literary culture. Regional speech, cuisine and custom differ between east and west, often summarised in the playful contrast between 'Bangal' and 'Ghoti'."
      ] },
      { heading: "Diaspora", paragraphs: [
        "Significant Bengali communities live in the United Kingdom, the Middle East, North America and elsewhere, maintaining festivals, language schools and cultural organisations."
      ] },
    ],
    faq: [
      { q: "Where do Bengalis live?", a: "Mainly in Bangladesh, West Bengal, Tripura and Assam's Barak Valley, with a large diaspora worldwide." },
      { q: "What unites Bengali identity?", a: "Above all the Bengali language and its literary and cultural heritage, shared across religions and borders." },
    ],
    related: ["/language/bengali-language-history/", "/language/language-movement-1952/", "/history/partition-of-bengal/"],
    refs: ["banglapedia", "chatterji-odbl"],
    status: "fact_check_pending", updated: U,
  },
];
