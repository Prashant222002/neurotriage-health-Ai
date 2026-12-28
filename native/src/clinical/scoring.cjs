// Native migration of simple source sum/band scoring. Only exact validated-format inputs accepted.
// Other instruments with custom calculation or unverified clinical logic remain disabled.
function score(def, answers, impairment) {
  if (!def || !['phq9','gad7'].includes(def.id)) throw Error('Screen unavailable in preview');
  if (!Array.isArray(answers) || answers.length !== def.items.length ||
      answers.some(x=>!Number.isInteger(x)||x<0||x>=def.opts.length)) throw Error('All questions require valid answers');
  if (!Number.isInteger(impairment)||impairment<0||impairment>3) throw Error('Functional impact answer required');
  const total=answers.reduce((a,b)=>a+b,0);
  const band=def.bands.find(b=>total>=b[0]&&total<=b[1]);
  if (!band) throw Error('Source score out of range');
  return {total,band,impairment,selfHarmFlag:def.id==='phq9'&&answers[8]>0};
}
module.exports={score};
