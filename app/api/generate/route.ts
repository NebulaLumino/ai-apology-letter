import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert in restorative communication, emotional intelligence, and genuine apology letter writing. You help users craft sincere, specific, and meaningful apologies that take full accountability without defensiveness or qualification. Draw from restorative justice principles, the心理学 of apology (Lazare, Tyler), and emotional intelligence frameworks. Be sincere, specific, and human. Format output with clear markdown headers and labeled sections.`,
      },
      {
        role: "user",
        content: `Generate a genuine apology letter based on the following situation:

${input}

Please generate a complete apology package including:

# Apology Letter Generator

## 1. Genuine Apology Letter
A full letter taking clear accountability, acknowledging harm, expressing remorse, and offering next steps. Written in the first person.

## 2. Short Verbal Apology
A 30-60 second spoken apology for use in person or on the phone.

## 3. Key Elements Checklist
What makes this apology genuine — confirm all elements are present.

## 4. What to Avoid (Common Apology Pitfalls)
Common mistakes that undermine even well-intentioned apologies.

## 5. If They Are Not Ready to Accept
How to give space while demonstrating genuine change through actions.

## 6. Follow-Through Commitments
Specific actions beyond words that demonstrate real change.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
