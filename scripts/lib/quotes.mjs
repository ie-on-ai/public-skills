// Checks the quoted passages of a reply against the cautions file they claim to come from.
const MIN_QUOTE = 20;
const QUOTE = /"([^"\n]+)"|\u201C([^\u201D\n]+)\u201D/g;
const VIDEO_ID = /`([A-Za-z0-9_-]{11})`/;
const STAMP = /\[(\d{1,2}:\d{2})\]/;

const head = (text) => [...text].slice(0, 60).join('');

// Each quote of more than 20 characters on a line that names a video id or a [mm:ss] stamp
// must appear verbatim in `cautions`, on a line that holds the same id and stamp when the
// reply gives them. Other quotes are not checked.
export function checkReplyQuotes(reply, cautions) {
  const cautionLines = cautions.split('\n');
  const problems = [];
  let checked = 0;
  for (const line of reply.split('\n')) {
    const id = line.match(VIDEO_ID)?.[1] ?? null;
    const stamp = line.match(STAMP)?.[1] ?? null;
    if (id === null && stamp === null) continue;
    for (const m of line.matchAll(QUOTE)) {
      const text = m[1] ?? m[2];
      if ([...text].length <= MIN_QUOTE) continue;
      checked += 1;
      const holding = cautionLines.filter((c) => c.includes(text));
      if (holding.length === 0) {
        problems.push(`not in the cautions file: "${head(text)}"`);
      } else if (
        !holding.some(
          (c) => (id === null || c.includes(id)) && (stamp === null || c.includes(`[${stamp}]`)),
        )
      ) {
        problems.push(`wrong video or time: "${head(text)}"`);
      }
    }
  }
  return { checked, problems };
}

export function replyQuoteProblems(reply, cautions) {
  return checkReplyQuotes(reply, cautions).problems;
}
