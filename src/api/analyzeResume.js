export async function analyzeResume({ role, resumeText }) {
 const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
  const finalRole = role || "employee";
 

  const prompt = `
You are an expert ATS resume evaluator.

Analyze the following resume for the role of "${finalRole}".

Output Format:

Score: <number out of 100>

Strengths:
- point

Weaknesses:
- point

Missing Skills:
- point

Suggestions:
- point

Resume:
${resumeText}
`;

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`API failed: ${response.status}`);
  }

  const data = await response.json();

  return data?.choices?.[0]?.message?.content || "No response";
}