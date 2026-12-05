import type { Article } from "@/lib/types";

// Language and literature — drafts awaiting fact-check.
const U = "2026-12-05";
const lang = { section: "language", kind: "language", status: "fact_check_pending", updated: U } as const;
const lit = { section: "literature", kind: "literature", status: "fact_check_pending", updated: U } as const;

export const LANGUAGE_LIT_ARTICLES: Article[] = [
  {
    ...lang, slug: "bengali-language-history",
    title: "History of the Bengali Language", titleBn: "বাংলা ভাষার ইতিহাস",
    answer: "Bengali (Bangla) is an Eastern Indo-Aryan language that developed from Magadhi Prakrit and its later Apabhramsha forms. Linguists usually divide its history into Old Bengali (represented by the Charyapada), Middle Bengali (roughly the fourteenth to eighteenth centuries) and Modern Bengali.",
    body: [
      { heading: "Origins", paragraphs: [
        "Bengali belongs to the eastern group of Indo-Aryan languages, alongside Assamese and Odia, with which it shares a common ancestry. Suniti Kumar Chatterji's The Origin and Development of the Bengali Language remains the classic study of its evolution."
      ] },
      { heading: "Old and Middle Bengali", paragraphs: [
        "The Charyapada, Buddhist mystical songs usually dated between about the eighth and twelfth centuries, are the earliest known specimens of the language, though their date and linguistic attribution are discussed. Middle Bengali literature includes the Srikrishnakirtan, Mangalkavya and Vaishnava poetry, as well as Bengali versions of the Ramayana and Mahabharata. The vocabulary absorbed many Persian and Arabic words during the Sultanate and Mughal periods."
      ] },
      { heading: "Modern Bengali", paragraphs: [
        "From the late eighteenth century, printing, prose writing and education transformed the language. Today Bengali is the state language of Bangladesh, one of the scheduled languages of India, and an official language of West Bengal and Tripura and of the Barak Valley in Assam. It is spoken by well over two hundred million people."
      ] },
    ],
    facts: [
      { label: "Family", value: "Indo-European › Indo-Aryan › Eastern" },
      { label: "Script", value: "Bengali (Eastern Nagari)" },
    ],
    faq: [
      { q: "Where does Bengali come from?", a: "It developed from Magadhi Prakrit and its Apabhramsha forms in eastern India." },
      { q: "What is the oldest Bengali text?", a: "The Charyapada, Buddhist songs usually dated between the eighth and twelfth centuries, are generally regarded as the earliest examples." },
    ],
    related: ["/literature/charyapada/", "/language/bengali-script/", "/language/bengali-dialects/", "/language/language-movement-1952/"],
    refs: ["chatterji-odbl", "sen-sahitya", "banglapedia"],
  },
  {
    ...lang, slug: "bengali-script",
    title: "The Bengali Script", titleBn: "বাংলা লিপি",
    answer: "The Bengali script is an abugida derived from the ancient Brahmi script through intermediate eastern forms. Used for Bengali and, with small differences, for Assamese and other languages, it took its standard printed form between the late eighteenth and nineteenth centuries.",
    body: [
      { heading: "Origins", paragraphs: [
        "Like other Indian scripts, Bengali descends from Brahmi. Scholars trace its development through eastern variants of the Gupta and Siddhamatrika scripts to a recognisably Bengali form by around the eleventh or twelfth century."
      ] },
      { heading: "Structure", paragraphs: [
        "Each consonant carries an inherent vowel, modified by vowel signs (kar) placed before, after, above or below it. Consonant clusters are written as conjuncts (juktakkhor). Most letters hang from a horizontal headstroke, the matra."
      ] },
      { heading: "Printing and standardisation", paragraphs: [
        "Movable Bengali type was cut for Nathaniel Brassey Halhed's grammar of 1778, with Charles Wilkins and the craftsman Panchanan Karmakar. The Serampore Mission Press expanded printing in Bengali. Vidyasagar's primer Barnaparichay standardised the alphabet as taught to children."
      ] },
    ],
    faq: [
      { q: "Is Bengali script the same as Assamese script?", a: "They are nearly identical, differing in a few letters, and are sometimes together called the Eastern Nagari script." },
      { q: "What is a juktakkhor?", a: "A conjunct letter formed when two or more consonants combine without an intervening vowel." },
    ],
    related: ["/language/bengali-language-history/", "/personalities/ishwar-chandra-vidyasagar/"],
    refs: ["chatterji-odbl", "banglapedia"],
  },
  {
    ...lang, slug: "bengali-dialects",
    title: "Bengali Dialects", titleBn: "বাংলা উপভাষা",
    answer: "Bengali has many regional dialects, conventionally grouped into Rarhi (western-central), Bangali (eastern), Varendri (northern), Kamrupi or Rangpuri (north-eastern) and Jharkhandi or Manbhumi (western). Sylheti and Chittagonian differ so much from standard Bengali that many linguists treat them as separate languages.",
    body: [
      { heading: "Classification", paragraphs: [
        "Classifications vary between scholars, but the groupings above, following Suniti Kumar Chatterji and later linguists, are widely used. Dialects differ in pronunciation, verb forms and vocabulary."
      ] },
      { heading: "The standard language", paragraphs: [
        "Standard colloquial Bengali developed from the speech of the region along the Bhagirathi, around Nadia and Calcutta. It is used across Bangladesh and India in education and media, alongside regional speech."
      ] },
      { heading: "Bangal and Ghoti", paragraphs: [
        "In West Bengal, families of East Bengali origin (Bangal) and of West Bengali origin (Ghoti) traditionally distinguish themselves partly by speech — a cultural rivalry also played out in football and food."
      ] },
    ],
    faq: [
      { q: "Is Sylheti a dialect of Bengali?", a: "It is often described as one, but many linguists consider it a separate, closely related language." },
    ],
    related: ["/language/bengali-language-history/", "/language/sadhu-and-cholito-bhasha/"],
    refs: ["chatterji-odbl", "banglapedia"],
  },
  {
    ...lang, slug: "language-movement-1952", period: "modern",
    title: "The Language Movement (1952)", titleBn: "ভাষা আন্দোলন",
    answer: "The Language Movement was the campaign in East Bengal (then part of Pakistan) for Bengali to be recognised as a state language alongside Urdu. Its defining moment came on 21 February 1952, when police fired on protesting students in Dhaka; the day is now observed worldwide as International Mother Language Day.",
    body: [
      { heading: "Background", paragraphs: [
        "After 1947, Pakistani leaders proposed Urdu as the sole state language, although Bengali speakers were the majority of Pakistan's population. Muhammad Ali Jinnah's declaration in Dhaka in March 1948 that Urdu alone should be the state language intensified protest."
      ] },
      { heading: "21 February 1952", paragraphs: [
        "Students defied a ban on gatherings in Dhaka. Police opened fire near Dhaka Medical College, killing several people, among them Abul Barkat, Rafiq Uddin Ahmed, Abdul Jabbar and Abdus Salam. The Shaheed Minar was raised to commemorate them."
      ] },
      { heading: "Legacy", paragraphs: [
        "Bengali was recognised as a state language in Pakistan's 1956 constitution. The movement became a foundation of Bengali nationalism leading to 1971. In 1999 UNESCO proclaimed 21 February International Mother Language Day."
      ] },
    ],
    timeline: [
      { date: "1948-03", label: "Jinnah declares Urdu the sole state language", kind: "documented" },
      { date: "1952-02-21", label: "Police firing on protesters in Dhaka", kind: "documented" },
      { date: "1956", label: "Bengali recognised as a state language of Pakistan", kind: "documented" },
      { date: "1999", label: "UNESCO proclaims International Mother Language Day", kind: "documented" },
    ],
    faq: [
      { q: "Why is 21 February International Mother Language Day?", a: "It commemorates those killed in Dhaka on 21 February 1952 while demanding recognition for Bengali." },
      { q: "What is the Shaheed Minar?", a: "A monument in Dhaka honouring the martyrs of the Language Movement." },
    ],
    related: ["/history/bangladesh-liberation-war/", "/history/modern-bengali-identity/", "/language/bengali-language-history/"],
    refs: ["banglapedia"],
  },
  {
    ...lang, slug: "sadhu-and-cholito-bhasha",
    title: "Sadhu Bhasha and Cholito Bhasha", titleBn: "সাধু ভাষা ও চলিত ভাষা",
    answer: "Sadhu bhasha is the formal, Sanskritised literary style of Bengali that dominated prose in the nineteenth century, while cholito bhasha is the standard colloquial style. Over the twentieth century cholito became the norm for literature and journalism, and sadhu is now used mainly in some formal and legal contexts.",
    body: [
      { heading: "Differences", paragraphs: [
        "The two styles differ chiefly in verb and pronoun forms and in the proportion of Sanskrit vocabulary. Sadhu uses fuller verb forms — for example 'koriyachhi' where cholito uses 'korechhi' for 'I have done'."
      ] },
      { heading: "The shift to cholito", paragraphs: [
        "Pramatha Chaudhuri's journal Sabuj Patra, founded in 1914, championed cholito for literary prose, and Rabindranath Tagore increasingly adopted it. By the mid-twentieth century cholito had become the standard written form."
      ] },
    ],
    faq: [
      { q: "Is sadhu bhasha still used?", a: "Rarely; mainly in some formal, legal and older printed contexts." },
    ],
    related: ["/language/bengali-dialects/", "/language/bengali-language-history/"],
    refs: ["chatterji-odbl", "sen-sahitya"],
  },
  {
    ...lit, slug: "charyapada",
    title: "Charyapada", titleBn: "চর্যাপদ",
    answer: "The Charyapada is a collection of Buddhist mystical songs, usually dated between about the eighth and twelfth centuries, regarded as the earliest surviving literature in Bengali. A manuscript was discovered in the Nepal royal library by Haraprasad Shastri in 1907 and published in 1916.",
    body: [
      { heading: "Discovery", paragraphs: [
        "Haraprasad Shastri found a palm-leaf manuscript of the songs in Nepal and published it in 1916 together with other texts. Linguistic analysis, especially by Suniti Kumar Chatterji, established its significance as Old Bengali."
      ] },
      { heading: "Content", paragraphs: [
        "The songs were composed by Buddhist siddhacharyas of the Sahajiya tradition and use 'twilight language' (sandhya bhasha), describing everyday scenes — boatmen, hunters, weavers — that carry esoteric meaning. Around fifty songs survive, some incompletely."
      ] },
      { heading: "Shared heritage", paragraphs: [
        "Assamese, Odia and Maithili scholars also claim the Charyapada as early literature of their languages, reflecting their common ancestry."
      ] },
    ],
    faq: [
      { q: "Who discovered the Charyapada?", a: "Haraprasad Shastri, in the Nepal royal library in 1907." },
      { q: "Is the Charyapada only Bengali?", a: "It is also claimed by Assamese, Odia and Maithili, which share a common linguistic ancestry with Bengali." },
    ],
    related: ["/language/bengali-language-history/", "/dynasties/pala-dynasty/"],
    refs: ["sen-sahitya", "chatterji-odbl", "banglapedia"],
  },
  {
    ...lit, slug: "mangalkavya",
    title: "Mangalkavya", titleBn: "মঙ্গলকাব্য",
    answer: "Mangalkavya are narrative Bengali poems, composed mainly between the fifteenth and eighteenth centuries, that celebrate the power of deities such as Manasa, Chandi and Dharma and tell how their worship spread among humans. Major examples include the Manasa Mangal, Mukundaram's Chandi Mangal and Bharatchandra's Annada Mangal.",
    body: [
      { heading: "Form and themes", paragraphs: [
        "A Mangalkavya typically narrates how a deity, often a goddess of folk origin, wins worship from a reluctant devotee. The poems were sung in performance and blend religious devotion with lively pictures of social life, trade and village society."
      ] },
      { heading: "Major works", paragraphs: [
        "The Manasa Mangal tradition, told by poets such as Bipradas Pipilai, Narayan Dev and Ketakadas Kshemananda, recounts the conflict between the merchant Chand Sadagar and the snake goddess Manasa, and the devotion of Behula to her husband Lakhindar. Mukundaram Chakravarti's Chandi Mangal, from the late sixteenth century, is celebrated for its realism. Bharatchandra Ray's Annada Mangal is a major work of the eighteenth century."
      ] },
    ],
    faq: [
      { q: "What is the story of Behula?", a: "In the Manasa Mangal, Behula journeys on a raft with the body of her husband Lakhindar, killed by a snake, until the gods restore him to life." },
    ],
    related: ["/literature/vaishnava-padavali/", "/gods-and-goddesses/goddess-durga/", "/religion/shaktism/"],
    refs: ["sen-sahitya", "banglapedia"],
  },
  {
    ...lit, slug: "vaishnava-padavali",
    title: "Vaishnava Padavali", titleBn: "বৈষ্ণব পদাবলি",
    answer: "Vaishnava Padavali is the body of short lyric songs (padas) on the love of Radha and Krishna, composed by poets such as Vidyapati, Chandidas, Jnanadas and Govindadas. Flourishing especially after Chaitanya, these songs are central to Bengali devotional music (kirtan) and literary history.",
    body: [
      { heading: "Poets", paragraphs: [
        "Vidyapati wrote in Maithili, but his songs were adopted in Bengal and inspired the literary idiom Brajabuli. The name Chandidas appears on many poems; scholars debate whether it refers to one or several poets. The Srikrishnakirtan, attributed to Baru Chandidas, was discovered in 1909."
      ] },
      { heading: "After Chaitanya", paragraphs: [
        "Chaitanya's movement gave new impetus to devotional song. Poets such as Jnanadas and Govindadas composed padas that are arranged by the stages of Radha and Krishna's love and sung in kirtan."
      ] },
    ],
    faq: [
      { q: "What is Brajabuli?", a: "A literary language used for Vaishnava lyrics in Bengal, influenced by Maithili." },
      { q: "Was there one Chandidas?", a: "Scholars debate whether poems signed Chandidas are by one or several poets." },
    ],
    related: ["/religion/gaudiya-vaishnavism/", "/personalities/chaitanya-mahaprabhu/", "/literature/mangalkavya/"],
    refs: ["sen-sahitya", "dimock-hidden-moon", "banglapedia"],
  },
  {
    ...lit, slug: "bengali-novel",
    title: "The Bengali Novel", titleBn: "বাংলা উপন্যাস",
    answer: "The Bengali novel emerged in the mid-nineteenth century, with Peary Chand Mitra's Alaler Gharer Dulal often cited as a forerunner and Bankim Chandra Chattopadhyay's Durgeshnandini (1865) as the first major novel. It developed through Tagore, Sarat Chandra, Bibhutibhushan, Tarashankar, Manik Bandyopadhyay and many writers in both Bengals.",
    body: [
      { heading: "Beginnings", paragraphs: [
        "Peary Chand Mitra's Alaler Gharer Dulal, serialised in the 1850s, used colloquial prose. Bankim's historical and social novels gave the form its classic shape."
      ] },
      { heading: "Twentieth century", paragraphs: [
        "Tagore's Gora and Ghare Baire explored nationalism and society. Sarat Chandra won a vast readership. Bibhutibhushan Bandyopadhyay's Pather Panchali (1929), Tarashankar Bandyopadhyay's novels of Birbhum and Manik Bandyopadhyay's Padma Nadir Majhi broadened the novel's world."
      ] },
      { heading: "After 1947", paragraphs: [
        "In East Bengal and Bangladesh, writers such as Syed Waliullah, author of Lalsalu, and later Humayun Ahmed shaped a distinct tradition, while partition and displacement became major themes in both countries."
      ] },
    ],
    faq: [
      { q: "What was the first Bengali novel?", a: "Durgeshnandini (1865) by Bankim Chandra is often called the first major Bengali novel, with Alaler Gharer Dulal as an important forerunner." },
    ],
    related: ["/personalities/bankim-chandra-chattopadhyay/", "/personalities/sarat-chandra-chattopadhyay/", "/personalities/rabindranath-tagore/", "/personalities/satyajit-ray/"],
    refs: ["sen-sahitya", "banglapedia"],
  },
  {
    ...lit, slug: "modern-bengali-poetry",
    title: "Modern Bengali Poetry", titleBn: "আধুনিক বাংলা কবিতা",
    answer: "Modern Bengali poetry begins with Michael Madhusudan Dutt's experiments in the mid-nineteenth century, reaches a peak with Rabindranath Tagore and Kazi Nazrul Islam, and turns modernist from the 1930s with poets such as Jibanananda Das, Buddhadeva Bose and Sudhindranath Dutta. Later generations in both Bengals continued to renew the tradition.",
    body: [
      { heading: "Nineteenth century", paragraphs: [
        "Madhusudan introduced blank verse and the sonnet. Tagore's vast output, from lyrics to experimental prose poems, dominated Bengali poetry for decades."
      ] },
      { heading: "Modernism", paragraphs: [
        "In the 1920s and 1930s, writers associated with journals such as Kallol and Kavita sought to move beyond Tagore. Jibanananda Das, Buddhadeva Bose, Sudhindranath Dutta, Bishnu Dey and Amiya Chakravarty are often grouped as the leading modernists."
      ] },
      { heading: "Later poets", paragraphs: [
        "After independence, Shamsur Rahman and Al Mahmud became major voices in Bangladesh, while in West Bengal the Krittibas group, including Sunil Gangopadhyay and Shakti Chattopadhyay, and the Hungry generation of the 1960s pursued new directions."
      ] },
    ],
    faq: [
      { q: "Who were the Bengali modernist poets?", a: "Notably Jibanananda Das, Buddhadeva Bose, Sudhindranath Dutta, Bishnu Dey and Amiya Chakravarty." },
    ],
    related: ["/personalities/michael-madhusudan-dutt/", "/personalities/rabindranath-tagore/", "/personalities/kazi-nazrul-islam/", "/personalities/jibanananda-das/"],
    refs: ["sen-sahitya", "banglapedia"],
  },
];
