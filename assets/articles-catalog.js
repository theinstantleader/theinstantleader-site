/* Article directory. Edit labels and the articles in each theme here.
   Each article belongs to exactly one theme.
   excerpt is the card hook. tag is the topic pill. Change those two when the wording changes.
   words and minutes are written by scripts/reading-times.js. */
const ARTICLE_THEMES = [
  {
    id: "communicating",
    label: "Communicating at work",
    articles: [
      {
        slug: "the-foundation-of-workplace-communication",
        title: "The Foundation of Workplace Communication",
        date: "25 Nov 2025",
        excerpt: "Communication at work isn't just about talking.",
        tag: "Communication",
        icon: "messages-square",
        words: 401,
        minutes: 2
      },
      {
        slug: "eliminating-misunderstandings",
        title: "Eliminating Misunderstandings",
        date: "4 Nov 2025",
        excerpt: "Miscommunication costs businesses billions annually.",
        tag: "Misunderstandings",
        icon: "message-square",
        words: 530,
        minutes: 3
      },
      {
        slug: "seeing-beyond-words",
        title: "Seeing Beyond Words",
        date: "28 Oct 2025",
        excerpt: "Have you ever walked away from a high-stakes conversation feeling like you were speaking entirely different languages?",
        tag: "Difficult conversations",
        icon: "eye",
        words: 381,
        minutes: 2
      },
      {
        slug: "the-power-of-feedback",
        title: "The Power of Feedback",
        date: "12 Aug 2025",
        excerpt: "Leadership, at its core, is about impact.",
        tag: "Feedback",
        icon: "reply",
        words: 675,
        minutes: 3
      },
      {
        slug: "the-one-question-that-resolves-conflict-before-it-begins",
        title: "The One Question That Resolves Conflict Before It Begins",
        date: "29 Apr 2025",
        excerpt: "Ever faced a conflict where it felt like you and the other person were speaking different languages?",
        tag: "Conflict",
        icon: "scale",
        words: 965,
        minutes: 5
      }
    ]
  },
  {
    id: "confidence",
    label: "Confidence from within",
    articles: [
      {
        slug: "building-your-internal-authority",
        title: "Building Your Internal Authority",
        date: "18 Nov 2025",
        excerpt: "Self-leadership begins with recognising and developing your internal authority, that quiet voice of wisdom within you that knows what matters most.",
        tag: "Self-leadership",
        icon: "shield",
        words: 568,
        minutes: 3
      },
      {
        slug: "overcoming-leadership-hesitation",
        title: "Overcoming Leadership Hesitation",
        date: "16 Sept 2025",
        excerpt: "What holds potential leaders back?",
        tag: "Hesitation",
        icon: "hourglass",
        words: 488,
        minutes: 3
      },
      {
        slug: "the-mirror-of-self-worth",
        title: "The Mirror of Self-Worth",
        date: "8 Jul 2025",
        excerpt: "Understanding your value isn't about ego; it's about accuracy.",
        tag: "Self worth",
        icon: "user-round",
        words: 442,
        minutes: 2
      },
      {
        slug: "the-shadow-that-follows",
        title: "The Shadow That Follows",
        date: "1 Jul 2025",
        excerpt: "Self-doubt strikes at the core of leadership potential.",
        tag: "Self doubt",
        icon: "cloud",
        words: 341,
        minutes: 2
      },
      {
        slug: "silence-your-inner-critic",
        title: "Silence Your Inner Critic",
        date: "24 Jun 2025",
        excerpt: "We all have that voice.",
        tag: "Inner critic",
        icon: "volume-x",
        words: 361,
        minutes: 2
      },
      {
        slug: "overcome-the-fear-of-speaking-up",
        title: "Overcome the Fear of Speaking Up",
        date: "15 Apr 2025",
        excerpt: "Meet David.",
        tag: "Speaking up",
        icon: "mic",
        words: 717,
        minutes: 4
      },
      {
        slug: "the-invisible-crown-do-you-feel-like-a-leader-yet",
        title: "The Invisible Crown – Do You Feel Like a Leader Yet?",
        date: "11 Mar 2025",
        excerpt: "Have you ever felt like a fraud in your own life?",
        tag: "Confidence",
        icon: "crown",
        words: 728,
        minutes: 4
      }
    ]
  },
  {
    id: "emotional-intelligence",
    label: "Emotional intelligence",
    articles: [
      {
        slug: "beyond-technical-expertise",
        title: "Beyond Technical Expertise",
        date: "21 Oct 2025",
        excerpt: "Traditional leadership development has emphasised technical knowledge, strategic thinking, and industry expertise.",
        tag: "Emotional skill",
        icon: "brain",
        words: 497,
        minutes: 3
      },
      {
        slug: "intentional-learning-vs-incidental-acquisition",
        title: "Intentional Learning vs. Incidental Acquisition",
        date: "14 Oct 2025",
        excerpt: "Throughout childhood and beyond, we absorb emotional lessons from our environment.",
        tag: "Learning",
        icon: "book-open",
        words: 400,
        minutes: 2
      },
      {
        slug: "integrating-emotional-growth-into-daily-life",
        title: "Integrating Emotional Growth into Daily Life",
        date: "7 Oct 2025",
        excerpt: "The journey to developing emotional intelligence isn't about dramatic transformations or breakthrough moments.",
        tag: "Daily practice",
        icon: "calendar-check",
        words: 246,
        minutes: 2
      },
      {
        slug: "the-myth-of-the-born-emotionally-intelligent",
        title: "The Myth of the \"Born Emotionally Intelligent\"",
        date: "30 Sept 2025",
        excerpt: "Most of us have encountered someone who seems naturally adept at navigating social situations.",
        tag: "Practice",
        icon: "sprout",
        words: 600,
        minutes: 3
      },
      {
        slug: "why-controlling-emotions-isn-t-enough",
        title: "Why \"Controlling\" Emotions Isn't Enough",
        date: "23 Sept 2025",
        excerpt: "In the theatre of professional life, we've all witnessed the scene: a colleague abruptly leaves a meeting, jaw clenched, insisting \"everything's fine.\"",
        tag: "Emotions",
        icon: "heart-pulse",
        words: 393,
        minutes: 2
      },
      {
        slug: "emotional-mastery-for-leaders",
        title: "Emotional Mastery for Leaders",
        date: "29 Jul 2025",
        excerpt: "In the high-stakes arena of professional life, technical skills and strategic thinking often take centre stage.",
        tag: "Emotional intelligence",
        icon: "target",
        words: 726,
        minutes: 4
      }
    ]
  },
  {
    id: "without-authority",
    label: "Leading without authority",
    articles: [
      {
        slug: "from-initiative-to-influence",
        title: "From Initiative to Influence",
        date: "22 Jul 2025",
        excerpt: "Leadership sprouts from action, not from a fancy title on a business card.",
        tag: "Influence",
        icon: "trending-up",
        words: 605,
        minutes: 3
      },
      {
        slug: "how-do-i-delegate-tasks-to-others-when-they-don-t-report-to-me",
        title: "How Do I Delegate Tasks to Others When They Don't Report to Me?",
        date: "25 Mar 2025",
        excerpt: "\"How do I get others to do the work when they don't report to me?\"",
        tag: "Delegation",
        icon: "list-checks",
        words: 861,
        minutes: 4
      },
      {
        slug: "how-do-i-give-feedback-to-my-boss",
        title: "How Do I Give Feedback to My Boss?",
        date: "18 Mar 2025",
        excerpt: "Feeling the tension?",
        tag: "Feedback",
        icon: "message-square",
        words: 910,
        minutes: 4
      },
      {
        slug: "how-to-command-the-room-chairing-meetings-where-everyone-else-outranks-you",
        title: "How to Command the Room: Chairing Meetings Where Everyone Else Outranks You",
        date: "4 Mar 2025",
        excerpt: "It's Monday morning, and you're staring down a boardroom table lined with years of experience and titles that could intimidate anyone.",
        tag: "Meetings",
        icon: "presentation",
        words: 866,
        minutes: 4
      }
    ]
  },
  {
    id: "wherever",
    label: "Leading wherever you stand",
    articles: [
      {
        slug: "redefining-success-in-leadership",
        title: "Redefining Success in Leadership",
        date: "11 Nov 2025",
        excerpt: "How do we measure success in everyday leadership?",
        tag: "Success",
        icon: "trophy",
        words: 465,
        minutes: 3
      },
      {
        slug: "the-leadership-mindset-shift",
        title: "The Leadership Mindset Shift",
        date: "9 Sept 2025",
        excerpt: "To transform from a passive participant into an active leader requires a fundamental shift in mindset.",
        tag: "Mindset",
        icon: "refresh-cw",
        words: 420,
        minutes: 2
      },
      {
        slug: "the-art-of-decisive-leadership",
        title: "The Art of Decisive Leadership",
        date: "2 Sept 2025",
        excerpt: "Decisive leadership begins with awareness, a recognition of the moment when action is needed.",
        tag: "Decisions",
        icon: "compass",
        words: 474,
        minutes: 3
      },
      {
        slug: "everyday-leadership-opportunities",
        title: "Everyday Leadership Opportunities",
        date: "26 Aug 2025",
        excerpt: "The morning team meeting where no one wants to address the elephant in the room?",
        tag: "Everyday leadership",
        icon: "sun",
        words: 573,
        minutes: 3
      },
      {
        slug: "never-stop-learning",
        title: "Never Stop Learning",
        date: "19 Aug 2025",
        excerpt: "In today's rapidly shifting professional landscape, the most dangerous position isn't being at the bottom of the organisational chart, it's being stagnant while everything around you evolves.",
        tag: "Learning",
        icon: "graduation-cap",
        words: 794,
        minutes: 4
      },
      {
        slug: "democratising-leadership",
        title: "Democratising Leadership",
        date: "8 Aug 2025",
        excerpt: "In a world fixated on titles and the corner office, we've forgotten something essential: real leadership has little to do with formal authority.",
        tag: "Shared leadership",
        icon: "users",
        words: 404,
        minutes: 2
      },
      {
        slug: "actions-speak-louder",
        title: "Actions Speak Louder",
        date: "15 Jul 2025",
        excerpt: "Leadership has never been about the titles hanging on your office door.",
        tag: "Actions",
        icon: "footprints",
        words: 380,
        minutes: 2
      },
      {
        slug: "the-unexpected-leader-in-everyone",
        title: "The Unexpected Leader in Everyone",
        date: "17 Jun 2025",
        excerpt: "In every meeting, project, and initiative, there's always that person whose voice carries weight, not because of their fancy title, but because of how they show up.",
        tag: "Without a title",
        icon: "user-plus",
        words: 339,
        minutes: 2
      },
      {
        slug: "creating-impact-where-you-stand",
        title: "Creating Impact Where You Stand",
        date: "13 May 2025",
        excerpt: "Leadership is often misconstrued as something that comes with a title or position.",
        tag: "Impact",
        icon: "map-pin",
        words: 395,
        minutes: 2
      },
      {
        slug: "fitting-into-a-new-organisational-culture-without-losing-your-individuality",
        title: "Fitting into a New Organisational Culture Without Losing Your Individuality",
        date: "1 Apr 2025",
        excerpt: "Stepping into a new organisation can feel like landing on a different planet.",
        tag: "Culture",
        icon: "building",
        words: 1072,
        minutes: 5
      },
      {
        slug: "think-you-can-t-make-a-difference",
        title: "Think You Can't Make A Difference?",
        date: "13 Mar 2025",
        excerpt: "Some people would like it to happen, some wish it would happen and others make it happen.",
        tag: "Taking action",
        icon: "hand-helping",
        words: 128,
        minutes: 1
      }
    ]
  }
];
