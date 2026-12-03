import { createClient } from '@supabase/supabase-js';

const URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RH_EMAIL = 'ana.financeirocdt@gmail.com';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    if (!URL || !ANON_KEY || !SERVICE_KEY) {
      throw new Error('Configuração segura do servidor incompleta.');
    }

    const authHeader = req.headers.authorization || '';
    const accessToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!accessToken) return res.status(401).json({ error: 'Acesso do RH não autenticado.' });

    const authClient = createClient(URL, ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(accessToken);
    if (authError || authData.user?.email?.toLowerCase() !== RH_EMAIL) {
      return res.status(403).json({ error: 'Somente o RH autorizado pode editar fichas.' });
    }

    const { id, candidato } = req.body || {};
    if (!id || !candidato || typeof candidato !== 'object' ||
        !String(candidato.nomeCompleto || '').trim() ||
        !String(candidato.cpf || '').trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(candidato.email || '').trim()) ||
        candidato.autorizacaoAceita !== true) {
      return res.status(400).json({ error: 'Confira nome, CPF, e-mail e autorização antes de salvar.' });
    }

    const admin = createClient(URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await admin
      .from('fichas')
      .update({ candidato })
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Ficha não encontrada.' });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Erro em /api/editar-ficha:', error);
    return res.status(500).json({ error: 'Não foi possível salvar as correções da ficha.' });
  }
}
