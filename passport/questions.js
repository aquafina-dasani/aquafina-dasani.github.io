// ---------- PHOTO QUIZ QUESTIONS ----------
// ADD a question:    copy a whole { ... } block, paste it after the last one, and edit it.
// REMOVE a question: delete its whole { ... } block.
// Keep a comma between blocks.
//
// ANSWERS: one per line. Put a * at the start of the right one (exactly one per question).
// Add or remove lines freely. The letters (a, b, c...) are added automatically.

const PHOTO_QUESTIONS = [
    {
        photo: "photos/Lquiz/Lquiz1.png",
        alt: "Concert",
        clue: "Where is this photo?",
        answers: [
            "*The Smashing Pumpkins",
            "Ghost"
        ],
        note: "The Smashing Pumpkins concert!"
    },
    {
        photo: "photos/Lquiz/Lquiz2.png",
        alt: "Bridge",
        clue: "Where is this photo?",
        answers: [
            "Ironworkers Bridge lookout in Burnaby Heights",
            "Port Mann Bridge in Coquitlam",
            "Alex Fraser Bridge in North Delta",
            "*Lions Gate Bridge in North Vancouver"
        ],
        note: "We went to Stanley Park and then across the bridge and made animal noises while walking the park."
    },
    {
        photo: "photos/Lquiz/Lquiz3.png",
        alt: "Town",
        clue: "Where is this photo?",
        answers: [
            "*White Rock",
            "Somewhere in Langley",
            "Coquitlam near LaFarge Lake",
            "Crescent Beach"
        ],
        note: "We walked around and looked at the small light show and went into a parkade."
    },
    {
        photo: "photos/Lquiz/Lquiz4.png",
        alt: "Xmas Tree",
        clue: "Where is this photo?",
        answers: [
            "Coquitlam LaFarge Lake",
            "*North Vancouver Shipyards",
            "Surrey Central",
            "Metrotown"
        ],
        note: "This one was tough for me when testing..."
    },
    {
        photo: "photos/Lquiz/Lquiz5.png",
        alt: "Lights",
        clue: "Where is this photo?",
        answers: [
            "Fraser Heights",
            "White Rock Beach",
            "*Coquitlam LaFarge Lake"
        ],
        note: "This one should've been easy! I hope we can walk there again."
    },
    {
        photo: "photos/Lquiz/Lquiz6.png",
        alt: "Lookout",
        clue: "Where is this photo?",
        answers: [
            "*Ironworkers Bridge lookout in Burnaby Heights",
            "Capitol Hill lookout in Burnaby Heights",
            "Coquitlam lookout looking at Surrey",
            "Burke Mountain lookout in Coquitlam"
        ],
        note: "This one should be a CORE MEMORY heh."
    },
    {
        photo: "photos/Lquiz/Lquiz7.png",
        alt: "Photobooth",
        clue: "Where is this photo?",
        answers: [
            "Cherry Pick Vintage",
            "MOMENTO",
            "*Slice of Life Art Gallery",
            "Brentwood Mall",
            "Metrotown"
        ],
        note: ""
    },
    {
        photo: "photos/Lquiz/Lquiz8.png",
        alt: "Road",
        clue: "Where is this photo?",
        answers: [
            "Highway 7A in Burnaby/Port Moody",
            "Highway into Port Coquitlam",
            "My Favourite Road in Fraser Heights",
            "*Road up to Mount Seymour"
        ],
        note: "I hope the answer wasn't too obvious it sticks out like a sore thumb..."
    },
    {
        photo: "photos/Lquiz/Lquiz9.png",
        alt: "Campus",
        clue: "Where is this photo?",
        answers: [
            "*SFU",
            "UBC",
            "BCIT"
        ],
        note: "The time I picked you up and gave you bubble tea chicken heh."
    }
];

// Result titles. The first one she qualifies for is shown (min = share of questions right, 1 = all).
const PHOTO_RESULTS = [
    { min: 1,   title: "Go play Geoguessr" },
    { min: 0.85,title: "DANGGGG pretty good:)"},
    { min: 0.5, title: "Noicee" },
    { min: 0,   title: "Are you lost :((" }
];

// ---------- MOMENT QUIZ QUESTIONS ----------

const MOMENT_QUESTIONS = [
    {
        photo: "photos/Mquiz/Mquiz7.png",
        alt: "Initials",
        clue: "What is this moment?",
        answers: [
            "Giving you your flowers on our 6 month anniversary",
            "*Giving you your flowers for fun",
            "Giving you your flowers when asking you if I could be your boyfriend",
            "Giving you your flowers on Valentine's day"
        ],
        note: "Beautiful bouquet"
    },
    {
        photo: "photos/Mquiz/Mquiz1.png",
        alt: "Initials",
        clue: "What is this moment?",
        answers: [
            "Carving our initials at Stanley Park",
            "*Carving our initials at the Shipyards in North Van"
        ],
        note: "Your knife did amazing work XD"
    },
    {
        photo: "photos/Mquiz/Mquiz2.png",
        alt: "Skate",
        clue: "What is this moment?",
        answers: [
            "*Ice skating in Downtown Vancouver",
            "Ice skating in Surrey Central",
            "Ice Skating in Scott Road Community Centre"
        ],
        note: "This one should be obvious heh"
    },
    {
        photo: "photos/Mquiz/Mquiz6.png",
        alt: "Skate",
        clue: "What is this moment?",
        answers: [
            "Giving you your flowers for fun",
            "Giving you your flowers when asking you if I could be your boyfriend",
            "Giving you your flowers on Valentine's day",
            "*Giving you your flowers on our 6 month anniversary"
        ],
        note: "What a good day :) We will have many many more anniversaries to come!"
    },
    {
        photo: "photos/Mquiz/Mquiz3.png",
        alt: "View",
        clue: "What is this moment?",
        answers: [
            "Watching the sunset at Lafarge Lake",
            "Looking at our cars in Vancouver before firework show",
            "*Looking down at Vancouver at Burnaby Mountain",
            "Looking at the sunset at a viewpoint in Coquitlam"
        ],
        note: "I hope I didn't throw you off. If you didn't then GOOD LOL."
    },
    {
        photo: "photos/Mquiz/Mquiz4.png",
        alt: "Guitars",
        clue: "What is this moment?",
        answers: [
            "Looking at guitars in in Surrey",
            "*Looking at guitars in Mt Pleasant",
            "A random picture of guitars I got off the internet",
            "Looking at guitars in Langley"
        ],
        note: "GUITARS GALORE"
    },
    {
        photo: "photos/Mquiz/Mquiz5.png",
        alt: "Flowers",
        clue: "What is this moment?",
        answers: [
            "Giving you your flowers for fun",
            "Giving you your flowers on Valentine's day",
            "*Giving you your flowers when asking you if I could be your boyfriend",
            "Giving you your flowers on our 6 month anniversary"
        ],
        note: "Our one year is coming up!!!!"
    },
    {
        photo: "photos/Mquiz/Mquiz8.png",
        alt: "Bumpkins",
        clue: "What is this moment?",
        answers: [
            "A random picture of carved pumpkins",
            "*Our carved bumpkinssss"
        ],
        note: "Eventually the limbs and tongue and teeth shriveled up..."
    },
    {
        photo: "photos/Mquiz/Mquiz9.png",
        alt: "Initials",
        clue: "What is this moment?",
        answers: [
            "Me picking you up on a random day",
            "Me picking you up to take you to the Skytrain",
            "Me picking you up on Valentine's Day",
            "*Me picking you up for the first time",
            "Me going to your house on a random day because I miss you"
        ],
        note: "I have gone to your house on a random day because I miss you when you're busy or on vacation..."
    },

];

const MOMENT_RESULTS = [
    { min: 1,   title: "You memorized EVERYTHING:)" },
    { min: 0.8, title: "Good job! :)))" },
    { min: 0,   title: "Don't forget about our memories!! Let's go through them together sometime." }
];