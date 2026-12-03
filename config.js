const GUIDE_CONFIG = {
    title: "GUIDE(FAQ)",
    paragraphs: [
        "Well...I'm probably not supposed to tell you this, but... aren't you curious about what a [Real Alien] looks like? Or [How Aliens Travel]? And did you know there's actually an [Alien Affairs Administration (AAA)]?",
        "As for [Persona]... well, I certainly can't stop you from looking it up.",
        "Happy exploring, Agent! 🫡"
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
    }
];

const COMMENTS_CONFIG = {
    supabaseUrl: "https://ggaieassrhvthvpyvobz.supabase.co",
    supabaseKey: "sb_publishable_fvmU8YMpqgrUnwV1u7ey-A_tRMjG7qk",
    pageSize: 10
};