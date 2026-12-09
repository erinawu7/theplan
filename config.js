const GUIDE_CONFIG = {
    title: "GUIDE(FAQ)",
    paragraphs: [
        "Welcome to The Plan.\nThis place is open for all the <u>icon</u>ic dreamers out there!\nWe have all of the answers to your <u>cosmic</u> questions.\nIncluding <u>How Aliens Travel</u>, How to spot the <u>persona</u> of a <u>Real Alien</u>, <u>What does Alien sound like</u>...\nAnd most importantly..a tutorial of how to become an alien.",
        "Happy exploring, Agent! 🫡",
        "Sponsored by <u>Alien Affairs Administration</u> (<u>AAA</u>)"
    ]
};

const SEARCH_ROUTES = [
    {
        keywords: ["alien transformation tutorial"],
        type: "tutorial"
    },
    {
        keywords: ["real alien", "a real alien"],
        type: "image",
        src: "assets/miku_watchingyou.jpg",
        title: "Real Alien"
    },
    {
        keywords: ["how aliens travel"],
        type: "video",
        src: "assets/rinredbull.mp4"
    },
    {
        keywords: ["alien affairs administration", "aaa"],
        type: "redirect",
        url: "https://www.instagram.com/dancedanceevolution.gobelins/"
    },
    {
        keywords: ["persona"],
        type: "image",
        src: "assets/adachi_true.gif",
        title: "Persona"
    },
    {
        keywords: ["icon"],
        type: "image",
        src: "assets/Turtle_page.png",
        title: "Icon"
    },
    {
        keywords: ["cosmic"],
        type: "redirect",
        url: "https://www.youtube.com/watch?v=3vsTiUJjd-Q&list=RD3vsTiUJjd-Q&start_radio=1"
    },
    {
        keywords: ["what does alien sound like", "what does alien sound like?"],
        type: "redirect",
        url: "https://open.spotify.com/album/1IRP27Q8hYLBMeOQaKGuOd?si=V5A9dcGZRbG1cQ1U-kJ0JA"
    }
];

const COMMENTS_CONFIG = {
    supabaseUrl: "https://ggaieassrhvthvpyvobz.supabase.co",
    supabaseKey: "sb_publishable_fvmU8YMpqgrUnwV1u7ey-A_tRMjG7qk",
    pageSize: 7
};