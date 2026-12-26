export const SAMPLE_TRANSCRIPT = `Gagan: Let's finalize the v2 portfolio release by Friday. We decided to keep the obsidian 3D hero intact.
Ananya: I will polish the mobile safe-area layout and test on iOS by Thursday.
Rohan: I need to deploy the Derma Safe API updates and verify SSL before Wednesday.
Gagan: Great, we agreed to publish all 25 project repositories independently on GitHub.`;
export function analyzeTranscript(raw) {
  if (!raw?.trim()) throw new Error('Transcript is required');
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const turns = lines.map((l) => {
    const m = l.match(/^([A-Za-z][A-Za-z\s]{0,20}):\s*(.+)$/);
    return m ? { speaker: m[1].trim(), text: m[2].trim() } : { speaker: 'Speaker', text: l };
  });
  const talk = {};
  let totalWords = 0;
  const actions = [], decisions = [];
  for (const t of turns) {
    const wc = t.text.split(/\s+/).filter(Boolean).length;
    totalWords += wc;
    talk[t.speaker] = (talk[t.speaker] || 0) + wc;
    if (/\b(will|need to|should|todo|action|follow up|deploy|polish|fix|prepare)\b/i.test(t.text)) {
      const due = t.text.match(/\b(by\s+[A-Za-z]+|before\s+[A-Za-z]+|today|tomorrow|next week)\b/i)?.[0] || 'TBD';
      actions.push({ owner: t.speaker, task: t.text, due });
    }
    if (/\b(decided|agreed|approved|finalize|confirmed)\b/i.test(t.text)) decisions.push(t.text);
  }
  const participation = Object.entries(talk).map(([speaker, words]) => ({ speaker, words, pct: Math.round((words / Math.max(1, totalWords)) * 100) })).sort((a, b) => b.words - a.words);
  return { turnCount: turns.length, totalWords, participation, actions, decisions };
}