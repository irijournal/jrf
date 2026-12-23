/* Question banks are written as rows: number, type, topic, difficulty, page, question, options, right option, explanation, more.
   For the types whose options are shuffled the right option may stand first; the order in the file is not the order on the screen. */
export const bank = (cid, l, rows) => rows.map(([n, y, tp, d, pg, q, o, a, ex, x]) => ({ id: `${cid}:${l}:${String(n).padStart(3, '0')}`, y, tp, d, pg, ...(q ? { q } : {}), ...(o ? { o } : {}), a, ex, ...x }));
