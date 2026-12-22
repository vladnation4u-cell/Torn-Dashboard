// Verify how OpenRouter or AI integration can be added or if there is an existing LLM section.
const fs = require('fs');
const code = fs.readFileSync('v:/Claude/Torn Companion/Index.html.txt', 'utf8');

console.log("Searching for gemini or openrouter references:");
const matches = code.match(/gemini|openrouter|openai|ai|llm/gi);
console.log(matches ? [...new Set(matches)] : "None found");
