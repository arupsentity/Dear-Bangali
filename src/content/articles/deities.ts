import type { Article } from "@/lib/types";

const base = { section: "deities", kind: "deity", status: "fact_check_pending", updated: "2026-12-05" } as const;

export const DEITY_ARTICLES: Article[] = [
  {
    ...base, slug: "goddess-durga", tradition: "shakta",
    title: "Goddess Durga", titleBn: "দেবী দুর্গা",
    answer: "Durga is the warrior form of the Goddess, celebrated for slaying the buffalo demon Mahishasura. In Bengal she is also welcomed as a beloved daughter returning home each autumn with her children, and her worship during Durga Puja is the largest festival of the Bengali year.",
    body: [
      { heading: "Origin story", paragraphs: [
        "In traditional narrative, most famously the Devi Mahatmya (part of the Markandeya Purana), the gods combine their powers to create the Goddess, who defeats Mahishasura after the gods themselves have failed. This story is recited during Durga Puja as the Chandi Path.",
        "Other narratives relate Durga to Parvati, wife of Shiva, and to the earlier Sati. Bengali tradition weaves these together so that the warrior goddess is also Uma, the daughter of the mountain king Himalaya and his queen Menaka.",
      ] },
      { heading: "Durga in Bengal", paragraphs: [
        "The Bengali image (pratima) typically shows Durga with ten arms, standing on her lion as she slays Mahishasura, flanked by Lakshmi, Saraswati, Ganesha and Kartikeya. The whole group is often framed under a single arch (ek-chala).",
        "Songs of homecoming (agamani) and farewell (bijaya) express the emotional story of Uma's annual visit to her parents' home and her return to Shiva in Kailash.",
      ] },
      { heading: "Art and image-making", paragraphs: [
        "Clay images are made by hereditary image-makers, most famously in Kumartuli in north Kolkata. Durga also appears in Patachitra scroll painting and in Kalighat painting, and on terracotta temple panels in rural Bengal.",
      ] },
    ],
    faq: [
      { q: "Why does Durga have ten arms?", a: "In the traditional narrative the gods each give her a weapon; the many arms express her combined power to protect against evil." },
      { q: "Who are the figures beside Durga in a Bengali puja?", a: "Usually Lakshmi, Saraswati, Ganesha and Kartikeya, regarded in Bengali tradition as her children." },
    ],
    related: ["/festivals/durga-puja/", "/religion/shaktism/", "/gods-and-goddesses/goddess-chandi/", "/culture/patachitra/", "/culture/kalighat-painting/"],
    refs: ["kinsley-goddesses", "unesco-durga-puja", "banglapedia"],
  },
  {
    ...base, slug: "goddess-kali", tradition: "shakta",
    title: "Goddess Kali", titleBn: "দেবী কালী",
    answer: "Kali is the fierce, dark form of the Goddess, who destroys evil and represents time and transformation. In Bengal she is worshipped above all as a loving Mother (Ma), especially on the new-moon night of Kali Puja and at temples such as Kalighat, Dakshineswar and Tarapith.",
    body: [
      { heading: "Origins and iconography", paragraphs: [
        "In the Devi Mahatmya, Kali emerges from the Goddess's brow in battle to destroy the demons Chanda and Munda and to consume the blood of Raktabija. Her characteristic image shows her with dark skin, a garland of heads, a protruding tongue and one foot on the recumbent Shiva.",
        "The common Bengali form, Dakshina Kali, raises one right hand in a gesture of fearlessness and the other in blessing, emphasising her protective and compassionate aspect.",
      ] },
      { heading: "Kali in Bengali devotion", paragraphs: [
        "From the eighteenth century, the Shyama Sangeet songs of Ramprasad Sen and later poets addressed Kali with intimacy and affection as Mother. Sri Ramakrishna's devotion to Kali at Dakshineswar made her widely known beyond Bengal.",
        "Kali is worshipped at household shrines, at community pujas and at cremation grounds, and Kali temples are found throughout Bengal.",
      ] },
      { heading: "Art", paragraphs: [
        "Kali is a frequent subject of Kalighat painting, which developed near the Kalighat temple in the nineteenth century, and of the clay images made for Kali Puja.",
      ] },
    ],
    faq: [
      { q: "Why does Kali stand on Shiva?", a: "Several traditional explanations exist; a common Bengali one relates that Shiva lay down in her path to calm her, and her protruding tongue expresses her recognition of him." },
      { q: "When is Kali Puja?", a: "On the new-moon night (amavasya) of the month of Kartik, usually in October or November, coinciding with Diwali." },
    ],
    related: ["/festivals/kali-puja/", "/temples/kalighat/", "/temples/dakshineswar-kali-temple/", "/temples/tarapith/", "/religion/shakta-tantra/", "/personalities/sri-ramakrishna/"],
    refs: ["kinsley-goddesses", "mcdaniel-offering-flowers"],
  },
  {
    ...base, slug: "goddess-saraswati", tradition: "shakta",
    title: "Goddess Saraswati", titleBn: "দেবী সরস্বতী",
    answer: "Saraswati is the goddess of learning, music, speech and the arts. In Bengal she is honoured on Vasant Panchami in the month of Magh, when students place their books before her image and young children often begin to learn their letters.",
    body: [
      { heading: "From river to goddess", paragraphs: [
        "Saraswati is praised in the Rigveda as a sacred river and later became identified with speech (vak) and wisdom. She is usually depicted in white, seated on a lotus or with a swan (hamsa), and holding a veena.",
      ] },
      { heading: "Saraswati in Bengal", paragraphs: [
        "Saraswati Puja is one of the most widely observed pujas in Bengali schools, colleges and homes. Students refrain from studying on the day, and in many families the ceremony of hate khori — a child's first writing of letters — is performed.",
        "In Bengali Durga Puja, Saraswati appears as one of Durga's children.",
      ] },
    ],
    faq: [
      { q: "What is hate khori?", a: "A ceremony, often held on Saraswati Puja, in which a young child is guided to write their first letters." },
    ],
    related: ["/festivals/saraswati-puja/", "/gods-and-goddesses/goddess-durga/", "/gods-and-goddesses/goddess-lakshmi/"],
    refs: ["kinsley-goddesses"],
  },
  {
    ...base, slug: "goddess-lakshmi", tradition: "shakta",
    title: "Goddess Lakshmi", titleBn: "দেবী লক্ষ্মী",
    answer: "Lakshmi is the goddess of prosperity, fortune and well-being, and the consort of Vishnu. In Bengal she is worshipped weekly in many households on Thursdays and especially on Kojagari Lakshmi Puja, the full-moon night after Durga Puja.",
    body: [
      { heading: "Lakshmi in tradition", paragraphs: [
        "In the Puranic story of the churning of the ocean, Lakshmi emerges from the waters and chooses Vishnu as her consort. She is shown seated on a lotus, often with an owl (pecha), her vahana in Bengal.",
      ] },
      { heading: "Household worship", paragraphs: [
        "Lakshmi is closely tied to the domestic world in Bengal. Women draw alpana — white rice-paste designs, often showing small footprints — to welcome her into the home, and recite the Lakshmi panchali, a vernacular verse narrative.",
        "As the goddess of the harvest, she is also associated with paddy and with the storage basket (lakshmir jhapi) kept in many homes.",
      ] },
    ],
    faq: [
      { q: "What does 'Kojagari' mean?", a: "It is popularly explained as 'who is awake?', from the belief that Lakshmi visits homes on that full-moon night and blesses those who keep vigil." },
    ],
    related: ["/festivals/lakshmi-puja/", "/gods-and-goddesses/lord-vishnu/", "/gods-and-goddesses/goddess-durga/"],
    refs: ["kinsley-goddesses"],
  },
  {
    ...base, slug: "lord-shiva", tradition: "shaiva",
    title: "Lord Shiva", titleBn: "শিব",
    answer: "Shiva is one of the principal deities of Hinduism, the ascetic god of destruction and renewal, and the consort of Parvati. In Bengal he is worshipped as a lingam in countless village temples and appears in folk literature as a gentle, unworldly householder.",
    body: [
      { heading: "Shiva in scripture and myth", paragraphs: [
        "Shiva is the great yogi of Mount Kailash, wearing ash, a crescent moon and a serpent, with the river Ganga flowing from his hair. Puranic stories describe his marriage to Sati and, after her death, to Parvati.",
      ] },
      { heading: "The Bengali Shiva", paragraphs: [
        "In Bengali Mangalkavya and folk song, Shiva is often an affectionately comic figure — poor, fond of hemp, dependent on his wife's patience — reflecting a domestic vision of the divine.",
        "Shiva is worshipped on Mondays and on Shivaratri, and is central to the Gajan festival in many districts.",
      ] },
    ],
    faq: [{ q: "What is the Bhairava at a Shakti Peetha?", a: "A form of Shiva traditionally associated with each Shakti Peetha as the Goddess's guardian consort." }],
    related: ["/religion/shaivism/", "/festivals/charak-gajan/", "/temples/bakreshwar/", "/temples/chandranath-temple-sitakunda/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "lord-vishnu", tradition: "vaishnava",
    title: "Lord Vishnu", titleBn: "বিষ্ণু",
    answer: "Vishnu is the Hindu preserver deity who, in traditional belief, descends as avatars such as Rama and Krishna to restore righteousness. Many fine stone images of Vishnu survive from Pala and Sena Bengal, and in the household he is widely worshipped as the shalagram stone or as Narayana.",
    body: [
      { heading: "Vishnu in Bengal's history", paragraphs: [
        "Sculptures of Vishnu, usually standing with conch, discus, mace and lotus and flanked by Lakshmi and Saraswati, are among the most common finds from early medieval Bengal. Several Sena kings described themselves as devotees of Vishnu.",
      ] },
      { heading: "Worship", paragraphs: [
        "Many Bengali households keep a shalagram, a fossil stone regarded as a form of Vishnu, which is worshipped daily. The Satyanarayan puja, popular across Bengal, is addressed to Vishnu as Narayana.",
      ] },
    ],
    faq: [{ q: "Who is Satyanarayan?", a: "A form of Vishnu worshipped in a popular household puja; in Bengal the tradition overlaps with the veneration of Satya Pir." }],
    related: ["/religion/vaishnavism/", "/gods-and-goddesses/lord-krishna/", "/gods-and-goddesses/goddess-lakshmi/", "/dynasties/sena-dynasty/"],
    refs: ["majumdar-hob-1", "banglapedia"],
  },
  {
    ...base, slug: "lord-krishna", tradition: "vaishnava",
    title: "Lord Krishna", titleBn: "শ্রীকৃষ্ণ",
    answer: "Krishna is regarded in Vaishnava tradition as an avatar of Vishnu or as the supreme deity himself. In Bengal, shaped by Chaitanya and Gaudiya Vaishnavism, he is worshipped above all as the youthful cowherd of Vrindavan, beloved of Radha.",
    body: [
      { heading: "The Krishna of Vrindavan", paragraphs: [
        "Bengali devotion focuses on Krishna's childhood and youth in Vrindavan — his pranks as the butter thief, his flute, and his love for Radha and the gopis — narrated in the Bhagavata Purana and in Bengali poetry.",
      ] },
      { heading: "Worship and festivals", paragraphs: [
        "Krishna is worshipped as Gopal, the child, in many homes, and as Radha-Krishna in temples. Janmashtami, Dol Jatra and Rash Purnima are major festivals; the terracotta temples of Bishnupur are richly decorated with Krishna narratives.",
      ] },
    ],
    faq: [{ q: "Why is Krishna important in Bengal?", a: "Largely because of the Gaudiya Vaishnava movement inspired by Chaitanya, which made devotion to Radha and Krishna central to Bengali religious culture." }],
    related: ["/gods-and-goddesses/radha/", "/religion/gaudiya-vaishnavism/", "/festivals/dol-jatra/", "/temples/bishnupur-terracotta-temples/", "/temples/mayapur/"],
    refs: ["dimock-hidden-moon", "mccutchion-temples"],
  },
  {
    ...base, slug: "radha", tradition: "vaishnava",
    title: "Radha", titleBn: "শ্রীরাধা",
    answer: "Radha is the beloved of Krishna and, in Gaudiya Vaishnava theology, the embodiment of supreme devotional love and of Krishna's own divine energy. Her longing for Krishna is one of the great themes of Bengali poetry and song.",
    body: [
      { heading: "Radha in literature", paragraphs: [
        "Radha is prominent in Jayadeva's Gita Govinda and in the medieval padavali poetry associated with Chandidas and Vidyapati. Bengali poets developed elaborate stages of her love — longing, union, separation — that later shaped kirtan performance.",
      ] },
      { heading: "Radha in theology", paragraphs: [
        "In Gaudiya Vaishnavism Radha is worshipped together with Krishna, and Chaitanya is traditionally understood as the combined form of Radha and Krishna. Her love is presented as the model for the devotee's relationship with God.",
      ] },
    ],
    faq: [{ q: "Is Radha mentioned in the Bhagavata Purana?", a: "The Bhagavata Purana does not name her explicitly; her prominence comes largely from later poetry and from regional devotional traditions." }],
    related: ["/gods-and-goddesses/lord-krishna/", "/religion/gaudiya-vaishnavism/", "/festivals/dol-jatra/"],
    refs: ["dimock-hidden-moon", "sen-sahitya"],
  },
  {
    ...base, slug: "lord-ganesha", tradition: "shaiva",
    title: "Lord Ganesha", titleBn: "গণেশ",
    answer: "Ganesha, the elephant-headed son of Shiva and Parvati, is the remover of obstacles and is invoked at the start of rituals and new ventures. In Bengal he appears as one of Durga's children and is honoured by traders, notably at the start of the Bengali new year.",
    body: [
      { heading: "Ganesha in Bengal", paragraphs: [
        "On Poila Boishakh many businesses worship Ganesha and Lakshmi and open a new account book (haal khata). In the Bengali Durga Puja group Ganesha stands beside the Kola Bou, a banana plant dressed as a bride and identified with the goddess, which is popularly though inaccurately called his wife.",
      ] },
      { heading: "Iconography", paragraphs: [
        "He is shown with an elephant head, a large belly and a mouse as his vahana, often holding a sweet. Traditional stories of how he gained his elephant head vary between Puranic texts.",
      ] },
    ],
    faq: [{ q: "Who is the Kola Bou?", a: "A banana plant bathed and dressed in a sari on the morning of Saptami; she represents the goddess in her plant form (Navapatrika) rather than being Ganesha's wife." }],
    related: ["/gods-and-goddesses/goddess-durga/", "/festivals/poila-boishakh/", "/festivals/durga-puja/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "kartikeya", tradition: "shaiva",
    title: "Kartikeya (Kartik)", titleBn: "কার্তিক",
    answer: "Kartikeya, known in Bengal as Kartik, is the son of Shiva and Parvati and the commander of the gods' army. In Bengal he is depicted as a handsome young man on a peacock, appears beside Durga, and is worshipped on the last day of the month of Kartik.",
    body: [
      { heading: "Kartik in Bengali tradition", paragraphs: [
        "Unlike in South India, where he is widely worshipped as Murugan, Kartik in Bengal is a more domestic figure. Kartik Puja is observed with particular enthusiasm in some localities, such as Katwa in Purba Bardhaman, and by families wishing for sons.",
      ] },
      { heading: "Image", paragraphs: [
        "He is shown as a youthful, often moustached figure with bow and arrows, riding a peacock — an image familiar from Durga Puja pandals.",
      ] },
    ],
    faq: [{ q: "When is Kartik Puja?", a: "On Kartik Sankranti, the last day of the Bengali month of Kartik, usually in mid-November." }],
    related: ["/gods-and-goddesses/goddess-durga/", "/gods-and-goddesses/lord-shiva/"],
    refs: ["banglapedia"],
  },
  {
    ...base, slug: "goddess-manasa", tradition: "folk",
    title: "Goddess Manasa", titleBn: "দেবী মনসা",
    answer: "Manasa is the Bengali goddess of snakes, worshipped for protection from snakebite and for fertility and prosperity. Her struggle to win the worship of the merchant Chand Sadagar, and the story of Behula and Lakhindar, are told in the Manasa Mangal poems.",
    body: [
      { heading: "A goddess of the land", paragraphs: [
        "Manasa's worship is especially strong in rural Bengal, where snakes posed a real danger during the monsoon. She is often represented by a pot (ghat), a branch of the sij (euphorbia) plant, or an image with hooded snakes.",
      ] },
      { heading: "The Manasa Mangal", paragraphs: [
        "In the Mangalkavya narrative, Manasa seeks the devotion of Chand Sadagar, a staunch Shiva devotee, and brings misfortune upon him. His son Lakhindar dies of snakebite on his wedding night, and his bride Behula's journey on a raft to restore him to life is one of the best-loved stories of Bengal.",
      ] },
      { heading: "Worship", paragraphs: [
        "Manasa is worshipped particularly in the months of Shraban and Bhadra, and on Nag Panchami in some regions. Manasa songs and performances (bhasan) remain part of rural festival culture.",
      ] },
    ],
    faq: [{ q: "Who is Behula?", a: "The heroine of the Manasa Mangal, celebrated for her devotion and courage in bringing her husband Lakhindar back to life." }],
    related: ["/folklore/manasa-mangal/", "/religion/folk-religion-of-bengal/"],
    refs: ["sen-sahitya", "mcdaniel-offering-flowers"],
  },
  {
    ...base, slug: "goddess-chandi", tradition: "shakta",
    title: "Goddess Chandi", titleBn: "দেবী চণ্ডী",
    answer: "Chandi is a powerful form of the Goddess, identified with Durga in Sanskrit tradition and also worshipped in Bengal as a folk goddess of hunters, merchants and households. Her vernacular legends are told in the Chandi Mangal, most famously by the poet Mukundaram Chakravarti.",
    body: [
      { heading: "Two faces of Chandi", paragraphs: [
        "In the Sanskrit Devi Mahatmya — itself often called the Chandi — the goddess is the cosmic warrior who defeats the demons. In Bengali village tradition, Chandi is also a local goddess, sometimes worshipped as Mangal Chandi on Tuesdays for the welfare of the family.",
      ] },
      { heading: "The Chandi Mangal", paragraphs: [
        "The Chandi Mangal tells two linked stories: of the hunter Kalketu and his wife Phullara, whom Chandi raises to royalty, and of the merchant Dhanapati and his son Srimanta. The poems offer vivid pictures of medieval Bengali society.",
      ] },
    ],
    faq: [{ q: "What is the Chandi Path?", a: "The recitation of the Devi Mahatmya, performed during Durga Puja and other Goddess worship." }],
    related: ["/folklore/chandi-mangal/", "/gods-and-goddesses/goddess-durga/", "/religion/shaktism/"],
    refs: ["sen-sahitya", "kinsley-goddesses"],
  },
  {
    ...base, slug: "shitala", tradition: "folk",
    title: "Goddess Shitala", titleBn: "দেবী শীতলা",
    answer: "Shitala, 'the cool one', is a goddess associated with smallpox, pox diseases and fever, worshipped across Bengal and North India for protection from illness. She is usually shown riding a donkey and carrying a broom and a pot of cooling water.",
    body: [
      { heading: "Worship and meaning", paragraphs: [
        "Shitala is both feared and loved: illness was traditionally understood as her presence, and worship aimed to cool and pacify her. Her shrines are common in villages and in urban neighbourhoods.",
        "Shitala Mangal poems and songs record her legends. Her worship continued after the eradication of smallpox, often extended to other diseases.",
      ] },
    ],
    faq: [{ q: "Why is Shitala called 'the cool one'?", a: "Her name refers to cooling, contrasting with the heat of fever; worship seeks to soothe the illness she is believed to control." }],
    related: ["/religion/folk-religion-of-bengal/", "/gods-and-goddesses/goddess-manasa/"],
    refs: ["mcdaniel-offering-flowers"],
  },
  {
    ...base, slug: "dharmathakur", tradition: "folk",
    title: "Dharmathakur", titleBn: "ধর্মঠাকুর",
    answer: "Dharmathakur is a deity worshipped mainly in the western districts of Bengal (the Rarh region), often in the form of a stone or a tortoise-shaped image. His worship, recorded in the Dharma Mangal poems, has drawn scholarly discussion about possible links with Buddhist and pre-Brahmanical traditions.",
    body: [
      { heading: "Worship", paragraphs: [
        "Dharmathakur is commonly represented by an aniconic stone, sometimes smeared with vermilion. His priests have often come from communities outside the Brahmin fold, and offerings of terracotta horses are a distinctive feature of his worship in some areas.",
        "The Gajan festival in many Rarh villages is dedicated to Dharma rather than Shiva.",
      ] },
      { heading: "Interpretations", paragraphs: [
        "Earlier scholars suggested that Dharma worship preserved elements of Buddhism; others have questioned this. Dear Bangali presents these as scholarly interpretations, not established fact.",
      ] },
    ],
    faq: [{ q: "Where is Dharmathakur worshipped?", a: "Mainly in the districts of the Rarh region such as Bankura, Birbhum, Bardhaman, Hooghly and Medinipur." }],
    related: ["/religion/folk-religion-of-bengal/", "/festivals/charak-gajan/", "/ancient-bengal/rarh/"],
    refs: ["sen-sahitya", "banglapedia"],
  },
];
