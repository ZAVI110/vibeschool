import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // 1. Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // --- HARDCODED API KEY (Update this if needed) ---
    const GROQ_API_KEY = "";
    
    if (!GROQ_API_KEY) {
      throw new Error("Server Misconfiguration: API Key missing.");
    }

    // 2. Parse Body
    let body = {};
    try {
      const text = await req.text();
      if (text) body = JSON.parse(text);
    } catch (e) {
      console.warn("Empty body received");
    }

    const { content, systemPrompt } = body;
    const userMessage = content || "Explain Quantum Physics";

    console.log(`Calling Groq with model: llama-3.3-70b-versatile`);

    // 3. Call Groq API (UPDATED MODEL)
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // <--- NEWEST MODEL
        messages: [
          { role: "system", content: systemPrompt || "You are a helpful AI tutor." },
          { role: "user", content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    // 4. Handle Response
    const data = await response.json();
    
    if (!response.ok) {
      console.error("Groq Error:", data);
      throw new Error(`Groq Error: ${data.error?.message || "Unknown"}`);
    }

    const reply = data.choices?.[0]?.message?.content;
    
    return new Response(JSON.stringify({ content: reply }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error("Function Error:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});