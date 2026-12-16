export interface CategorizedPrompts {
  category: string;
  icon: string;
  prompts: string[];
}

export const CATEGORIZED_PROMPTS: CategorizedPrompts[] = [
  {
    category: 'Work & Office',
    icon: '💼',
    prompts: [
      "me pretending to understand the meeting",
      "pretending to look busy when the boss walks past",
      "when someone says 'quick question' at 4:55 PM",
      "saying 'as per my last email' with pure rage",
      "accidentally replying all to company email",
      "putting 'collaborative team player' on resume while hating everyone",
      "joining Zoom meeting with camera accidentally on",
    ],
  },
  {
    category: 'Code & Tech',
    icon: '💻',
    prompts: [
      "when the code compiles on the first try",
      "pushing untested code straight to main branch",
      "fixing a CSS bug by adding !important to everything",
      "senior engineer watching junior deploy on Friday",
      "closing 47 chrome tabs after finishing one project",
      "realizing the bug was a missing semicolon",
      "trying to exit Vim for the first time",
      "reading my own code from 6 months ago",
      "stack overflow being down during an outage",
    ],
  },
  {
    category: 'Daily Life & Chaos',
    icon: '🔥',
    prompts: [
      "cat realizing it's Monday morning",
      "servers on fire but this is fine",
      "waking up 2 minutes before the alarm rings",
      "drinking coffee at 3 AM to meet the deadline",
      "saying 'no worries' while drowning in worries",
      "my last two brain cells during a lecture",
      "me agreeing to terms and conditions without reading",
      "dog waiting for pizza delivery",
      "checking bank account after weekend trip",
    ],
  },
  {
    category: 'Weekend & Freedom',
    icon: '🎉',
    prompts: [
      "friday 5pm clocking out for the weekend",
      "leaving at 4:59 PM before anyone asks questions",
      "waking up with zero alarms set for Saturday",
      "canceling plans and staying in bed all day",
      "paycheck hitting the bank account at midnight",
    ],
  },
  {
    category: 'Gaming & Anime',
    icon: '🎮',
    prompts: [
      "boss fight phase 2 music starts playing",
      "when you clutch a 1v4 with 1 HP remaining",
      "spending 3 hours in character customization screen",
      "skipping the tutorial and immediately dying",
      "losing 5 ranked matches in a row but saying one more",
    ],
  },
  {
    category: 'Skeleton & Stickman Dances',
    icon: '💀',
    prompts: [
      "spooky skeleton dancing into the weekend",
      "stickman running away from responsibilities",
      "heavy metal skeleton playing air guitar at 3 AM",
      "skeleton doing the floss dance after fixing the bug",
      "cyber stickman doing kung fu kicks in production",
      "moonwalking out of the office on Friday",
      "spooky bones doing the disco dance in dark void",
    ],
  },
  {
    category: 'People & Animated Humans',
    icon: '🏃',
    prompts: [
      "businessman in suit doing floss dance on Friday",
      "woman dancing queen celebrating in dress",
      "dude moonwalking out of the Zoom meeting",
      "toddler child having a tantrum in grocery store",
      "kid doing the floss dance after beating video game",
      "man shredding air guitar with headphones on blast",
      "woman doing kung fu kick to Monday morning alarm",
    ],
  },
  {
    category: 'Dogs & Cats Animal Zoomies',
    icon: '🐾',
    prompts: [
      "happy golden dog running with zoomies",
      "dog standing on two legs doing disco dance",
      "cat doing zoomies and pouncing at 3 AM",
      "dog begging for pizza with front paws waving",
      "orange cat running from imaginary vacuum cleaner",
      "dog wagging tail at warp speed hearing the word treat",
    ],
  },
];

export const ALL_PROMPTS = CATEGORIZED_PROMPTS.flatMap((c) => c.prompts);

export function getRandomPrompt(currentPrompt?: string): string {
  const filtered = ALL_PROMPTS.filter((p) => p !== currentPrompt);
  return filtered[Math.floor(Math.random() * filtered.length)];
}
