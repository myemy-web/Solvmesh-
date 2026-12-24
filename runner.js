export async function loadAgents(path = './agents.json') {
const res = await fetch(path);
if (!res.ok) throw new Error('Failed to load agents.json');
const data = await res.json();
return data.agents || [];
}

function scoreTension(decision) {
const text = decision.toLowerCase();
let score = 0.45;
if (/(launch|hire|quit|spend|invest|scale|move|buy|اطلاق|توظيف|استقالة|ميزانية|قرار)/.test(text)) {
score += 0.2;
}
if (/(all-in|overnight|loan|debt|no plan|بدون خطة|قرض|مخاطرة)/.test(text)) {
score += 0.25;
}
return Math.min(0.95, Number(score.toFixed(2)));
}

export async function runMesh(decision, agents) {
const cleanDecision = decision.trim();
const tension = scoreTension(cleanDecision);

const outputs = {
optimist: {
headline: 'Strong upside if timing aligns',
detail: If "${cleanDecision}" lands with clear demand, early traction and reputation compounding can accelerate fast.
},
risk_detector: {
headline: 'Single point of failure detected',
detail: Unverified assumptions around cash, scope, or execution bandwidth could break "${cleanDecision}" under pressure.
},
strategist: {
headline: 'Containment loop + safe exit',
detail: Run a time-boxed test on "${cleanDecision}" with a hard stop-loss cap before committing full resources.
}
};

return {
decision: cleanDecision,
tension,
faultLevel: tension >= 0.75 ? 'high' : tension >= 0.55 ? 'medium' : 'low',
agents: agents.map((agent) => ({
...agent,
...(outputs[agent.id] || {
headline: 'Signal captured',
detail: Evaluated "${cleanDecision}" under ${agent.role}.
})
}))
};
}
