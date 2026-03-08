// script.js - Final Optimized Version
async function checkNews() {

  // DOM elements
  const newsEl = document.getElementById("newsText");
  const btnText = document.getElementById("btnText");
  const loader = document.getElementById("loader");
  const resultBox = document.getElementById("resultBox");
  const prediction = document.getElementById("prediction");
  const reason = document.getElementById("reason");

  // Basic validation
  if (!newsEl) return alert("Missing #newsText element.");
  if (!btnText || !loader || !resultBox || !prediction || !reason)
    return alert("UI elements are missing.");

  const text = newsEl.value.trim();
  if (!text) return alert("Please enter news text!");

  // Start loading animation
  btnText.style.display = "none";
  loader.style.display = "block";
  resultBox.classList.add("hidden");
  prediction.innerText = "";
  reason.innerText = "";

  const API_KEY = "";  // <-- put your REAL key here
  const MODEL = "models/gemini-2.0-flash";

  // ------------------------------------------------------
  // 🔥 ENTERPRISE-GRADE PROMPT (EXTREMELY PROFESSIONAL)
  // ------------------------------------------------------
  const promptText = `
You are an advanced, enterprise-grade Fake News Classification AI designed for high-accuracy credibility analysis.

Your objective:
Evaluate the provided text as a potential news statement and determine whether it is REAL or FAKE based on factual consistency, logical coherence, verifiable evidence, and established public information.

Critical Instructions (follow EXACTLY):
1. Output MUST be valid raw JSON only.
2. NO markdown, NO code blocks, NO backticks.
3. NO extra commentary before or after the JSON.
4. DO NOT fabricate facts; if unclear, assign LOWER confidence.
5. Reason must be short, factual, and professional.
6. All fields MUST appear exactly as defined below.

Output Format (STRICT JSON):
{
  "prediction": "REAL or FAKE",
  "confidence": "<number 0-100>",
  "risk_level": "LOW or MEDIUM or HIGH",
  "reason": "<brief justification>"
}

Analyze this news text and respond ONLY with the JSON:
"${text}"
  `;

  const payload = {
    contents: [{ parts: [{ text: promptText }] }]
  };

  const sleep = ms => new Promise(res => setTimeout(res, ms));

  let data = null;
  let lastError = null;
  const maxAttempts = 3;

  // Retry logic
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/${MODEL}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          cache: "no-store"
        }
      );

      const resText = await res.text();

      let parsed;
      try {
        parsed = JSON.parse(resText);
      } catch {
        parsed = { rawText: resText };
      }

      if (!res.ok) {
        lastError = parsed?.error?.message || parsed.rawText || `HTTP ${res.status}`;

        if (/busy|overload|unavailable|503|429/i.test(lastError) && attempt < maxAttempts) {
          await sleep(1200 * attempt);
          continue;
        }
        throw new Error(lastError);
      }

      data = parsed;
      break;

    } catch (err) {
      lastError = err.message;
      if (attempt < maxAttempts) {
        await sleep(1000 * attempt);
      }
    }
  }

  // Reset button UI
  btnText.style.display = "block";
  loader.style.display = "none";

  if (!data) {
    prediction.innerText = "Error";
    reason.innerText = lastError || "Unknown error";
    resultBox.classList.remove("hidden");
    return;
  }

  // Extract raw text from Gemini
  let rawText =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    data.rawText ||
    JSON.stringify(data);

  rawText = rawText.trim();

  // CLEAN unwanted markdown & backticks
  rawText = rawText.replace(/```json/gi, "")
                   .replace(/```/g, "")
                   .replace(/`/g, "")
                   .replace(/^\s*json/i, "")
                   .trim();

  // Extract JSON region
  const first = rawText.indexOf("{");
  const last = rawText.lastIndexOf("}");
  let jsonString = rawText;
  if (first !== -1 && last !== -1) {
    jsonString = rawText.substring(first, last + 1);
  }

  // Parse JSON safely
  let jsonOutput;
  try {
    jsonOutput = JSON.parse(jsonString);
  } catch {
    prediction.innerText = "Parsing Error";
    reason.innerText = `Invalid JSON received.\n\nRaw Output:\n${rawText}`;
    resultBox.classList.remove("hidden");
    return;
  }

  // Read values
  const pred = jsonOutput.prediction || "UNKNOWN";
  const conf = jsonOutput.confidence || "N/A";
  const risk = jsonOutput.risk_level || "N/A";
  const expl = jsonOutput.reason || "No explanation provided.";

  // Display clean result
  prediction.innerText = `Prediction: ${pred}`;
  reason.innerText =
    `Confidence: ${conf}%\n` +
    `Risk Level: ${risk}\n\n` +
    `Reason: ${expl}`;

  resultBox.classList.remove("hidden");
}
