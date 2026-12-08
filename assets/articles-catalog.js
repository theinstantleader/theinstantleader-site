/* Article directory. Edit labels and the articles in each theme here.
   Each article belongs to exactly one theme. */
const ARTICLE_THEMES = [
  {
    id: "communicating",
    label: "Communicating at work",
    articles: [
      {
        slug: "the-foundation-of-workplace-communication",
        title: "The Foundation of Workplace Communication",
        date: "25 Nov 2025",
        excerpt: "Communication at work isn't just about talking."
      },
      {
        slug: "eliminating-misunderstandings",
        title: "Eliminating Misunderstandings",
        date: "4 Nov 2025",
        excerpt: "Miscommunication costs businesses billions annually."
      },
      {
        slug: "seeing-beyond-words",
        title: "Seeing Beyond Words",
        date: "28 Oct 2025",
        excerpt: "Have you ever walked away from a high-stakes conversation feeling like you were speaking entirely different languages?"
      },
      {
        slug: "the-one-question-that-resolves-conflict-before-it-begins",
        title: "The One Question That Resolves Conflict Before It Begins",
        date: "29 Apr 2025",
        excerpt: "Ever faced a conflict where it felt like you and the other person were speaking different languages?"
      }
    ]
  },
  {
    id: "feedback",
    label: "Giving and receiving feedback",
    articles: [
      {
        slug: "the-power-of-feedback",
        title: "The Power of Feedback",
        date: "12 Aug 2025",
        excerpt: "Leadership, at its core, is about impact."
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
        excerpt: "Self-leadership begins with recognising and developing your internal authority, that quiet voice of wisdom within you that knows what matters most."
      },
      {
        slug: "overcoming-leadership-hesitation",
        title: "Overcoming Leadership Hesitation",
        date: "16 Sept 2025",
        excerpt: "What holds potential leaders back?"
      },
      {
        slug: "the-mirror-of-self-worth",
        title: "The Mirror of Self-Worth",
        date: "8 Jul 2025",
        excerpt: "Understanding your value isn't about ego; it's about accuracy."
      },
      {
        slug: "the-shadow-that-follows",
        title: "The Shadow That Follows",
        date: "1 Jul 2025",
        excerpt: "Self-doubt strikes at the core of leadership potential."
      },
      {
        slug: "silence-your-inner-critic",
        title: "Silence Your Inner Critic",
        date: "24 Jun 2025",
        excerpt: "We all have that voice."
      },
      {
        slug: "overcome-the-fear-of-speaking-up",
        title: "Overcome the Fear of Speaking Up",
        date: "15 Apr 2025",
        excerpt: "Meet David."
      },
      {
        slug: "the-invisible-crown-do-you-feel-like-a-leader-yet",
        title: "The Invisible Crown – Do You Feel Like a Leader Yet?",
        date: "11 Mar 2025",
        excerpt: "Have you ever felt like a fraud in your own life?"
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
        excerpt: "Traditional leadership development has emphasised technical knowledge, strategic thinking, and industry expertise."
      },
      {
        slug: "intentional-learning-vs-incidental-acquisition",
        title: "Intentional Learning vs. Incidental Acquisition",
        date: "14 Oct 2025",
        excerpt: "Throughout childhood and beyond, we absorb emotional lessons from our environment."
      },
      {
        slug: "integrating-emotional-growth-into-daily-life",
        title: "Integrating Emotional Growth into Daily Life",
        date: "7 Oct 2025",
        excerpt: "The journey to developing emotional intelligence isn't about dramatic transformations or breakthrough moments."
      },
      {
        slug: "the-myth-of-the-born-emotionally-intelligent",
        title: "The Myth of the \"Born Emotionally Intelligent\"",
        date: "30 Sept 2025",
        excerpt: "Most of us have encountered someone who seems naturally adept at navigating social situations."
      },
      {
        slug: "why-controlling-emotions-isn-t-enough",
        title: "Why \"Controlling\" Emotions Isn't Enough",
        date: "23 Sept 2025",
        excerpt: "In the theatre of professional life, we've all witnessed the scene: a colleague abruptly leaves a meeting, jaw clenched, insisting \"everything's fine.\""
      },
      {
        slug: "emotional-mastery-for-leaders",
        title: "Emotional Mastery for Leaders",
        date: "29 Jul 2025",
        excerpt: "In the high-stakes arena of professional life, technical skills and strategic thinking often take centre stage."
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
        excerpt: "Leadership sprouts from action, not from a fancy title on a business card."
      },
      {
        slug: "how-do-i-delegate-tasks-to-others-when-they-don-t-report-to-me",
        title: "How Do I Delegate Tasks to Others When They Don't Report to Me?",
        date: "25 Mar 2025",
        excerpt: "\"How do I get others to do the work when they don't report to me?\""
      },
      {
        slug: "how-do-i-give-feedback-to-my-boss",
        title: "How Do I Give Feedback to My Boss?",
        date: "18 Mar 2025",
        excerpt: "Feeling the tension?"
      },
      {
        slug: "how-to-command-the-room-chairing-meetings-where-everyone-else-outranks-you",
        title: "How to Command the Room: Chairing Meetings Where Everyone Else Outranks You",
        date: "4 Mar 2025",
        excerpt: "It's Monday morning, and you're staring down a boardroom table lined with years of experience and titles that could intimidate anyone."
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
        excerpt: "How do we measure success in everyday leadership?"
      },
      {
        slug: "the-leadership-mindset-shift",
        title: "The Leadership Mindset Shift",
        date: "9 Sept 2025",
        excerpt: "To transform from a passive participant into an active leader requires a fundamental shift in mindset."
      },
      {
        slug: "the-art-of-decisive-leadership",
        title: "The Art of Decisive Leadership",
        date: "2 Sept 2025",
        excerpt: "Decisive leadership begins with awareness, a recognition of the moment when action is needed."
      },
      {
        slug: "everyday-leadership-opportunities",
        title: "Everyday Leadership Opportunities",
        date: "26 Aug 2025",
        excerpt: "The morning team meeting where no one wants to address the elephant in the room?"
      },
      {
        slug: "never-stop-learning",
        title: "Never Stop Learning",
        date: "19 Aug 2025",
        excerpt: "In today's rapidly shifting professional landscape, the most dangerous position isn't being at the bottom of the organisational chart, it's being stagnant while everything around you evolves."
      },
      {
        slug: "democratising-leadership",
        title: "Democratising Leadership",
        date: "8 Aug 2025",
        excerpt: "In a world fixated on titles and the corner office, we've forgotten something essential: real leadership has little to do with formal authority."
      },
      {
        slug: "actions-speak-louder",
        title: "Actions Speak Louder",
        date: "15 Jul 2025",
        excerpt: "Leadership has never been about the titles hanging on your office door."
      },
      {
        slug: "the-unexpected-leader-in-everyone",
        title: "The Unexpected Leader in Everyone",
        date: "17 Jun 2025",
        excerpt: "In every meeting, project, and initiative, there's always that person whose voice carries weight, not because of their fancy title, but because of how they show up."
      },
      {
        slug: "creating-impact-where-you-stand",
        title: "Creating Impact Where You Stand",
        date: "13 May 2025",
        excerpt: "Leadership is often misconstrued as something that comes with a title or position."
      },
      {
        slug: "fitting-into-a-new-organisational-culture-without-losing-your-individuality",
        title: "Fitting into a New Organisational Culture Without Losing Your Individuality",
        date: "1 Apr 2025",
        excerpt: "Stepping into a new organisation can feel like landing on a different planet."
      },
      {
        slug: "think-you-can-t-make-a-difference",
        title: "Think You Can't Make A Difference?",
        date: "13 Mar 2025",
        excerpt: "Some people would like it to happen, some wish it would happen and others make it happen."
      }
    ]
  }
];
