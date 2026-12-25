// Site words that repeat across pages. Change them here.

// The words follow "Brand Nexus website content, page by page".
// A fold is a section that opens on click: { t: title, p: [paragraphs], ul or ol: [items], after: [paragraphs] }

export const FOUR = [
  ['knowledge', 'Shared knowledge', 'Your company already knows a great deal, but most of it sits in files, inboxes and people\'s heads. We bring it together so your people and your AI can both use it.',
    { t: 'How shared knowledge learns', p: ['When a job is finished, what worked and what didn\'t goes back into the shared knowledge. The next person, or the next AI agent, starts from there and not from zero. A result in one part of the business can help another part that faces the same question. When someone leaves, what they knew stays.', 'This is why the companies that start early keep gaining. The tools can be bought by anyone. What your company has learned belongs only to you.'] }],
  ['people', 'Your people', 'People set the direction, do the work that needs judgment, and decide what is good enough to go out the door.',
    { t: 'What changes for your people', p: ['AI has no feel for your customers and no sense of what your company stands for. Your people do. With AI handling more of the repeated steps, their time moves to the parts of the job where experience matters most.', 'We want your most qualified person guiding the work while it is being made. That person catches a problem early, when it is still easy to fix.'] }],
  ['agents', 'AI agents', 'An AI agent is software that can carry out a task from start to finish. It finds information, prepares a draft, updates a system or sends a reminder, and it asks a person when it should.',
    { t: 'What an AI agent does, with real examples', p: ['These come from work we have done:'], ul: ['In a clinic, AI handles intake, scheduling and reminders by web, text and phone.', 'In a hospital, AI drafts the notes and suggests the billing codes, and a person reviews them.', 'In a law firm, AI researches case law and prepares the first draft of a brief.'], after: ['In each one, AI takes on steps that repeat and people keep the decisions that matter.'] }],
  ['value', 'Value', 'When the first three work together, the business moves faster, costs less to run and finds new revenue. Each project also makes the next one easier, so the value keeps growing.', null]
];

export const OFFERS = [
  { id: 'full', name: 'The full journey', line: 'From strategy to scale, with your people leading at every stage.', alt: 'People walking across a bridge and up a wide staircase in an open building.',
    home: 'We find where AI can create value in your business, build it with your people and scale it across the company.',
    sounds: 'We know AI matters, but we don\'t know where to begin.',
    text: 'This is for companies that want AI to change how the whole business works. We start by learning how your company runs today and where AI could make the biggest difference. Then we build the first priorities with your team, train the people who will use them, and extend what works to the rest of the business.',
    get: ['A clear picture of where you stand on AI today', 'A ranked list of opportunities, scored on business value and how practical they are', 'A roadmap that says what comes first and who owns it', 'Working AI, built with your team', 'People who know how to run it'],
    folds: [
      { t: 'What we do together, step by step', ol: ['<b>Understand the business.</b> We talk with your leadership team and key stakeholders. We look at how the work gets done, the tools and data you have, and what you have already tried with AI. We also look at what your competitors are doing and where your industry is heading.', '<b>Find the opportunities.</b> In working sessions with your teams, we collect the places where AI could help. We remove the ones that aren\'t realistic, such as ideas that depend on data you don\'t have.', '<b>Choose what comes first.</b> We score what is left on business value, on how practical it is, and on whether it makes later projects easier. You choose from a ranked list with the reasons in front of you.', '<b>Build and train.</b> We build the first priorities with your team and prepare the people who will use them.', '<b>Scale.</b> What works in one area moves to the next. Because everything draws on the same shared knowledge, later projects take less effort than the first.'] },
      { t: 'An example: a global beverage company', p: ['We mapped 82 ways AI could help the business and ranked them. The first one we built replaced a vendor line that cost $400K a year. It now costs $20K a year and was live in four weeks. That was one opportunity out of 82.'] }
    ] },
  { id: 'build', name: 'Build it', line: 'We build it with your team, on your own foundation.', alt: 'A hand drawing a workflow on a glass board, with steps for people and steps for AI agents.',
    home: 'You know what you want AI to do. We design it, build it with your team and put it to work.',
    sounds: 'We have a specific idea and need it built.',
    text: 'This is for companies that already know what they want AI to do. We take one opportunity at a time, design how it should work, and build it with the people who will use it. We use the tools and data you already have wherever we can, so you aren\'t starting over.',
    get: ['Working AI that does a specific job in your business', 'A redesigned way of working around it, so everyone knows who does what', 'Clear rules for what AI may do and when a person approves', 'A team that can run it without us'],
    folds: [
      { t: 'What we can build', p: ['Most projects fall into one of these groups. The first four come from our own client work.'], ul: ['<b>Reach the right customers.</b> AI predicts who a health insurer\'s customers are, so it can reach them with offers that fit.', '<b>Guide people through something complicated.</b> An AI concierge helps patients start a new treatment and brings in a nurse practitioner when they need one.', '<b>Take repeated work off people\'s desks.</b> AI handles a clinic\'s intake, scheduling and reminders.', '<b>Prepare work for an expert to review.</b> AI drafts medical notes and suggests billing codes, or researches case law and writes the first draft of a brief.', '<b>Put company knowledge to use.</b> AI helps people find and use what sits in years of files and documents that nobody has time to search.'] },
      { t: 'How a project works', p: ['We begin with the work, before the technology. We look at how the job is done today, where time is lost and what a good result looks like. Then we design the new way of working, including which steps AI takes, which steps stay with people and where someone checks the result.', 'Next we connect the data and tools, build it with your team, test it on real work and train the people who will use it. At the end it belongs to you and your team runs it.'] },
      { t: 'Which AI do you use?', p: ['We work with the leading AI providers, including Anthropic, OpenAI and Google. The right choice depends on the systems you already have and on the job. AI models change often, so we design your system in a way that lets you switch.'] }
    ] },
  { id: 'train', name: 'Train your people', line: 'They learn on the work they do every day.', alt: 'A person writing at a workbench beside a laptop, with colleagues working at a long table beyond.',
    home: 'Your teams learn to use AI in the work they already do, and your leaders learn how roles should change.',
    sounds: 'We have AI tools, but our people aren\'t using them well.',
    text: 'Many companies buy AI tools and find that a few people use them well while most don\'t. Training fixes part of that. The rest comes from being clear about how each job changes. We do both.',
    get: ['AI training for your teams, built around their own work', 'Recommendations on which roles should change, combine or be created', 'Updated job descriptions that show how AI fits into each role', 'Career paths that show people how they can grow', 'A plan your HR and business leaders can carry out'],
    folds: [
      { t: 'What the training covers', p: ['People start with the basics, including what AI does well, where it makes mistakes and how to check its work. Then they practice on tasks from their own jobs. Leaders get their own sessions on how to set direction for a team that works with AI.', 'We adjust the training to your company and to how much experience people already have. Nobody needs a technical background.'] },
      { t: 'Why roles matter as much as training', p: ['When AI takes on part of a job, people want to know what is expected of them now. If nobody says, the company splits into those who use AI and those who avoid it. Clear roles, fair ways to measure performance and a visible career path help everyone move forward together.'] }
    ] },
  { id: 'advise', name: 'Advise your leaders', line: 'Strategic guidance as the technology evolves.', alt: 'Leaders in conversation at a railing above an open floor.',
    home: 'Your leadership team gets steady guidance on AI strategy, vendors and what to do next as the technology evolves.',
    sounds: 'We have a plan and need to keep it current.',
    text: 'AI changes quickly, and a good plan can become outdated. We work alongside your leadership team so your strategy keeps up. Your people run the day-to-day work. We help you see what is changing, decide what matters for your business and choose what to do next.',
    get: ['Regular strategy sessions with your leadership team', 'Briefings on new AI capabilities and what they mean for you', 'Guidance on vendors, models and what to build next', 'A roadmap that stays up to date'],
    folds: [
      { t: 'Questions leaders bring to us', ul: ['Where should we invest next, and what should we stop?', 'Should we build this or buy it?', 'A vendor is making a big promise. Is it real?', 'A new AI model came out. Does it change our plan?', 'How do we explain our AI strategy to the board?'] }
    ] }
];

export const STAGES = [
  { id: 'crawl', name: 'Crawl', line: 'Set the foundation with what you already have, and put a few small things to use.',
    home: 'We set the foundation and put a few small things to use, so your people can see AI working in their own jobs.',
    text: 'Before building anything large, we need to understand your business and agree on where AI can help. We talk to the right people, look at how the work really gets done, and rank the opportunities with you. At the same time, we put a few small uses in place so your people can see results early and get comfortable with AI.',
    get: ['A clear picture of where you stand', 'A ranked list of where to start, with the reasons', 'A few small uses working in the business', 'Owners and basic rules for using AI'],
    test: 'Are the owners and rules in place, and did the first uses work?',
    folds: [
      { t: 'What happens in Crawl', ul: ['<b>We listen.</b> We talk with your leadership team and key stakeholders to get the right direction and context. We also talk with people who do the work, because they often see things leaders don\'t.', '<b>We look at the real work.</b> We review recent examples of the work itself, the tools and data you have, and anything you have already tried with AI.', '<b>We look outside.</b> We study what your competitors are doing and where your industry is heading.', '<b>We rank the opportunities.</b> Each one is scored on business value, on how practical it is, and on whether it makes later projects easier.', '<b>We start small.</b> We choose a few uses that are quick to put in place and that many people will notice.'] },
      { t: 'What we need from you', p: ['We need time with the right people, a picture of who does what and which tools they use, and a few real examples of recent work. If you have tried AI before, tell us about that too, even if it didn\'t go well. It helps to have one leader who can make decisions and open doors.'] }
    ] },
  { id: 'walk', name: 'Walk', line: 'Build it in one or more parts of your business, then scale it.',
    home: 'We build AI into one or more parts of the business, make sure it works well, and then scale it.',
    text: 'Now we build the first priorities. We choose parts of the business where AI can make a real difference and redesign how the work gets done there. Your team is involved from the start, so the new way of working fits them and they know how to run it. When it works well in one place, we extend it.',
    get: ['AI at work in one or more parts of your business', 'A new way of working that your people helped design', 'People trained to use it and run it', 'Clear rules for when a person approves'],
    test: 'Does it run cleanly, and do people trust it?',
    folds: [
      { t: 'What happens in Walk', ul: ['<b>We redesign the work first.</b> Adding AI to a process that doesn\'t work only makes the problems happen faster. We fix the process, then decide where AI belongs in it.', '<b>We build with your team.</b> We connect the data and tools, test on real work and adjust until the results are good.', '<b>We agree on the rules.</b> For each task, you decide what AI may do alone and what needs a person\'s approval.', '<b>We train the people who will use it.</b> They learn on their own work, with support while they get used to it.', '<b>We keep what we learn.</b> Lessons go back into your shared knowledge, so the next project starts further ahead.'] }
    ] },
  { id: 'run', name: 'Run', line: 'You are AI native. AI works across your business, and value grows as you scale.',
    home: 'AI works across the business. New ideas move into use faster, and value grows as you scale.',
    text: 'AI native means that AI is part of how your company normally works, the way email or the internet is today. The separate projects become one connected system, and what one team learns helps the others. New ideas move into use faster, because the foundation, the skills and the knowledge are already in place.',
    get: ['One connected system your team runs', 'One set of rules across the business', 'New ideas that move into use faster', 'Value that grows as you scale'],
    test: '',
    folds: [
      { t: 'What happens in Run', ul: ['<b>We connect the pieces.</b> Teams stop working from separate tools and start drawing on the same shared knowledge.', '<b>AI watches for change.</b> It follows signals from your customers, your market and your competitors, and suggests what to do next. Your people decide.', '<b>The system learns.</b> The result of each action is recorded, so the next suggestion is better informed.', '<b>Your team takes over.</b> They manage the AI agents, improve them and add new ones. We can stay on to advise your leaders.'] }
    ] }
];

export const LEVELS = [
  ['People do it', 'AI stays out of it.', 'A sensitive conversation with a customer'],
  ['AI helps', 'A person does the work with AI\'s support.', 'Preparing for an important meeting'],
  ['AI does it, an expert checks', 'Nothing goes out until a qualified person approves.', 'A first draft of a legal brief'],
  ['AI handles it and reports back', 'People step in only when something unusual comes up.', 'Appointment reminders']
];

export const FAQ = [
  { t: 'Do we need AI experience to start?', p: ['No. Many of the people we work with are new to this. We explain things in plain language and train your team as we go.'] },
  { t: 'Do we have to replace the systems we have?', p: ['Usually not. We build on the tools, data and ways of working you already have wherever we can.'] },
  { t: 'Who runs it when you leave?', p: ['Your team does. We build with them from the start and train them to run it. If you want continued guidance on strategy, we can keep advising your leaders.'] },
  { t: 'How long does it take?', p: ['It depends on your company, your goals and what you already have in place. We work in stages so you see results along the way.'] }
];

// id, number, what it measures, who, summary, full story [situation, what we did, result] when we have one
export const CASES = [
  ['pharma', '$174M', 'more revenue in six months', 'Pharmaceutical company', 'Half the prescriptions written for one of its drugs were never filled. AI now finds the patients who are likely to stop, and guides them through starting treatment.',
    ['Starting an advanced treatment can be confusing. Patients got lost partway through and gave up, and the company only found out after it had happened.', 'We built AI that spots the patients who are unlikely to fill a prescription, early enough to help them. An AI concierge guides them through the steps. When someone needs more than guidance, it sends them to a nurse practitioner.', '$174M in additional revenue in six months, and patient satisfaction rose 22%. The AI found patients the nurses never knew were in trouble.']],
  ['insurance', '+8%', 'customer growth', 'Large health insurance company', 'The company sells its plans through employers, so it couldn\'t see its own potential customers. AI now predicts who they are.',
    ['Employers offer the plans but don\'t share who works for them. The company was selling to people it couldn\'t identify, which made it hard to reach them with anything relevant.', 'We used AI to predict who works at those employers. That let the company reach them directly, with content and offers that fit.', 'Customers grew 8%. Its match rate, which is how often it could identify the people it wanted to reach, rose 84%. Return on ad spend rose 53%.']],
  ['beverage', '95%', 'lower cost for one vendor line', 'Global beverage company', 'Decades of knowledge sat in files, presentations and people\'s heads. We mapped 82 opportunities to use AI and built the first one.',
    ['The company knew a great deal about its business, but nobody could put it all to use across so many products.', 'We mapped 82 ways to work faster, spend less or do better work. Each one was scored on business value, on how practical it was and on what it would make possible later. Then we built the one at the top of the list.', 'A vendor line that cost $400K a year now costs $20K. It was live in four weeks. That was one opportunity out of 82.']],
  ['clinic', '39%', 'fewer missed appointments', 'Clinic with 100+ physicians', 'Patients were missing 18% of their appointments. AI now handles intake, scheduling and reminders by web, text and phone, and call waiting time fell by half.'],
  ['hospital', '44%', 'fewer denied claims', 'Private hospital in Brazil', 'AI drafts the medical notes and suggests the billing codes, and a person reviews them before they go out. Charting takes 70% less time.'],
  ['law', '33%', 'lower cost', 'Major law firm', 'AI researches case law and prepares the first draft of briefs, so lawyers no longer start from a blank page. Productivity rose 50%.'],
  ['agency', '40%', 'lower cost', 'Advertising agency', 'We redesigned how work moves across departments and launched the first version within 90 days. Productivity rose 70%.']
];

export const TERMS = [
  ['AI model', 'The engine behind an AI tool. ChatGPT, Gemini and Claude each run on one. It reads what you give it and produces an answer.'],
  ['AI agent', 'Software that uses an AI model to carry out a task from start to finish, and asks a person when it should.'],
  ['AI transformation', 'Changing how a company works so AI becomes a normal part of it. It covers the work, the people, the knowledge and the technology.'],
  ['AI native', 'A company where AI is already part of how the work gets done every day.'],
  ['Shared knowledge', 'What your company knows, collected in one place that both people and AI can use and add to.'],
  ['Oversight', 'The rules for what AI may do alone, what a person must approve, and who is responsible.']
];

// Shown until the live channel feed loads, and if it ever fails.
export const VIDEOS = [
  { t: 'ChatGPT Dots vs Gemini Minis vs Claude Duet for Marketing', len: '10:51', date: '2026-12-18T04:56:44Z', url: 'https://www.youtube.com/watch?v=1TgqjKkbns4', in: ['Marketing', 'AI tools'] },
  { t: '6 Ways GPT-6.3 Astra Helps Marketing, Sales & Service', len: '8:36', date: '2026-12-15T15:30:27Z', url: 'https://www.youtube.com/watch?v=HwNOwnlkILY', in: ['Marketing', 'Sales', 'Service'] }
];

export const CHANNEL = 'https://www.youtube.com/@BrandNexus';
