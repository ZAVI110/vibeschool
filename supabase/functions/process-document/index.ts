// supabase/functions/process-document/index.ts

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'npm:@supabase/supabase-js@2'
import pdf from "https://esm.sh/pdf-parse@1.1.1"; 

// 1. Define CORS headers explicitly
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // 2. Handle CORS Preflight immediately (Before any crashing can happen)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { file_path, material_id } = await req.json()

    // 3. Initialize Supabase
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 4. Download PDF
    const { data: fileData, error: downloadError } = await supabase.storage
      .from('educational-materials')
      .download(file_path)

    if (downloadError) throw new Error(`Download failed: ${downloadError.message}`)

    // 5. Extract Text
    const arrayBuffer = await fileData.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)
    const pdfData = await pdf(buffer)
    const fullText = pdfData.text

    // 6. Chunking & SAFETY LIMIT
    // Free Tier has 128MB RAM. Processing a whole book causes a crash (Error 546).
    // We strictly limit this to the first 10 chunks (~2000 words).
    const allChunks = fullText.match(/[\s\S]{1,500}/g) || []
    const safeChunks = allChunks.slice(0, 10); 

    // 7. Generate Embeddings
    // @ts-ignore
    const session = new Supabase.ai.Session('gte-small')

    for (const chunk of safeChunks) {
      const embedding = await session.run(chunk, { mean_pool: true, normalize: true })
      
      await supabase.from('document_sections').insert({
        material_id: material_id,
        content: chunk,
        embedding: embedding
      })
    }

    return new Response(
      JSON.stringify({ success: true, message: `Processed ${safeChunks.length} chunks successfully` }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})