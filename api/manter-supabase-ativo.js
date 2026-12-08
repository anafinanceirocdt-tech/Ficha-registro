import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const secret = process.env.CRON_SECRET;
  const authorization = req.headers.authorization;

  if (!secret || authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Não autorizado.' });
  }

  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return res.status(500).json({ error: 'Configuração do Supabase incompleta.' });
  }

  try {
    const supabase = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase
      .from('fichas')
      .select('id', { count: 'exact', head: true })
      .limit(1);

    if (error) throw error;

    return res.status(200).json({ ok: true, message: 'Consulta de manutenção realizada.' });
  } catch (error) {
    console.error('Falha na consulta de manutenção do Supabase:', error.message);
    return res.status(500).json({ error: 'Não foi possível consultar o Supabase.' });
  }
}
