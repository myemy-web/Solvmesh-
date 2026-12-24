export async function loadAgents(path = './agents.json') {
const res = await fetch(path);
if (!res.ok) throw new Error('Failed to load agents.json');
const data = await res.json();
return data.agents || [];
}

function scoreTension(decision) {
const text = decision.toLowerCase();
let score = 0.45;
if (/(launch|hire|quit|spend|invest|scale|move|buy)/.test(text)) {
score += 0.2;
}
if (/(all-in|overnight|loan|debt|no plan)/.test(text)) {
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
detail: If "${cleanDecision}" lands with clear demand, early traction and reputation compound.
},
risk_detector: {
headline: 'Single point of failure detected',
detail: Unverified assumptions around cash, scope, or execution bandwidth could break "${cleanDecision}".
},
strategist: {
headline: 'Containment loop + safe exit',
detail: Run a time-boxed test on "${cleanDecision}" with a hard stop-loss cap before committing.
}
};

return {
decision: cleanDecision,
tension,
agents: (agents || []).map((agent) => ({
...agent,
output: outputs[agent.id] || {
headline: 'Signal captured',
detail: Evaluated "${cleanDecision}" against ${agent.role}.
}
}))
};
}
