import React, { useState, useMemo, useEffect } from 'react';

const LEARNING_SKILLS_DATA = {
  Responsibility: {
    short: 'Resp',
    description: 'Fulfilling commitments, accepting accountability, and showing respect for the environment and community.',
    lookFors: [
      {
        category: 'Commitment & Punctuality',
        items: [
          'Submits all major assignments, tasks, and reflections by established due dates.',
          'Consistently finishes homework and assigned readings without needing reminders.',
          'Uses class time effectively to maximize output and task completion.',
          'Arrives to class and appointments punctually, ready to begin work.',
          'Follows through on commitments made to peers and teachers.',
          'Manages all required course materials and supplies efficiently.',
        ],
      },
      {
        category: 'Accountability & Conduct',
        items: [
          'Accepts responsibility for mistakes in work or conduct without blaming others.',
          'Follows all school and classroom rules and procedures consistently.',
          'Demonstrates ethical behaviour, including academic honesty and integrity.',
          'Takes care of personal, classroom, and school property.',
          'Manages their own behaviour, making positive choices without prompting.',
          'Responds positively and constructively to feedback and redirection.',
        ],
      },
    ],
  },
  Organization: {
    short: 'Org',
    description: 'Managing time, tasks, resources, and environment effectively to complete work.',
    lookFors: [
      {
        category: 'Time Management & Planning',
        items: [
          'Consistently uses a physical or digital planner to record assignments and due dates.',
          'Creates a realistic and sequential plan for completing long-term projects.',
          'Prioritizes tasks effectively, starting with the most important or urgent items.',
          'Breaks down complex tasks into manageable sub-steps with timelines.',
          'Sets realistic goals for daily and weekly productivity.',
          'Considers transition times and potential delays when planning tasks.',
        ],
      },
      {
        category: 'Resource & Material Management',
        items: [
          'Maintains a tidy and functional workspace at their desk and at home.',
          'Keeps digital files organized in logical folders with descriptive file names.',
          'Organizes binders or notebooks with clear subject dividers and labels.',
          'Brings all necessary materials and tools to class and group meetings.',
          'Efficiently locates and retrieves necessary resources (books, links, notes).',
          'Systematically reviews and files graded work for future reference.',
        ],
      },
    ],
  },
  'Independent Work': {
    short: 'Indep',
    description: 'Initiating, monitoring, and completing learning tasks with minimal direct supervision.',
    lookFors: [
      {
        category: 'Focus & Sustained Attention',
        items: [
          'Remains fully engaged on assigned tasks for extended periods without needing redirection.',
          'Resists distractions from peers, devices, or the surrounding environment.',
          'Uses designated work periods entirely for productive work related to the learning goal.',
          'Begins tasks promptly upon receiving instructions.',
          'Stays focused on one task until completion before moving to the next.',
          'Demonstrates persistence when encountering difficult concepts or challenges.',
        ],
      },
      {
        category: 'Self-Monitoring & Resourcefulness',
        items: [
          'Consults multiple appropriate resources (notes, textbook, online) before asking for help.',
          'Identifies and attempts to correct errors in their own work.',
          'Applies previously learned concepts to new and unfamiliar problems.',
          'Monitors and adjusts their pace to meet established timelines.',
          'Uses self-assessment tools (checklists, rubrics) to evaluate own progress.',
          'Works effectively without constant peer interaction or adult guidance.',
        ],
      },
    ],
  },
  Collaboration: {
    short: 'Collab',
    description: 'Working effectively with others, contributing to group goals, and respecting diverse perspectives.',
    lookFors: [
      {
        category: 'Teamwork & Contribution',
        items: [
          'Accepts an equitable share of the workload within a group task.',
          'Offers relevant ideas and information to help the group achieve its goals.',
          'Takes on various roles within a group, including leadership and support roles.',
          'Encourages and motivates other group members to participate fully.',
          'Completes assigned group responsibilities reliably and on time.',
          'Acknowledges the contributions and efforts of peers.',
        ],
      },
      {
        category: 'Communication & Conflict Resolution',
        items: [
          'Listens attentively and responds respectfully to the ideas and opinions of others.',
          'Uses appropriate communication skills to convey meaning clearly.',
          'Works with others to resolve conflicts or disagreements constructively.',
          'Builds consensus within a group to ensure shared direction and purpose.',
          'Shares information and resources openly with group members.',
          'Demonstrates respect for diverse cultural values and traditions.',
        ],
      },
    ],
  },
  Initiative: {
    short: 'Init',
    description: 'Demonstrating curiosity, creativity, a positive attitude, and a willingness to take risks.',
    lookFors: [
      {
        category: 'Curiosity & Self-Starting',
        items: [
          'Looks for and acts upon new ideas and opportunities for learning.',
          'Approaches new and challenging tasks with a positive and enthusiastic attitude.',
          'Independently seeks out additional resources beyond the minimum required.',
          'Asks thoughtful, probing questions that extend classroom discussions.',
          'Seeks out new tasks or offers help without being asked.',
          'Connects new learning to prior knowledge or real-world events.',
        ],
      },
      {
        category: 'Risk-Taking & Innovation',
        items: [
          'Demonstrates a willingness to take intellectual risks and try novel approaches.',
          'Contributes original ideas or innovative procedures to problem-solving.',
          'Confidently attempts tasks even when the outcome is uncertain.',
          'Suggests modifications or improvements to classroom routines or processes.',
          'Advocates appropriately for their own learning needs or the rights of others.',
          'Challenges ideas or assumptions in a respectful, inquisitive manner.',
        ],
      },
    ],
  },
  'Self-Regulation': {
    short: 'Self-Reg',
    description: 'Setting goals, monitoring progress, managing emotions, and seeking assistance when needed.',
    lookFors: [
      {
        category: 'Goal Setting & Monitoring',
        items: [
          'Sets realistic, measurable, and achievable goals for specific learning skills.',
          'Independently monitors their own progress toward their established goals.',
          'Adjusts or revises personal goals based on new feedback or changing priorities.',
          'Identifies and reflects critically on their own strengths and areas for improvement.',
          'Makes effective use of goal-setting tools or checklists.',
          'Accepts and uses descriptive feedback to plan next steps for learning.',
        ],
      },
      {
        category: 'Effort & Emotional Management',
        items: [
          'Demonstrates perseverance and sustained effort, especially when facing difficulty.',
          'Identifies appropriate learning strategies and choices to meet personal needs.',
          'Manages frustration or stress in a constructive manner during complex tasks.',
          'Seeks clarification or assistance from the teacher or peers when genuinely needed.',
          'Reflects on their emotions and how they impact their learning.',
          'Maintains a positive outlook and rebounds quickly after setbacks.',
        ],
      },
    ],
  },
};

const SCORING_FRAMEWORKS = {
  Responsibility: {
    E: {
      criteria: 'Consistently and independently fulfills commitments across all contexts without reminders.',
      evidence: 'All tasks submitted on time; arrives fully prepared; proactively manages missed work and repairs mistakes ethically.',
      defense: 'Across multiple tasks and observations, the student met every commitment independently and modeled accountability for peers.',
    },
    G: {
      criteria: 'Frequently fulfills commitments with rare, minor reminders.',
      evidence: 'Meets almost all deadlines; usually prepared and follows routines; accepts feedback and corrects conduct when prompted once.',
      defense: 'The student reliably demonstrates responsibility in daily routines, needing only occasional, light redirection.',
    },
    S: {
      criteria: 'Inconsistently fulfills commitments; relies on periodic adult reminders.',
      evidence: 'Some late/incomplete tasks; occasionally arrives unprepared; requires follow-up to take ownership or finish missed work.',
      defense: 'Evidence shows the student can meet expectations, but consistency depends on structured check-ins and reminders.',
    },
    N: {
      criteria: 'Rarely fulfills commitments even with frequent reminders and support.',
      evidence: 'Repeated missed deadlines or missing materials; ongoing off-task conduct; resists accepting accountability for choices.',
      defense: 'Documented observations show significant gaps in task completion and accountability requiring direct intervention.',
    },
  },
  Organization: {
    E: {
      criteria: 'Independently creates, maintains, and adapts effective planning and material systems.',
      evidence: 'Actively uses planner/digital folders; breaks long-term projects into steps; locates materials immediately every class.',
      defense: 'The student consistently plans ahead and manages time and resources with zero adult scaffolding.',
    },
    G: {
      criteria: 'Effectively uses established organizational systems with minimal prompting.',
      evidence: 'Records most due dates; keeps binders/files generally orderly; completes multi-step tasks with minor pacing support.',
      defense: 'Classroom work and materials show reliable organization, with only rare lapses during busy periods.',
    },
    S: {
      criteria: 'Uses organizational tools inconsistently; requires periodic teacher scaffolding.',
      evidence: 'Planner partially completed; workspace or files sometimes cluttered; occasionally misses steps in multi-part assignments.',
      defense: 'The student demonstrates basic organizational skills but needs ongoing prompts to prioritize and maintain systems.',
    },
    N: {
      criteria: 'Struggles to plan, prioritize, or keep materials accessible even with support.',
      evidence: 'Frequently loses handouts/files; unable to break down tasks; arrives without required tools or misses key steps.',
      defense: 'Observations and missing/disorganized work indicate a need for daily, step-by-step organizational coaching.',
    },
  },
  'Independent Work': {
    E: {
      criteria: 'Initiates, sustains focus, troubleshoots, and self-monitors quality completely independently.',
      evidence: 'Begins immediately; resists distractions for full periods; checks notes/rubrics and self-corrects before asking for help.',
      defense: 'Work logs and observations confirm sustained, self-directed productivity and resourcefulness across all tasks.',
    },
    G: {
      criteria: 'Works productively with minimal supervision and uses resources appropriately.',
      evidence: 'Usually starts promptly; stays focused most of the period; attempts troubleshooting before seeking teacher assistance.',
      defense: 'The student reliably completes independent tasks and only needs occasional check-ins to confirm direction.',
    },
    S: {
      criteria: 'Demonstrates focus and resourcefulness inconsistently; needs periodic redirection.',
      evidence: 'Takes time to begin; occasionally distracted by peers/devices; asks for help before checking provided resources.',
      defense: 'The student can work independently for short bursts but requires teacher prompting to sustain focus and monitor quality.',
    },
    N: {
      criteria: 'Rarely sustains independent effort; heavily dependent on direct adult guidance.',
      evidence: 'Frequently off-task or distracted; waits to be walked through each step; leaves tasks incomplete without close supervision.',
      defense: 'Repeated observations show difficulty initiating and completing work without continuous one-to-one support.',
    },
  },
  Collaboration: {
    E: {
      criteria: 'Actively elevates group work, shares load equitably, and models respectful conflict resolution.',
      evidence: 'Fulfills roles thoroughly; invites quieter peers in; listens actively and synthesizes diverse ideas to reach consensus.',
      defense: 'Group artifacts and observations show the student consistently strengthens team dynamics and leads respectfully.',
    },
    G: {
      criteria: 'Contributes reliably to group goals and communicates respectfully with minimal support.',
      evidence: 'Completes assigned share on time; listens attentively; shares materials and responds positively to peer ideas.',
      defense: 'The student is a dependable, respectful team member who cooperates well across varied groupings.',
    },
    S: {
      criteria: 'Participates in group tasks inconsistently; sometimes needs support with equity or listening.',
      evidence: 'Does minimum assigned share or relies on peers; needs reminders to take turns, listen, or resolve disagreements calmly.',
      defense: 'Group observations show cooperative intent, though active contribution and interpersonal skills still need prompting.',
    },
    N: {
      criteria: 'Rarely contributes equitably or disrupts group functioning despite coaching.',
      evidence: 'Avoids assigned roles; interrupts, dismisses peers, or struggles to resolve conflict even with adult mediation.',
      defense: 'Documented group interactions show ongoing challenges working respectfully and equitably with others.',
    },
  },
  Initiative: {
    E: {
      criteria: 'Proactively seeks new learning, takes intellectual risks, and extends thinking independently.',
      evidence: 'Self-starts eagerly; asks probing "why/what if" questions; brings outside connections or tries creative approaches.',
      defense: 'Class participation and assignments consistently show curiosity and effort well beyond minimum requirements.',
    },
    G: {
      criteria: 'Approaches new tasks positively and participates actively without needing encouragement.',
      evidence: 'Begins work willingly; volunteers ideas in class; occasionally explores related questions or extra resources.',
      defense: 'The student demonstrates a consistently positive, curious attitude and engages readily in classroom learning.',
    },
    S: {
      criteria: 'Engages when invited but rarely self-starts or extends learning independently.',
      evidence: 'Completes required minimums; participates mainly when called upon; hesitant to try unfamiliar or challenging options.',
      defense: 'The student is willing to engage with teacher prompting, but independent curiosity and risk-taking are still emerging.',
    },
    N: {
      criteria: 'Avoids new challenges and requires significant encouragement to begin or participate.',
      evidence: 'Reluctant to start tasks even after instructions; rarely contributes ideas; disengages when tasks feel unfamiliar.',
      defense: 'Observations show limited engagement or self-starting, requiring structured encouragement to participate.',
    },
  },
  'Self-Regulation': {
    E: {
      criteria: 'Independently sets goals, monitors progress, manages emotions, and adapts strategies effectively.',
      evidence: 'Tracks realistic goals; uses descriptive feedback to revise; stays calm during setbacks and seeks help at the right time.',
      defense: 'Reflections and classroom behaviour show mature self-awareness, emotional regulation, and strategic perseverance.',
    },
    G: {
      criteria: 'Monitors own effort, manages frustration well, and applies feedback with minimal prompting.',
      evidence: 'Seeks clarification when genuinely stuck; responds constructively to critique; usually transitions and recovers smoothly.',
      defense: 'The student reliably demonstrates self-control and uses feedback well, with only occasional support during stress.',
    },
    S: {
      criteria: 'Sets goals and manages emotions inconsistently; benefits from periodic adult coaching.',
      evidence: 'Needs help turning feedback into next steps; occasionally frustrated or impulsive during challenging tasks/transitions.',
      defense: 'Evidence shows developing self-awareness, with adult support still needed to monitor progress and regulate frustration.',
    },
    N: {
      criteria: 'Struggles to set goals, manage impulses/emotions, or persevere through setbacks independently.',
      evidence: 'Gives up quickly or reacts defensively to feedback; frequent difficulty with transitions or emotional control.',
      defense: 'Ongoing observations show a need for direct co-regulation strategies and structured goal-setting support.',
    },
  },
};

function getLetterGrade(avg) {
  if (avg === null || Number.isNaN(avg)) {
    return { letter: '—', classes: 'bg-slate-200 text-slate-700 border border-slate-300' };
  }
  if (avg >= 9.0) return { letter: 'E', classes: 'bg-emerald-700 text-white border border-emerald-800' };
  if (avg >= 7.0) return { letter: 'G', classes: 'bg-blue-700 text-white border border-blue-800' };
  if (avg >= 5.0) return { letter: 'S', classes: 'bg-amber-400 text-slate-900 border border-amber-500' };
  return { letter: 'N', classes: 'bg-rose-700 text-white border border-rose-800' };
}

const STORAGE_KEY = 'learning-skills-tracker-v1';

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

function isValidData(d) {
  return (
    isObject(d) &&
    Array.isArray(d.targets) &&
    d.targets.every((t) => typeof t === 'string') &&
    Array.isArray(d.students) &&
    d.students.every(
      (s) =>
        isObject(s) &&
        typeof s.id === 'string' &&
        typeof s.name === 'string' &&
        isObject(s.scores) &&
        Object.values(s.scores).every(isObject)
    )
  );
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { data: null, error: '' };
    const data = JSON.parse(raw);
    if (isValidData(data)) return { data, error: '' };
  } catch {
    // Reported below
  }
  // Leave unreadable data untouched rather than overwriting it
  return { data: null, error: 'Saved data could not be read. Automatic saving is off.' };
}

const SKILL_FOCUS = {
  Responsibility: 'meeting commitments and taking ownership',
  Organization: 'managing time, tasks and materials',
  'Independent Work': 'working with minimal supervision',
  Collaboration: 'contributing to and supporting a group',
  Initiative: 'showing curiosity and trying new things',
  'Self-Regulation': 'setting goals and managing challenges',
};

function buildDrafts({ name, term, length, skills, targets, lookForMap, scores }) {
  const first = name.split(' ')[0];
  const all = [];
  const results = [];

  skills.forEach((skill) => {
    const items = targets
      .filter((id) => id.startsWith(`${skill}--`) && typeof scores[id] === 'number')
      .map((id) => ({ text: lookForMap[id].description, score: scores[id] }));
    if (!items.length) return;
    all.push(...items);
    const avg = items.reduce((sum, i) => sum + i.score, 0) / items.length;
    const [word, how] =
      avg >= 9 ? ['excellent', 'consistently and independently']
      : avg >= 7 ? ['good', 'with little prompting']
      : avg >= 5 ? ['satisfactory', 'with occasional reminders']
      : ['developing', 'with frequent support'];
    results.push({ skill, word, how });
  });

  const low = [...all].sort((a, b) => a.score - b.score)[0];
  const goal = low.text.charAt(0).toLowerCase() + low.text.slice(1, -1);
  const next = `"${goal}"`;

  const voices = [
    ['Warm & Encouraging', 'shows', `It has been a pleasure supporting ${first} during ${term}.`,
      `With encouragement, a next goal for ${first} is this look-for: ${next}.`],
    ['Direct & Professional', 'demonstrates', `This comment summarizes ${first}'s Learning Skills for ${term}.`,
      `The priority for improvement is this look-for: ${next}.`],
    ['Growth-Focused & Action-Oriented', 'is showing', `${term} gives ${first} a clear starting point for growth.`,
      `To move forward, ${first} can set and check a weekly goal for this look-for: ${next}.`],
  ];

  return voices.map(([voice, verb, opening, closing]) => {
    let body;
    if (length === 'concise') {
      const groups = {};
      results.forEach((r) => (groups[r.word] ||= []).push(r.skill));
      body = Object.entries(groups).map(
        ([word, names]) => `${first} ${verb} ${word} skills in ${names.join(', ')}.`
      );
    } else if (length === 'detailed') {
      body = results.map(
        (r) => `In ${r.skill}, which involves ${SKILL_FOCUS[r.skill]}, ${first} ${verb} ${r.word} skills and meets expectations ${r.how}.`
      );
    } else {
      body = results.map((r) => `In ${r.skill}, ${first} ${verb} ${r.word} skills ${r.how}.`);
    }
    return { voice, comment: [opening, ...body, closing].join(' ') };
  });
}

export default function App() {
  const [saved] = useState(loadSaved);
  const [canSave, setCanSave] = useState(!saved.error);
  const [saveError, setSaveError] = useState(saved.error);
  const [currentTerm, setCurrentTerm] = useState('Term 1');
  const [activeTab, setActiveTab] = useState('targets');
  const [activeSkill, setActiveSkill] = useState('Responsibility');
  const [activeStudentId, setActiveStudentId] = useState(saved.data ? saved.data.students[0]?.id || null : 'stu-1');
  const [newStudentName, setNewStudentName] = useState('');
  const [openFrameworks, setOpenFrameworks] = useState(new Set());
  const [toast, setToast] = useState('');

  // AI Comment Studio state
  const [commentLength, setCommentLength] = useState('standard');
  const [focusSkill, setFocusSkill] = useState('ALL');
  const [teacherSample, setTeacherSample] = useState('');
  const [comments, setComments] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiKey, setApiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '');

  const [targetedLookForIds, setTargetedLookForIds] = useState(
    () =>
      new Set(saved.data?.targets ?? [
        'Responsibility--0--0',
        'Responsibility--0--2',
        'Organization--0--0',
        'Independent Work--0--0',
        'Collaboration--0--0',
        'Initiative--0--1',
        'Self-Regulation--0--0',
      ])
  );

  const [students, setStudents] = useState(() => saved.data?.students ?? [
    {
      id: 'stu-1',
      name: 'Maya Patel',
      scores: {
        'Term 1': {
          'Responsibility--0--0': 9,
          'Responsibility--0--2': 8,
          'Organization--0--0': 9,
          'Independent Work--0--0': 9,
          'Collaboration--0--0': 8,
          'Initiative--0--1': 7,
          'Self-Regulation--0--0': 8,
        },
      },
    },
    {
      id: 'stu-2',
      name: 'Liam Tremblay',
      scores: {
        'Term 1': {
          'Responsibility--0--0': 6,
          'Responsibility--0--2': 7,
          'Organization--0--0': 5,
          'Independent Work--0--0': 6,
          'Collaboration--0--0': 8,
          'Initiative--0--1': 8,
          'Self-Regulation--0--0': 5,
        },
      },
    },
    {
      id: 'stu-3',
      name: 'Sofia Chen',
      scores: {
        'Term 1': {
          'Responsibility--0--0': 10,
          'Responsibility--0--2': 9,
          'Organization--0--0': 10,
          'Independent Work--0--0': 9,
          'Collaboration--0--0': 10,
          'Initiative--0--1': 9,
          'Self-Regulation--0--0': 9,
        },
      },
    },
  ]);

  useEffect(() => {
    if (!canSave) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ students, targets: Array.from(targetedLookForIds) })
      );
      setSaveError('');
    } catch {
      setSaveError('Changes are not being saved in this browser. Export a backup.');
    }
  }, [students, targetedLookForIds, canSave]);

  const lookForMap = useMemo(() => {
    const map = {};
    Object.keys(LEARNING_SKILLS_DATA).forEach((skill) => {
      LEARNING_SKILLS_DATA[skill].lookFors.forEach((section, catIndex) => {
        section.items.forEach((item, itemIndex) => {
          const id = `${skill}--${catIndex}--${itemIndex}`;
          map[id] = { id, skill, category: section.category, description: item };
        });
      });
    });
    return map;
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const activeStudent = students.find((s) => s.id === activeStudentId) || null;

  const handleAddStudent = (e) => {
    e.preventDefault();
    const trimmed = newStudentName.trim();
    if (!trimmed) return;
    const newStu = { id: `stu-${Date.now()}`, name: trimmed, scores: {} };
    setStudents((prev) => [...prev, newStu]);
    setActiveStudentId(newStu.id);
    setNewStudentName('');
    showToast(`Added ${trimmed}`);
  };

  const handleDeleteStudent = (e, id) => {
    e.stopPropagation();
    const next = students.filter((s) => s.id !== id);
    setStudents(next);
    if (activeStudentId === id) {
      setActiveStudentId(next[0]?.id || null);
    }
  };

  const exportBackup = () => {
    const json = JSON.stringify({ students, targets: Array.from(targetedLookForIds) }, null, 2);
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `learning-skills-backup-${new Date().toLocaleDateString('en-CA')}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const importBackup = async (e) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!isValidData(data)) throw new Error('Invalid backup');
      if (!window.confirm('Replace all current students, scores and targets with this backup?')) return;
      setStudents(data.students);
      setTargetedLookForIds(new Set(data.targets));
      setActiveStudentId(data.students[0]?.id || null);
      setComments([]);
      setCanSave(true);
      showToast('Backup imported.');
    } catch {
      showToast('That file is not a valid backup.');
    } finally {
      input.value = ''; // lets the same file be chosen again
    }
  };

  const toggleTarget = (id) => {
    setTargetedLookForIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllInSkill = (skillName) => {
    const ids = [];
    LEARNING_SKILLS_DATA[skillName].lookFors.forEach((section, catIndex) => {
      section.items.forEach((_, itemIndex) => {
        ids.push(`${skillName}--${catIndex}--${itemIndex}`);
      });
    });
    setTargetedLookForIds((prev) => {
      const next = new Set(prev);
      const allSelected = ids.every((id) => next.has(id));
      ids.forEach((id) => (allSelected ? next.delete(id) : next.add(id)));
      return next;
    });
  };

  const toggleFramework = (skill) => {
    setOpenFrameworks((prev) => {
      const next = new Set(prev);
      if (next.has(skill)) next.delete(skill);
      else next.add(skill);
      return next;
    });
  };

  const updateScore = (studentId, lookForId, rawValue) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const termScores = { ...(s.scores?.[currentTerm] || {}) };
        if (rawValue === '') {
          delete termScores[lookForId];
        } else {
          const val = parseInt(rawValue, 10);
          if (Number.isNaN(val)) return s;
          termScores[lookForId] = Math.max(1, Math.min(10, val));
        }
        return { ...s, scores: { ...s.scores, [currentTerm]: termScores } };
      })
    );
  };

  const copyComment = (text, voice) => {
    navigator.clipboard.writeText(text).then(() => showToast(`Copied "${voice}" comment!`));
  };

  const generateComments = async () => {
    if (!activeStudent) {
      showToast('Please select a student first.');
      return;
    }
    const termScores = activeStudent.scores?.[currentTerm] || {};
    const skills = focusSkill === 'ALL' ? Object.keys(LEARNING_SKILLS_DATA) : [focusSkill];
    const lines = [];

    skills.forEach((skill) => {
      const ids = Array.from(targetedLookForIds).filter((id) => id.startsWith(`${skill}--`));
      const scored = ids
        .map((id) => ({ info: lookForMap[id], score: termScores[id] }))
        .filter((x) => x.info && typeof x.score === 'number');
      if (scored.length === 0) return;
      const avg = scored.reduce((a, b) => a + b.score, 0) / scored.length;
      const grade = getLetterGrade(avg).letter;
      lines.push(
        `${skill}: ${grade} (${avg.toFixed(1)}/10)\n${scored
          .map((x) => `- ${x.info.description} (${x.score}/10)`)
          .join('\n')}`
      );
    });

    const summaryText = lines.join('\n\n');
    if (!summaryText) {
      showToast(`No scores entered for ${activeStudent.name} in ${currentTerm}.`);
      return;
    }

    setIsGenerating(true);

    // Optional live Gemini call if teacher supplies an API key
    if (apiKey.trim()) {
      const wordTarget =
        commentLength === 'concise'
          ? '55-65 words'
          : commentLength === 'detailed'
          ? '150-175 words'
          : '100-120 words';
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
            apiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are an Ontario educator writing report card Learning Skills comments.\nStudent: ${activeStudent.name}\nTerm: ${currentTerm}\nLength: ${wordTarget} per comment. Each comment must name and address every learning skill in the Data.\n${
                        teacherSample ? `Teacher Writing Sample:\n"${teacherSample}"\n` : ''
                      }\nData:\n${summaryText}\n\nReturn a JSON array of exactly 3 objects with keys "voice" and "comment" for: "Warm & Encouraging", "Direct & Professional", and "Growth-Focused & Action-Oriented".`,
                    },
                  ],
                },
              ],
              generationConfig: { responseMimeType: 'application/json' },
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.candidates[0].content.parts[0].text);
          if (Array.isArray(parsed)) {
            setComments(parsed);
            setIsGenerating(false);
            return;
          }
        }
        console.error('Gemini error', res.status, await res.text());
      } catch (err) {
        console.error('Gemini error', err);
      }
    }

    // Built-in drafts
    setComments(
      buildDrafts({
        name: activeStudent.name,
        term: currentTerm,
        length: commentLength,
        skills,
        targets: Array.from(targetedLookForIds),
        lookForMap,
        scores: termScores,
      })
    );
    setIsGenerating(false);
    showToast(apiKey.trim() ? 'Gemini failed. Showing built-in drafts.' : 'Generated 3 drafts.');
  };

  return (
    <div className="min-h-screen bg-slate-200 p-3 sm:p-6 text-slate-900">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <header className="bg-indigo-900 text-white px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="App logo"
              className="w-12 h-12 rounded-xl bg-white/10 p-1 object-contain border border-white/20"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold">
                Ontario Learning Skills & Assessment Tracker
              </h1>
              <p className="text-sm text-indigo-200">
                Select Look-Fors, evaluate on a 10-point scale, and generate 3-voice report card comments.
              </p>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            Term:
            <select
              value={currentTerm}
              onChange={(e) => {
                setCurrentTerm(e.target.value);
                setComments([]);
              }}
              className="bg-white text-slate-900 font-bold text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <option value="Progress Report">Progress Report</option>
              <option value="Term 1">Term 1</option>
              <option value="Term 2">Term 2</option>
            </select>
          </label>
        </header>

        {/* Status Bar */}
        <div className="bg-slate-900 text-white px-5 py-3 flex flex-wrap justify-between items-center gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900 font-extrabold text-xs">
                {targetedLookForIds.size}
              </span>
              Look-Fors Targeted
            </span>
            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-teal-400 text-slate-900 font-extrabold text-xs">
                {students.length}
              </span>
              Students in Roster
            </span>
          </div>
          <div className="font-semibold text-slate-200 flex items-center gap-2">
            <span className="text-slate-400 font-normal">Selected Student:</span>
            <span className="px-3 py-0.5 rounded-full bg-indigo-500 text-white font-bold">
              {activeStudent ? activeStudent.name : 'None Selected'}
            </span>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex flex-col lg:flex-row min-h-[620px]">
          {/* Left Sidebar: Class Roster */}
          <aside className="lg:w-1/4 p-5 border-b lg:border-r lg:border-b-0 border-slate-200 bg-slate-50 flex flex-col">
            <h2 className="text-base font-bold text-slate-800 mb-3">Class Roster</h2>
            <form onSubmit={handleAddStudent} className="mb-4 flex gap-2">
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Student name..."
                className="flex-1 min-w-0 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-indigo-700"
              >
                + Add
              </button>
            </form>
            <div className="space-y-2 flex-1 max-h-60 lg:max-h-[480px] overflow-y-auto pr-1">
              {students.map((s) => {
                const selected = s.id === activeStudentId;
                return (
                  <div
                    key={s.id}
                    onClick={() => {
                      setActiveStudentId(s.id);
                      setComments([]);
                    }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition border ${
                      selected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
                    }`}
                  >
                    <span className="text-sm font-medium truncate pr-2">{s.name}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${s.name}`}
                      onClick={(e) => handleDeleteStudent(e, s.id)}
                      className="text-xs opacity-70 hover:opacity-100 px-1"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={exportBackup}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Export backup
              </button>
              <label className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-center text-slate-700 hover:bg-slate-100 cursor-pointer focus-within:ring-2 focus-within:ring-indigo-500">
                Import backup
                <input type="file" accept=".json,application/json" onChange={importBackup} className="sr-only" />
              </label>
              <p role="status" className={`text-xs ${saveError ? 'text-rose-700 font-semibold' : 'text-slate-500'}`}>
                {saveError || 'Changes save automatically in this browser.'}
              </p>
            </div>
          </aside>

          {/* Right Content */}
          <div className="lg:w-3/4 flex flex-col bg-white">
            <nav className="flex border-b-2 border-slate-300 bg-slate-100 px-4 pt-2 gap-1 overflow-x-auto">
              {[
                { id: 'targets', label: '1. Select Targets (Look-For Tool)' },
                { id: 'evaluate', label: '2. Student Assessment Workbench' },
                { id: 'summary', label: '3. Class Overview (E / G / S / N)' },
                { id: 'comments', label: '4. AI Comment Studio ✨' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`py-3 px-4 text-sm rounded-t-lg border-b-4 transition whitespace-nowrap ${
                    activeTab === t.id
                      ? 'font-extrabold border-indigo-800 text-indigo-900 bg-white'
                      : 'font-bold border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </nav>

            <div className="p-5 sm:p-6 flex-1 overflow-y-auto max-h-[680px]">
              {/* TAB 1: Targets */}
              {activeTab === 'targets' && (
                <div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {Object.keys(LEARNING_SKILLS_DATA).map((skill) => {
                      const count = Array.from(targetedLookForIds).filter((id) =>
                        id.startsWith(`${skill}--`)
                      ).length;
                      return (
                        <button
                          key={skill}
                          onClick={() => setActiveSkill(skill)}
                          className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition ${
                            activeSkill === skill
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {skill}{' '}
                          <span
                            className={`ml-1 px-1.5 rounded-full text-[11px] ${
                              activeSkill === skill ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800">{activeSkill}</h2>
                      <p className="text-slate-600 text-sm mt-0.5">
                        {LEARNING_SKILLS_DATA[activeSkill].description}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleAllInSkill(activeSkill)}
                      className="text-xs font-semibold px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 self-start sm:self-center"
                    >
                      Toggle All in Skill
                    </button>
                  </div>

                  <div className="space-y-5">
                    {LEARNING_SKILLS_DATA[activeSkill].lookFors.map((section, catIndex) => (
                      <div key={section.category}>
                        <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                          <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block" />
                          {section.category}
                        </h4>
                        <ul className="space-y-2">
                          {section.items.map((item, itemIndex) => {
                            const id = `${activeSkill}--${catIndex}--${itemIndex}`;
                            const isTargeted = targetedLookForIds.has(id);
                            return (
                              <li
                                key={id}
                                onClick={() => toggleTarget(id)}
                                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                                  isTargeted
                                    ? 'bg-indigo-50 border-indigo-300'
                                    : 'bg-white border-slate-200 hover:border-slate-300'
                                }`}
                              >
                                <span className="text-sm text-slate-700 pr-4">{item}</span>
                                <span
                                  className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                                    isTargeted ? 'bg-indigo-900 text-white' : 'bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {isTargeted ? 'Targeted' : 'Off'}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: Workbench */}
              {activeTab === 'evaluate' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">
                    Evaluation:{' '}
                    <span className="text-indigo-600">
                      {activeStudent ? `${activeStudent.name} (${currentTerm})` : 'No Student Selected'}
                    </span>
                  </h2>
                  {!activeStudent ? (
                    <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-500">
                      Select a student from the left sidebar to begin scoring.
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {Object.keys(LEARNING_SKILLS_DATA).map((skill) => {
                        const ids = Array.from(targetedLookForIds).filter((id) =>
                          id.startsWith(`${skill}--`)
                        );
                        if (ids.length === 0) return null;
                        const termScores = activeStudent.scores?.[currentTerm] || {};
                        const vals = ids.map((id) => termScores[id]).filter((v) => typeof v === 'number');
                        const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
                        const grade = getLetterGrade(avg);
                        const isOpen = openFrameworks.has(skill);
                        const fw = SCORING_FRAMEWORKS[skill];

                        return (
                          <div key={skill} className="border-2 border-slate-300 rounded-xl overflow-hidden">
                            <div className="bg-slate-100 px-4 py-3 border-b border-slate-300 flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <h3 className="font-extrabold text-slate-900">{skill}</h3>
                                <button
                                  type="button"
                                  onClick={() => toggleFramework(skill)}
                                  className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                                    isOpen
                                      ? 'bg-indigo-900 text-amber-300 border-indigo-950'
                                      : 'bg-white text-indigo-800 border-indigo-300 hover:bg-indigo-50'
                                  }`}
                                >
                                  {isOpen ? 'Hide' : 'Show'} Scoring Framework
                                </button>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-slate-600">
                                  Avg: <strong>{avg !== null ? avg.toFixed(1) : '—'}</strong>
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${grade.classes}`}>
                                  {grade.letter}
                                </span>
                              </div>
                            </div>

                            {isOpen && fw && (
                              <div className="bg-indigo-50/70 border-b-2 border-indigo-200 p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                {['E', 'G', 'S', 'N'].map((lvl) => (
                                  <div key={lvl} className="bg-white border border-slate-300 rounded-lg p-3 space-y-1">
                                    <div className="font-extrabold text-slate-900">
                                      {lvl === 'E'
                                        ? '9–10 • Excellent (E)'
                                        : lvl === 'G'
                                        ? '7–8 • Good (G)'
                                        : lvl === 'S'
                                        ? '5–6 • Satisfactory (S)'
                                        : '1–4 • Needs Improvement (N)'}
                                    </div>
                                    <p>
                                      <strong>Criteria:</strong> {fw[lvl].criteria}
                                    </p>
                                    <p>
                                      <strong>Evidence:</strong> {fw[lvl].evidence}
                                    </p>
                                    <p className="italic text-slate-700">
                                      <strong>Justification:</strong> "{fw[lvl].defense}"
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="divide-y divide-slate-200 bg-white">
                              {ids.map((id) => {
                                const info = lookForMap[id];
                                if (!info) return null;
                                const val = typeof termScores[id] === 'number' ? termScores[id] : '';
                                return (
                                  <div
                                    key={id}
                                    className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                  >
                                    <p className="text-sm text-slate-800 flex-1">{info.description}</p>
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold text-slate-600">Score (1–10):</span>
                                      <input
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={val}
                                        placeholder="—"
                                        onChange={(e) => updateScore(activeStudent.id, id, e.target.value)}
                                        className="w-16 text-center px-2 py-1.5 border-2 border-slate-300 rounded-lg text-sm font-bold text-indigo-900"
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Summary */}
              {activeTab === 'summary' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">
                    Class Summary — <span className="text-indigo-700">{currentTerm}</span>
                  </h2>
                  <div className="overflow-x-auto border-2 border-slate-300 rounded-xl">
                    <table className="min-w-full divide-y divide-slate-300 text-sm">
                      <thead className="bg-slate-800 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs uppercase">Student</th>
                          {Object.keys(LEARNING_SKILLS_DATA).map((sk) => (
                            <th key={sk} className="px-3 py-3 text-center text-xs uppercase">
                              {LEARNING_SKILLS_DATA[sk].short}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200">
                        {students.map((s) => {
                          const termScores = s.scores?.[currentTerm] || {};
                          return (
                            <tr key={s.id} className="hover:bg-slate-50">
                              <td
                                onClick={() => {
                                  setActiveStudentId(s.id);
                                  setComments([]);
                                  setActiveTab('evaluate');
                                }}
                                className="px-4 py-3 font-bold text-indigo-800 cursor-pointer hover:underline"
                              >
                                {s.name}
                              </td>
                              {Object.keys(LEARNING_SKILLS_DATA).map((sk) => {
                                const ids = Array.from(targetedLookForIds).filter((id) =>
                                  id.startsWith(`${sk}--`)
                                );
                                const vals = ids
                                  .map((id) => termScores[id])
                                  .filter((v) => typeof v === 'number');
                                const avg =
                                  vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
                                const grade = getLetterGrade(avg);
                                return (
                                  <td key={sk} className="px-3 py-3 text-center">
                                    <span
                                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${grade.classes}`}
                                    >
                                      {grade.letter}
                                    </span>
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: AI Comment Studio */}
              {activeTab === 'comments' && (
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
                    AI Comment Studio —{' '}
                    <span className="text-indigo-700">
                      {activeStudent ? `${activeStudent.name} (${currentTerm})` : 'No Student Selected'}
                    </span>
                  </h2>
                  <div className="bg-slate-100 border-2 border-slate-300 rounded-xl p-5 mb-6 space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1.5">
                          Comment Length
                        </label>
                        <div className="inline-flex rounded-lg border-2 border-slate-400 bg-white overflow-hidden">
                          {['concise', 'standard', 'detailed'].map((len) => (
                            <button
                              key={len}
                              type="button"
                              onClick={() => setCommentLength(len)}
                              className={`px-3 py-2 text-xs font-bold capitalize ${
                                commentLength === len
                                  ? 'bg-indigo-900 text-white'
                                  : 'bg-white text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {len}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1.5">
                          Focus
                        </label>
                        <select
                          value={focusSkill}
                          onChange={(e) => setFocusSkill(e.target.value)}
                          className="w-full px-3 py-2 bg-white border-2 border-slate-400 rounded-lg text-sm font-semibold"
                        >
                          <option value="ALL">All Evaluated Learning Skills</option>
                          {Object.keys(LEARNING_SKILLS_DATA).map((sk) => (
                            <option key={sk} value={sk}>
                              {sk}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">
                        Your Writing Sample (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={teacherSample}
                        onChange={(e) => setTeacherSample(e.target.value)}
                        placeholder="Paste a short sample of a past comment to guide tone and vocabulary..."
                        className="w-full p-3 bg-white border-2 border-slate-400 rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-slate-700 mb-1">
                        Gemini API Key (Optional — leave blank for instant built-in drafts)
                      </label>
                      <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="AIza..."
                        className="w-full p-2.5 bg-white border-2 border-slate-400 rounded-lg text-sm"
                      />
                    </div>

                    <button
                      onClick={generateComments}
                      disabled={isGenerating}
                      className="px-6 py-2.5 bg-indigo-900 hover:bg-indigo-800 text-amber-300 font-extrabold text-sm rounded-xl shadow-md"
                    >
                      {isGenerating ? 'Generating...' : 'Generate 3 Comment Samples ✨'}
                    </button>
                  </div>

                  {comments.length > 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {comments.map((c, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col rounded-xl border-2 border-indigo-900 bg-indigo-50 overflow-hidden"
                        >
                          <div className="px-4 py-2.5 bg-white border-b border-slate-200 font-extrabold text-xs text-indigo-900">
                            {c.voice}
                          </div>
                          <div className="p-4 flex-1 text-sm text-slate-900 leading-relaxed">
                            {c.comment}
                          </div>
                          <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex justify-end">
                            <button
                              onClick={() => copyComment(c.comment, c.voice)}
                              className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-lg"
                            >
                              Copy Comment
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
