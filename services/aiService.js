import dotenv from "dotenv";
dotenv.config();

export const generateSummary = async (text) => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Summarize the following note in 3 short bullet points:\n\n${text}`
              }
            ]
          }
        ]
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini Error:", data);
    throw new Error(data.error?.message || "Gemini API error");
  }

  return data.candidates[0].content.parts[0].text;
};