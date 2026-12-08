// Every free page from Blair's reels lives here. One entry = one page at /free/<slug>.
// To add a page: copy an entry, change the slug (the comment keyword in lowercase), and fill it in.

export type Block =
  | { type: 'steps'; title: string; items: string[] }
  | { type: 'prompt'; title: string; text: string; note?: string }
  | { type: 'note'; title: string; text: string }
  | { type: 'links'; title: string; items: { label: string; url: string; note?: string }[] };

export type Resource = {
  slug: string;
  title: string;
  summary: string;
  tool: string;
  updated: string;
  blocks: Block[];
  sources: { label: string; url: string }[];
};

export const resources: Resource[] = [
  {
    slug: 'dots',
    title: 'ChatGPT Dots: setup steps and the settings worth checking',
    summary:
      "Dots are OpenAI's always-on agents, and they're now part of the $20 ChatGPT Plus plan. Here's how to set yours up and give it a first job that actually saves you time.",
    tool: 'ChatGPT Plus',
    updated: 'Dec 8, 2026',
    blocks: [
      {
        type: 'note',
        title: 'Do you have it yet?',
        text: "OpenAI is rolling Dots out to Plus gradually, account by account, and only for users 18 or older. If you don't see it, nothing is wrong with your account. Check back in a few days.",
      },
      {
        type: 'steps',
        title: 'Set up your Dot',
        items: [
          'Open ChatGPT on a computer, either the desktop app or chatgpt.com in your browser. You can’t create a Dot on your phone yet.',
          'Follow the onboarding prompts to create your Dot. You can give it a name and pick a character for it.',
          'Give it a goal in plain words, plus the details it needs. Tell it what it may do on its own and what it should ask you about first.',
          'Once it exists, you can talk to it in the ChatGPT phone app too.',
        ],
      },
      {
        type: 'prompt',
        title: 'Starter job 1: a morning calendar check',
        text: 'Every weekday at 7am, review my calendar and tell me about any clashes, back-to-back meetings or anything I need to prepare for. Don’t change or decline anything. Ask me first.',
        note: 'This is the same kind of recurring check OpenAI suggests in its own getting-started guide.',
      },
      {
        type: 'prompt',
        title: 'Starter job 2: turn one piece of content into a week of posts',
        text: 'Here is a transcript of my latest video: [paste it]. Turn it into show notes and five short social posts in my voice. Keep my edits when I change one draft, and carry them into the others.',
      },
      {
        type: 'steps',
        title: 'Settings worth checking first',
        items: [
          'Computer access: your Dot has its own cloud computer, and access to your own computer starts turned off. Leave it off until you have a task that truly needs your files.',
          'What it can do alone: decide which actions it may take without asking. Start strict and loosen it later.',
          'Scheduled tasks: open your Dot’s profile on desktop to see what’s In progress, Scheduled and Completed, and pause anything you didn’t mean to set up.',
          'Purchases: for eligible users in the US, Dots can check out with ChatGPT Wallet. Decide up front that it must ask you before it buys anything.',
          'You can pause your Dot at any time.',
        ],
      },
    ],
    sources: [
      { label: 'OpenAI Help Center: Getting started with your dot', url: 'https://help.openai.com/en/articles/20001530' },
      { label: 'Digital Trends: ChatGPT Plus just got the agent that used to need the $100 Pro plan', url: 'https://www.digitaltrends.com/computing/chatgpt-plus-just-got-the-ai-agent-that-used-to-need-a-100-pro-plan/' },
      { label: 'TestingCatalog: OpenAI brings dots to ChatGPT Plus', url: 'https://testingcatalog.com/openai-brings-dots-to-chatgpt-plus-and-expands-in-europe' },
    ],
  },
  {
    slug: 'skills',
    title: 'Claude skills: turn them on and teach Claude your job',
    summary:
      'Skills are saved playbooks Claude loads for one kind of task, so you stop re-explaining how you work. They’re on every plan, including Free. Here are the exact steps.',
    tool: 'Claude (any plan)',
    updated: 'Dec 8, 2026',
    blocks: [
      {
        type: 'steps',
        title: 'Turn skills on (about 2 minutes)',
        items: [
          'Open Claude and go to Settings, then Capabilities.',
          'Turn on Code execution and file creation. Skills need it.',
          'Go to Customize, then Skills.',
          'Switch on the skills you want. Claude uses them automatically when your task needs one, so you don’t have to call them by name.',
        ],
      },
      {
        type: 'prompt',
        title: 'Write your first custom skill',
        text: 'I want to make a Claude skill for a task I repeat often: [describe the task]. Ask me up to 5 questions about how I do it, what good output looks like and what to avoid. Then write the skill’s SKILL.md for me.',
        note: 'Then upload it in Customize, then Skills. Custom skills you upload stay private to your account.',
      },
      {
        type: 'note',
        title: 'Which skill first?',
        text: 'Pick the task you explain to Claude most often: your writing style, how you format reports, how you research. One good skill beats ten you never use.',
      },
    ],
    sources: [
      { label: 'Claude Help Center: Use skills in Claude', url: 'https://support.claude.com/en/articles/12512180' },
      { label: 'Claude Help Center: How to create custom skills', url: 'https://support.claude.com/en/articles/12512198' },
    ],
  },
  {
    slug: 'courses',
    title: 'Two free AI courses for your resume, plus the wording to use',
    summary:
      'OpenAI and Anthropic both offer free AI courses you can finish in a weekend. Here are the links and exactly how to list them so you’re accurate.',
    tool: 'Any browser',
    updated: 'Dec 8, 2026',
    blocks: [
      {
        type: 'links',
        title: 'The two courses',
        items: [
          {
            label: 'OpenAI Academy: AI Foundations',
            url: 'https://academy.openai.com/pages/courses',
            note: 'Free with any ChatGPT account. Pass the assessment with 80% or higher to earn a badge.',
          },
          {
            label: 'Anthropic Academy: AI Fluency, Framework & Foundations',
            url: 'https://anthropic.skilljar.com/ai-fluency-framework-foundations',
            note: 'Free, about 3–4 hours, with a final assessment and a certificate of completion.',
          },
        ],
      },
      {
        type: 'note',
        title: 'Be accurate about what you earned',
        text: 'OpenAI says its Academy badges are not certifications. List both under Courses or Training, not Certifications. Recruiters notice, and accuracy builds trust.',
      },
      {
        type: 'prompt',
        title: 'Resume wording (copy and edit the dates)',
        text: 'COURSES\nAI Foundations, OpenAI Academy (badge, assessment passed at 80%+), Dec 2026\nAI Fluency: Framework & Foundations, Anthropic Academy (certificate of completion), Dec 2026',
      },
      {
        type: 'prompt',
        title: 'One line for LinkedIn or a cover letter',
        text: 'I recently completed OpenAI’s AI Foundations and Anthropic’s AI Fluency courses, and I use AI tools daily to [one real task you use AI for].',
        note: 'Only claim the task if it’s true for you.',
      },
    ],
    sources: [
      { label: 'OpenAI Help Center: OpenAI Academy courses', url: 'https://help.openai.com/en/articles/20001270' },
      { label: 'Anthropic Academy: AI Fluency course page', url: 'https://anthropic.skilljar.com/ai-fluency-framework-foundations' },
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}
