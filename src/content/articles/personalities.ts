import type { Article } from "@/lib/types";

// Biographies — drafts awaiting fact-check. Dates are given only where widely established;
// disputed dates carry a datesNote. Birthplace coordinates are approximate.
const U = "2026-12-05";
const base = { section: "personalities", kind: "personality", status: "fact_check_pending", updated: U } as const;

export const PERSONALITY_ARTICLES: Article[] = [
  {
    ...base, slug: "rabindranath-tagore", period: "colonial",
    title: "Rabindranath Tagore", titleBn: "রবীন্দ্রনাথ ঠাকুর",
    answer: "Rabindranath Tagore (1861–1941) was a Bengali poet, songwriter, novelist, playwright, painter and educator, and in 1913 became the first non-European to win the Nobel Prize in Literature. He composed the national anthems of both India and Bangladesh and founded Visva-Bharati at Santiniketan.",
    person: { born: "1861-05-07", died: "1941-08-07", birthplace: "Jorasanko, Calcutta", occupation: ["Poet", "Composer", "Novelist", "Educator", "Painter"] },
    geo: { lat: 22.586, lng: 88.359, approximate: true, district: "Kolkata", country: "IN" },
    body: [
      { heading: "Early life", paragraphs: [
        "Tagore was born into the prominent Tagore family of Jorasanko, Calcutta, the son of Debendranath Tagore, a leader of the Brahmo Samaj. He was educated largely at home and briefly studied in England."
      ] },
      { heading: "Literary work", paragraphs: [
        "His output spans poetry, more than two thousand songs (Rabindra Sangeet), short stories, novels such as Gora and Ghare Baire, plays and essays. The English Gitanjali, his own translations of selected poems, brought him international fame and the 1913 Nobel Prize.",
        "Jana Gana Mana became India's national anthem and Amar Sonar Bangla Bangladesh's."
      ] },
      { heading: "Education and public life", paragraphs: [
        "He founded a school at Santiniketan in 1901, which grew into Visva-Bharati University. He renounced his knighthood in 1919 in protest at the Jallianwala Bagh massacre. In later life he took up painting."
      ] },
    ],
    timeline: [
      { date: "1861-05-07", label: "Born in Calcutta", kind: "documented" },
      { date: "1901", label: "Founds school at Santiniketan", kind: "documented" },
      { date: "1913", label: "Nobel Prize in Literature", kind: "documented" },
      { date: "1919", label: "Renounces knighthood", kind: "documented" },
      { date: "1941-08-07", label: "Dies in Calcutta", kind: "documented" },
    ],
    facts: [{ label: "Nobel Prize", value: "Literature, 1913" }, { label: "National anthems", value: "India and Bangladesh" }],
    faq: [
      { q: "When did Tagore win the Nobel Prize?", a: "In 1913, for literature, largely on the strength of Gitanjali." },
      { q: "Which national anthems did Tagore write?", a: "Jana Gana Mana (India) and Amar Sonar Bangla (Bangladesh)." },
    ],
    related: ["/history/bengal-renaissance/", "/literature/modern-bengali-poetry/", "/history/partition-of-bengal-1905/"],
    refs: ["tagore-nobel", "banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "kazi-nazrul-islam", period: "colonial",
    title: "Kazi Nazrul Islam", titleBn: "কাজী নজরুল ইসলাম",
    answer: "Kazi Nazrul Islam (1899–1976) was a Bengali poet, songwriter and musician known as the 'Rebel Poet' for his poem Bidrohi. He composed thousands of songs, known as Nazrul Geeti, and is the national poet of Bangladesh.",
    person: { born: "1899-05-24", died: "1976-08-29", birthplace: "Churulia, Bardhaman", occupation: ["Poet", "Composer", "Journalist"] },
    geo: { lat: 23.78, lng: 87.08, approximate: true, district: "Paschim Bardhaman", country: "IN" },
    body: [
      { heading: "Life", paragraphs: [
        "Born in Churulia into a poor Muslim family, Nazrul worked at various jobs as a youth and served in the British Indian Army during the First World War. He then settled in Calcutta as a writer and journalist."
      ] },
      { heading: "Work", paragraphs: [
        "His poem Bidrohi ('The Rebel'), published in 1922, made him famous. He edited the periodical Dhumketu and was imprisoned for his anti-colonial writing. His songs range across devotional Islamic and Hindu themes, love songs and ghazals, reflecting a commitment to harmony between communities."
      ] },
      { heading: "Later years", paragraphs: [
        "A serious illness in 1942 left him unable to work. In 1972 he was brought to Dhaka, where he was honoured as national poet and where he died in 1976."
      ] },
    ],
    faq: [
      { q: "Why is Nazrul called the Rebel Poet?", a: "Because of his celebrated poem Bidrohi ('The Rebel') and his anti-colonial, anti-oppression writing." },
      { q: "Is Nazrul the national poet of Bangladesh?", a: "Yes, he is recognised as the national poet of Bangladesh." },
    ],
    related: ["/personalities/rabindranath-tagore/", "/literature/modern-bengali-poetry/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "subhas-chandra-bose", period: "colonial",
    title: "Netaji Subhas Chandra Bose", titleBn: "নেতাজি সুভাষচন্দ্র বসু",
    answer: "Subhas Chandra Bose (born 1897), known as Netaji, was an Indian nationalist leader from Bengal who twice served as president of the Indian National Congress and later led the Indian National Army against British rule during the Second World War. He is reported to have died after an air crash in Taiwan in August 1945, though this has long been disputed by some.",
    person: { born: "1897-01-23", died: "1945-08-18", birthplace: "Cuttack, Odisha", occupation: ["Nationalist leader"], datesNote: "Death date is the commonly reported date following an air crash in Taihoku (Taipei); the circumstances have been the subject of public dispute and official inquiries." },
    geo: { lat: 20.46, lng: 85.88, approximate: true, district: "Cuttack", country: "IN" },
    body: [
      { heading: "Early career", paragraphs: [
        "Born in Cuttack to a Bengali family, Bose studied in Calcutta and Cambridge and qualified for the Indian Civil Service, which he resigned in 1921 to join the freedom movement, working closely with Chittaranjan Das."
      ] },
      { heading: "Congress and break", paragraphs: [
        "He was elected Congress president in 1938 and again in 1939, but differences with Gandhi and the party leadership led to his resignation and the founding of the Forward Bloc."
      ] },
      { heading: "Indian National Army", paragraphs: [
        "Escaping house arrest in 1941, he sought support from Germany and then Japan. In 1943 he took command of the Indian National Army in South-East Asia and proclaimed the Provisional Government of Free India (Azad Hind)."
      ] },
    ],
    faq: [
      { q: "Why is Bose called Netaji?", a: "Netaji means 'respected leader', a title by which he became widely known." },
      { q: "How did Subhas Chandra Bose die?", a: "He is reported to have died after an air crash in Taipei in August 1945; this account has been disputed and examined by several inquiries." },
    ],
    related: ["/history/freedom-movement-in-bengal/"],
    refs: ["banglapedia", "nai-abhilekh"],
  },
  {
    ...base, slug: "swami-vivekananda", period: "colonial",
    title: "Swami Vivekananda", titleBn: "স্বামী বিবেকানন্দ",
    answer: "Swami Vivekananda (1863–1902), born Narendranath Datta in Calcutta, was a Hindu monk and the chief disciple of Sri Ramakrishna. He introduced Vedanta to Western audiences, notably at the Parliament of the World's Religions in Chicago in 1893, and founded the Ramakrishna Mission.",
    person: { born: "1863-01-12", died: "1902-07-04", birthplace: "Calcutta", occupation: ["Monk", "Philosopher"] },
    body: [
      { heading: "Early life", paragraphs: [
        "Narendranath Datta was educated in Calcutta and was drawn to the Brahmo Samaj before meeting Ramakrishna at Dakshineswar, who became his guru."
      ] },
      { heading: "Mission", paragraphs: [
        "After Ramakrishna's death he travelled across India as a wandering monk. His address in Chicago in 1893 brought him international recognition. In 1897 he founded the Ramakrishna Mission, and Belur Math became its headquarters."
      ] },
      { heading: "Legacy", paragraphs: [
        "He emphasised service to humanity as worship and the harmony of religions. His birthday is observed in India as National Youth Day."
      ] },
    ],
    faq: [
      { q: "What was Vivekananda's original name?", a: "Narendranath Datta." },
      { q: "When did Vivekananda speak in Chicago?", a: "At the Parliament of the World's Religions in September 1893." },
    ],
    related: ["/personalities/sri-ramakrishna/", "/history/bengal-renaissance/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "sri-ramakrishna", period: "colonial",
    title: "Sri Ramakrishna Paramahamsa", titleBn: "শ্রীরামকৃষ্ণ পরমহংস",
    answer: "Sri Ramakrishna (1836–1886) was a Bengali mystic and saint who served as a priest at the Kali temple at Dakshineswar. Revered for his intense devotion to the goddess Kali and his teaching that many religious paths lead to the same truth, he inspired the movement carried forward by Swami Vivekananda.",
    person: { born: "1836-02-18", died: "1886-08-16", birthplace: "Kamarpukur, Hooghly", occupation: ["Mystic", "Spiritual teacher"] },
    geo: { lat: 22.91, lng: 87.65, approximate: true, district: "Hooghly", country: "IN" },
    body: [
      { heading: "Life", paragraphs: [
        "Born Gadadhar Chattopadhyay in the village of Kamarpukur, he became a priest at the Dakshineswar Kali temple founded by Rani Rashmoni near Calcutta. His wife, Sarada Devi, is herself revered as the Holy Mother."
      ] },
      { heading: "Spiritual practice", paragraphs: [
        "He practised various Hindu disciplines, including Tantric and Vedantic paths, and according to accounts by his disciples also explored Islamic and Christian devotion. His conversations were recorded by Mahendranath Gupta in the Sri Sri Ramakrishna Kathamrita."
      ] },
    ],
    faq: [
      { q: "Where did Ramakrishna live?", a: "Chiefly at the Dakshineswar Kali temple near Kolkata." },
      { q: "Who recorded Ramakrishna's teachings?", a: "Mahendranath Gupta, in the Sri Sri Ramakrishna Kathamrita." },
    ],
    related: ["/personalities/swami-vivekananda/", "/religion/shaktism/"],
    refs: ["banglapedia", "mcdaniel-offering-flowers"],
  },
  {
    ...base, slug: "raja-ram-mohan-roy", period: "colonial",
    title: "Raja Ram Mohan Roy", titleBn: "রাজা রামমোহন রায়",
    answer: "Raja Ram Mohan Roy (1772–1833) was a Bengali scholar and social and religious reformer, often called the father of the Bengal Renaissance. He founded the Brahmo Sabha in 1828 and campaigned successfully against sati.",
    person: { born: "1772", died: "1833-09-27", birthplace: "Radhanagar, Hooghly", occupation: ["Reformer", "Scholar"], datesNote: "Birth year is usually given as 1772; some sources give 1774." },
    body: [
      { heading: "Scholar", paragraphs: [
        "Ram Mohan Roy studied Persian, Arabic and Sanskrit and later English. He worked for the East India Company before settling in Calcutta in 1815, where he published translations of the Upanishads and wrote in favour of monotheism."
      ] },
      { heading: "Reformer", paragraphs: [
        "He campaigned against sati, which was declared illegal in 1829, and supported modern education. In 1828 he founded the Brahmo Sabha, later the Brahmo Samaj."
      ] },
      { heading: "Final years", paragraphs: [
        "Given the title 'Raja' by the Mughal emperor Akbar II, he travelled to England as the emperor's envoy and died in Bristol in 1833."
      ] },
    ],
    faq: [
      { q: "What is Ram Mohan Roy known for?", a: "Founding the Brahmo Sabha and campaigning against sati and for modern education." },
    ],
    related: ["/history/bengal-renaissance/", "/history/social-reform-movements/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "ishwar-chandra-vidyasagar", period: "colonial",
    title: "Ishwar Chandra Vidyasagar", titleBn: "ঈশ্বরচন্দ্র বিদ্যাসাগর",
    answer: "Ishwar Chandra Vidyasagar (1820–1891) was a Sanskrit scholar, educator and social reformer whose campaign led to the Hindu Widows' Remarriage Act of 1856. He reformed Bengali prose and the alphabet primer, notably with Barnaparichay.",
    person: { born: "1820-09-26", died: "1891-07-29", birthplace: "Birsingha, Midnapore", occupation: ["Scholar", "Educator", "Reformer"] },
    body: [
      { heading: "Scholar and educator", paragraphs: [
        "Born Ishwar Chandra Bandyopadhyay, he earned the title Vidyasagar ('ocean of learning') at Sanskrit College, Calcutta, which he later headed. His primer Barnaparichay remains a foundation of Bengali literacy."
      ] },
      { heading: "Reformer", paragraphs: [
        "He campaigned for widow remarriage, citing scripture, and against polygamy and child marriage, and helped found schools for girls across Bengal."
      ] },
    ],
    faq: [
      { q: "What did Vidyasagar do for widows?", a: "His campaign led to the Hindu Widows' Remarriage Act of 1856." },
      { q: "What is Barnaparichay?", a: "Vidyasagar's Bengali alphabet primer, still widely used." },
    ],
    related: ["/history/social-reform-movements/", "/language/bengali-script/", "/history/bengal-renaissance/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "bankim-chandra-chattopadhyay", period: "colonial",
    title: "Bankim Chandra Chattopadhyay", titleBn: "বঙ্কিমচন্দ্র চট্টোপাধ্যায়",
    answer: "Bankim Chandra Chattopadhyay (1838–1894) was a Bengali novelist and essayist, a founding figure of the Bengali novel. His novel Anandamath contains the song Vande Mataram, India's national song.",
    person: { born: "1838-06-27", died: "1894-04-08", birthplace: "Kanthalpara, Naihati", occupation: ["Novelist", "Essayist", "Civil servant"] },
    geo: { lat: 22.89, lng: 88.42, approximate: true, district: "North 24 Parganas", country: "IN" },
    body: [
      { heading: "Career", paragraphs: [
        "Among the first graduates of the University of Calcutta, Bankim served as a deputy magistrate in the colonial administration while writing."
      ] },
      { heading: "Works", paragraphs: [
        "His first Bengali novel, Durgeshnandini (1865), was followed by Kapalkundala, Bishabriksha and Anandamath (1882). He founded the journal Bangadarshan in 1872."
      ] },
    ],
    faq: [
      { q: "Who wrote Vande Mataram?", a: "Bankim Chandra Chattopadhyay; it appears in his novel Anandamath." },
    ],
    related: ["/literature/bengali-novel/", "/history/bengal-renaissance/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "jagadish-chandra-bose", period: "colonial",
    title: "Jagadish Chandra Bose", titleBn: "জগদীশচন্দ্র বসু",
    answer: "Sir Jagadish Chandra Bose (1858–1937) was a physicist and plant physiologist from Bengal who pioneered research on radio and microwave optics and studied the responses of plants to stimuli. He founded the Bose Institute in Calcutta in 1917.",
    person: { born: "1858-11-30", died: "1937-11-23", birthplace: "Mymensingh", occupation: ["Physicist", "Biologist"] },
    body: [
      { heading: "Physics", paragraphs: [
        "After studying in Calcutta and Cambridge, Bose became a professor at Presidency College. In the 1890s he conducted experiments on millimetre-wavelength electromagnetic waves, work now recognised as pioneering in microwave research."
      ] },
      { heading: "Plant physiology", paragraphs: [
        "He later investigated the electrical responses of plants, devising sensitive instruments such as the crescograph to measure plant growth."
      ] },
    ],
    faq: [
      { q: "What did J. C. Bose invent?", a: "Among other instruments, the crescograph for measuring plant growth; he also pioneered microwave experiments." },
    ],
    related: ["/personalities/prafulla-chandra-ray/", "/personalities/satyendra-nath-bose/", "/history/bengal-renaissance/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "prafulla-chandra-ray", period: "colonial",
    title: "Acharya Prafulla Chandra Ray", titleBn: "আচার্য প্রফুল্লচন্দ্র রায়",
    answer: "Prafulla Chandra Ray (1861–1944) was a Bengali chemist, educator and entrepreneur who founded Bengal Chemicals, one of India's first pharmaceutical companies, and wrote A History of Hindu Chemistry. He is known for his work on mercurous nitrite.",
    person: { born: "1861-08-02", died: "1944-06-16", birthplace: "Raruli-Katipara, Khulna", occupation: ["Chemist", "Educator", "Industrialist"] },
    body: [
      { heading: "Science", paragraphs: [
        "After a doctorate from Edinburgh, Ray taught chemistry at Presidency College, Calcutta, where he trained a generation of Indian chemists. His 1896 work on mercurous nitrite brought him recognition."
      ] },
      { heading: "Industry and society", paragraphs: [
        "He founded Bengal Chemicals and Pharmaceutical Works to promote Indian industry, and was active in famine and flood relief."
      ] },
    ],
    faq: [
      { q: "What company did P. C. Ray found?", a: "Bengal Chemicals and Pharmaceutical Works." },
    ],
    related: ["/personalities/jagadish-chandra-bose/", "/history/bengal-renaissance/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "begum-rokeya", period: "colonial",
    title: "Begum Rokeya Sakhawat Hossain", titleBn: "বেগম রোকেয়া সাখাওয়াত হোসেন",
    answer: "Begum Rokeya (1880–1932) was a Bengali writer, educator and pioneer of women's rights, best known for the feminist utopia Sultana's Dream and for founding a girls' school in Calcutta. Her birthday and death anniversary, 9 December, is observed as Rokeya Day in Bangladesh.",
    person: { born: "1880-12-09", died: "1932-12-09", birthplace: "Pairaband, Rangpur", occupation: ["Writer", "Educator", "Social reformer"] },
    body: [
      { heading: "Writing", paragraphs: [
        "Largely self-taught with the encouragement of her elder brother and her husband, Rokeya wrote essays and fiction in Bengali and English. Sultana's Dream (1905) imagines a world in which women run society."
      ] },
      { heading: "Education", paragraphs: [
        "After her husband's death she founded the Sakhawat Memorial Girls' School, first in Bhagalpur and then in Calcutta, and founded Anjuman-e-Khawatin-e-Islam, an association for Muslim women."
      ] },
    ],
    faq: [
      { q: "What is Sultana's Dream?", a: "A feminist utopian story by Begum Rokeya, published in 1905, imagining a society run by women." },
    ],
    related: ["/history/social-reform-movements/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "chaitanya-mahaprabhu", period: "sultanate",
    title: "Chaitanya Mahaprabhu", titleBn: "শ্রীচৈতন্য মহাপ্রভু",
    answer: "Chaitanya Mahaprabhu (1486–1534) was a Bengali saint and the founding inspiration of Gaudiya Vaishnavism, which centres on devotion to Krishna, especially through congregational chanting (kirtan). Born in Nabadwip, he spent his later life in Puri.",
    person: { born: "1486", died: "1534", birthplace: "Nabadwip, Nadia", occupation: ["Saint", "Religious teacher"] },
    geo: { lat: 23.41, lng: 88.37, approximate: true, district: "Nadia", country: "IN" },
    tradition: "vaishnava",
    body: [
      { heading: "Life", paragraphs: [
        "Born Vishvambhar Mishra in Nabadwip, a centre of Sanskrit learning, he became known as a scholar before a profound religious transformation. He took sannyasa and became known as Krishna Chaitanya."
      ] },
      { heading: "Teaching", paragraphs: [
        "Chaitanya emphasised bhakti, loving devotion to Krishna, and the chanting of divine names, open to all regardless of caste. His followers regard him as an incarnation of Krishna and Radha combined. His life is recorded in hagiographies such as Krishnadasa Kaviraja's Chaitanya Charitamrita."
      ] },
    ],
    faq: [
      { q: "Where was Chaitanya born?", a: "In Nabadwip, Nadia district, West Bengal, in 1486." },
      { q: "What did Chaitanya teach?", a: "Devotion (bhakti) to Krishna, especially through the congregational chanting of divine names." },
    ],
    related: ["/religion/gaudiya-vaishnavism/", "/literature/vaishnava-padavali/", "/dynasties/hussain-shahi-dynasty/"],
    refs: ["banglapedia", "dimock-hidden-moon"],
  },
  {
    ...base, slug: "michael-madhusudan-dutt", period: "colonial",
    title: "Michael Madhusudan Dutt", titleBn: "মাইকেল মধুসূদন দত্ত",
    answer: "Michael Madhusudan Dutt (1824–1873) was a Bengali poet and dramatist who introduced blank verse (amitrakshar chhanda) and the sonnet into Bengali. His epic Meghnad Badh Kavya (1861) is a landmark of modern Bengali literature.",
    person: { born: "1824-01-25", died: "1873-06-29", birthplace: "Sagardari, Jessore", occupation: ["Poet", "Dramatist"] },
    body: [
      { heading: "Life", paragraphs: [
        "Educated at Hindu College, he converted to Christianity in 1843, taking the name Michael, and first wrote in English before turning to Bengali. He later studied law in England."
      ] },
      { heading: "Works", paragraphs: [
        "Meghnad Badh Kavya retells part of the Ramayana with sympathy for Ravana's son Meghnad. His Chaturdashpadi Kabitabali introduced the sonnet to Bengali."
      ] },
    ],
    faq: [
      { q: "What is Meghnad Badh Kavya?", a: "Madhusudan Dutt's 1861 epic in blank verse, based on an episode of the Ramayana." },
    ],
    related: ["/literature/modern-bengali-poetry/", "/history/bengal-renaissance/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "sarat-chandra-chattopadhyay", period: "colonial",
    title: "Sarat Chandra Chattopadhyay", titleBn: "শরৎচন্দ্র চট্টোপাধ্যায়",
    answer: "Sarat Chandra Chattopadhyay (1876–1938) was among the most popular Bengali novelists, known for sympathetic portraits of village life, women and social outcasts. His works include Devdas, Srikanta and Pather Dabi.",
    person: { born: "1876-09-15", died: "1938-01-16", birthplace: "Debanandapur, Hooghly", occupation: ["Novelist"] },
    body: [
      { heading: "Life", paragraphs: [
        "Sarat Chandra spent part of his early adulthood in Burma, working in Rangoon, before returning to Bengal and success as a writer."
      ] },
      { heading: "Works", paragraphs: [
        "His novels and stories, including Devdas, Parineeta, Srikanta and Charitraheen, criticised social orthodoxy. Pather Dabi was banned by the colonial government for its revolutionary sympathies. Many of his works have been adapted for film."
      ] },
    ],
    faq: [
      { q: "Who wrote Devdas?", a: "Sarat Chandra Chattopadhyay." },
    ],
    related: ["/literature/bengali-novel/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
  {
    ...base, slug: "satyendra-nath-bose", period: "colonial",
    title: "Satyendra Nath Bose", titleBn: "সত্যেন্দ্রনাথ বসু",
    answer: "Satyendra Nath Bose (1894–1974) was a Bengali physicist whose 1924 work on the statistics of photons, extended by Albert Einstein, became Bose–Einstein statistics. The class of particles called bosons is named after him.",
    person: { born: "1894-01-01", died: "1974-02-04", birthplace: "Calcutta", occupation: ["Physicist"] },
    body: [
      { heading: "Career", paragraphs: [
        "Bose studied at Presidency College, Calcutta, and taught at the universities of Calcutta and Dacca."
      ] },
      { heading: "Bose–Einstein statistics", paragraphs: [
        "In 1924, at Dacca, he derived Planck's radiation law using a new method of counting states. Einstein translated and published the paper and extended the idea, leading to Bose–Einstein statistics and the prediction of Bose–Einstein condensation."
      ] },
    ],
    faq: [
      { q: "Why are bosons named after S. N. Bose?", a: "Because particles obeying Bose–Einstein statistics, which he first formulated, are called bosons in his honour." },
    ],
    related: ["/personalities/jagadish-chandra-bose/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "satyajit-ray", period: "modern",
    title: "Satyajit Ray", titleBn: "সত্যজিৎ রায়",
    answer: "Satyajit Ray (1921–1992) was a Bengali filmmaker, writer and illustrator, widely regarded as one of the greatest directors in world cinema. His debut, Pather Panchali (1955), began the Apu Trilogy, and he received an honorary Academy Award in 1992.",
    person: { born: "1921-05-02", died: "1992-04-23", birthplace: "Calcutta", occupation: ["Film director", "Writer", "Illustrator", "Composer"] },
    body: [
      { heading: "Background", paragraphs: [
        "Ray came from a distinguished literary family: his grandfather was Upendrakishore Ray Chowdhury and his father the writer Sukumar Ray. He studied at Santiniketan and worked in advertising design."
      ] },
      { heading: "Films", paragraphs: [
        "Pather Panchali, based on Bibhutibhushan Bandyopadhyay's novel, won international acclaim. His many films include Charulata, Jalsaghar and Nayak."
      ] },
      { heading: "Writer", paragraphs: [
        "He created the detective Feluda and the scientist Professor Shonku, and revived the children's magazine Sandesh."
      ] },
    ],
    faq: [
      { q: "What was Satyajit Ray's first film?", a: "Pather Panchali (1955), the first part of the Apu Trilogy." },
    ],
    related: ["/literature/bengali-novel/", "/personalities/rabindranath-tagore/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "sheikh-mujibur-rahman", period: "modern",
    title: "Sheikh Mujibur Rahman", titleBn: "শেখ মুজিবুর রহমান",
    answer: "Sheikh Mujibur Rahman (1920–1975) was the leader of the Awami League and of the movement for Bangladesh's independence, and became the country's first leader after 1971. He is called Bangabandhu in Bangladesh and was assassinated in 1975.",
    person: { born: "1920-03-17", died: "1975-08-15", birthplace: "Tungipara, Gopalganj", occupation: ["Politician", "Statesman"] },
    geo: { lat: 22.90, lng: 89.90, approximate: true, district: "Gopalganj", country: "BD" },
    body: [
      { heading: "Political career", paragraphs: [
        "Mujib was active in student politics in Calcutta in the 1940s and in the Language Movement after partition. He led the Awami League and in 1966 put forward the Six-Point programme for autonomy."
      ] },
      { heading: "1971", paragraphs: [
        "After the Awami League won the 1970 election, his speech of 7 March 1971 in Dhaka became a defining moment of the independence struggle. He was arrested by the Pakistani army on 25–26 March and held in West Pakistan during the war, returning in January 1972."
      ] },
      { heading: "Death", paragraphs: [
        "He was killed with most of his family in a military coup on 15 August 1975. His legacy remains politically significant in Bangladesh."
      ] },
    ],
    faq: [
      { q: "What does Bangabandhu mean?", a: "'Friend of Bengal', the title by which Sheikh Mujibur Rahman is known in Bangladesh." },
    ],
    related: ["/history/bangladesh-liberation-war/", "/language/language-movement-1952/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "lalon", period: "colonial",
    title: "Lalon Fakir", titleBn: "লালন ফকির",
    answer: "Lalon (died 1890), also known as Lalon Shah or Lalon Fakir, was a Baul mystic, poet and songwriter whose songs reject divisions of caste and religion. His shrine at Cheuriya in Kushtia, Bangladesh, is a centre of Baul gatherings.",
    person: { died: "1890-10-17", occupation: ["Mystic", "Poet", "Songwriter"], datesNote: "His birth date, birthplace and family background are uncertain and disputed; 1774 is a traditionally cited birth year." },
    tradition: "baul",
    body: [
      { heading: "Life", paragraphs: [
        "Much of Lalon's early life is uncertain and surrounded by legend. He settled at Cheuriya near Kushtia, where he gathered disciples."
      ] },
      { heading: "Songs", paragraphs: [
        "Lalon's songs, transmitted orally and later written down, explore the search for the divine 'man of the heart' (moner manush) within the human body and question social and religious boundaries. They influenced later writers including Rabindranath Tagore."
      ] },
    ],
    faq: [
      { q: "Who was Lalon?", a: "A nineteenth-century Baul mystic and songwriter from Kushtia, whose songs challenge caste and religious divisions." },
    ],
    related: ["/personalities/rabindranath-tagore/"],
    refs: ["banglapedia", "dimock-hidden-moon"],
  },
  {
    ...base, slug: "atisha-dipankara", period: "early-medieval",
    title: "Atisha Dipankara Srijnana", titleBn: "অতীশ দীপঙ্কর শ্রীজ্ঞান",
    answer: "Atisha Dipankara Srijnana (c. 982–1054) was a Buddhist scholar from Bengal, associated with Vikramashila monastery, who travelled to Tibet in the 1040s and played a major role in the revival of Buddhism there. Tradition holds that he was born in Vikramapura.",
    person: { born: "c. 982", died: "1054", birthplace: "Vikramapura (traditional)", occupation: ["Buddhist scholar", "Teacher"], datesNote: "Birth year is approximate; birthplace is traditional." },
    tradition: "buddhist",
    body: [
      { heading: "Life", paragraphs: [
        "Atisha studied widely, including, according to Tibetan sources, a long journey to Suvarnadvipa in South-East Asia, and became a leading teacher at Vikramashila during the Pala period."
      ] },
      { heading: "Tibet", paragraphs: [
        "Invited by Tibetan rulers, he arrived in Tibet around 1042 and remained there until his death. His text Bodhipathapradipa ('Lamp for the Path to Enlightenment') was highly influential, and his disciples founded the Kadam tradition."
      ] },
    ],
    faq: [
      { q: "Why is Atisha important?", a: "He was a Pala-era Bengali Buddhist scholar who helped revive Buddhism in Tibet in the eleventh century." },
    ],
    related: ["/dynasties/pala-dynasty/"],
    refs: ["banglapedia", "majumdar-hob-1"],
  },
  {
    ...base, slug: "jibanananda-das", period: "modern",
    title: "Jibanananda Das", titleBn: "জীবনানন্দ দাশ",
    answer: "Jibanananda Das (1899–1954) was a Bengali poet regarded as one of the foremost modernists after Tagore. Known for the poems Banalata Sen and the collection Rupasi Bangla, his work evokes rural Bengal's landscape with melancholy and striking imagery.",
    person: { born: "1899-02-17", died: "1954-10-22", birthplace: "Barisal", occupation: ["Poet", "Teacher"] },
    body: [
      { heading: "Life", paragraphs: [
        "Born in Barisal, he taught English at several colleges. He lived much of his life in relative obscurity and died in Calcutta after being struck by a tram."
      ] },
      { heading: "Poetry", paragraphs: [
        "His collections include Dhusar Pandulipi and Banalata Sen. Rupasi Bangla, published after his death, celebrates Bengal's natural beauty. His reputation grew greatly after his death."
      ] },
    ],
    faq: [
      { q: "What is Jibanananda Das known for?", a: "Modernist Bengali poetry, especially Banalata Sen and Rupasi Bangla." },
    ],
    related: ["/literature/modern-bengali-poetry/"],
    refs: ["banglapedia", "sen-sahitya"],
  },
];
