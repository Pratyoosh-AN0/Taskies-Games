/** What the game says when you fall, by how far. */
const SMALL = ['A minor regression.', 'Rolling back one commit.', 'It worked on my machine.', 'Have you tried climbing?', 'Marked as known issue.'];
const MEDIUM = ['git reset --hard', 'That was in the critical path.', 'Scope has been reduced.', 'Per my last fall...', 'Let us circle back to the bottom.', 'Moved to next sprint.'];
const LARGE = ['Production is down.', 'You are now the junior developer.', 'All that work was on a branch. The branch is gone.', 'Gravity has approved your request.', 'Fresh start. Very fresh.', 'The desk missed you.'];

let last = '';
export function fallLine(drop: number): string {
  const pool = drop > 16 ? LARGE : drop > 8 ? MEDIUM : SMALL;
  let s = last;
  while (s === last) s = pool[Math.floor(Math.random() * pool.length)];
  last = s;
  return s;
}
