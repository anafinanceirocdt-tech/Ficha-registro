import React from 'react';

// ============================================================================
// GUIA DE ENCAMINHAMENTO — EXAME ADMISSIONAL (WORK MASTER)
// Liberada somente para as empresas de Lages, depois que o candidato envia a
// ficha registro. Reproduz o modelo "AUTORIZAÇÃO WORK MASTER" usado pelo RH.
// ============================================================================

// Empresas que encaminham o exame admissional para a Work Master, com os
// dados que aparecem no bloco "Dados da Empresa" da guia.
export const GUIA_ADMISSIONAL_EMPRESAS = {
  'amorsaude-lages': {
    razaoSocial: 'CLINICA AMORSAUDE LAGES LTDA',
    telefone: '49-99806-2835',
    email: 'financeiro.amorsaudelages@gmail.com',
    setorPadrao: '',
  },
  'cdt-lages': {
    razaoSocial: 'ADMINISTRADORA CARTAO DE TODOS',
    telefone: '49-99806-2835',
    email: '',
    setorPadrao: 'Comercial',
  },
};

// Atendimento da Work Master: por ordem de chegada, com distribuição de senhas.
export const WORKMASTER_ATENDIMENTO = {
  manha: '7h30 às 11h',
  tarde: '13h às 17h',
};

export const RESPONSAVEL_ENCAMINHAMENTO = 'Ana Carolina Sardá';

export const temGuiaAdmissional = (empresaId) => Boolean(GUIA_ADMISSIONAL_EMPRESAS[empresaId]);

// Exames complementares, na mesma ordem (por colunas) do modelo em Word.
export const EXAMES_COMPLEMENTARES = [
  [
    'Audiometria',
    'Ac. Visual',
    'Espirometria',
    'EEG',
    'ECG',
    'Rx Tórax PA',
    'Rx Coluna Lombo-Sacra',
    'Av. de Capacidade',
    'Av. Psicossocial',
  ],
  [
    'Hemograma Completo',
    'Glicemia Jejum',
    'EQU',
    'EPF',
    'Coprocultura',
    'VDRL',
    'Ác. Hipúrico',
    'Ác. Metil-Hipúrico',
    'Carboxihemoglobina',
  ],
  ['Outros', 'Apto para operar equipamentos móveis', 'Av. Oftalmológica', 'Triagem Toxicológica'],
];

const TIPOS_ASO = [
  'Admissional',
  'Periódico',
  'Retorno ao Trabalho',
  'Mudança de Função',
  'Demissional',
  'Consulta',
  'Apenas Exames',
  'Outros',
];

export const admissionalPadrao = (empresaId) => ({
  setor: GUIA_ADMISSIONAL_EMPRESAS[empresaId]?.setorPadrao || '',
  exames: [],
  outrosExames: '',
});

const Marca = ({ marcado }) => (
  <span className="inline-block w-[22px] font-mono font-bold">({marcado ? 'x' : ' '})</span>
);

const hojeBR = () => new Date().toLocaleDateString('pt-BR');

export default function GuiaWorkMaster({ empresaId, empresaCnpj, rh, candidato, onToggleExame }) {
  const dadosEmpresa = GUIA_ADMISSIONAL_EMPRESAS[empresaId];
  if (!dadosEmpresa) return null;

  const admissional = { ...admissionalPadrao(empresaId), ...(rh?.admissional || {}) };
  const exames = Array.isArray(admissional.exames) ? admissional.exames : [];
  const editavel = typeof onToggleExame === 'function';

  const linha = (rotulo, valor, extra) => (
    <div className="flex border-b border-black last:border-b-0 text-[12px]">
      <div className={`px-2 py-1.5 ${extra ? 'w-1/2 border-r border-black' : 'w-full'}`}>
        <strong>{rotulo}</strong> <span className="uppercase">{valor}</span>
      </div>
      {extra && (
        <div className="w-1/2 px-2 py-1.5">
          <strong>{extra[0]}</strong> <span className="uppercase">{extra[1]}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="ficha-a4-sheet guia-workmaster bg-white text-black mx-auto max-w-[210mm] p-6 sm:p-8 shadow-lg border border-slate-300">
      <img
        src="/workmaster-cabecalho.jpg"
        alt="Work Master Saúde e Segurança"
        className="w-full h-auto mb-4 select-none"
      />

      <div className="text-center mb-4">
        <h2 className="text-lg font-extrabold">Guia de Encaminhamento</h2>
        <p className="text-sm font-bold">Requisição de Exames | Solicitação Laudos</p>
      </div>

      <h3 className="text-[12px] font-extrabold mb-1">DADOS DA EMPRESA</h3>
      <div className="border border-black mb-4">
        {linha('Razão Social:', dadosEmpresa.razaoSocial)}
        {linha('CNPJ:', empresaCnpj)}
        {linha('Telefone:', dadosEmpresa.telefone)}
        <div className="px-2 py-1.5 text-[12px]">
          <strong>E-mail:</strong> {dadosEmpresa.email}
        </div>
      </div>

      <h3 className="text-[12px] font-extrabold mb-1">DADOS COLABORADOR</h3>
      <div className="border border-black mb-5">
        {linha('Colaborador:', candidato?.nomeCompleto)}
        {linha('Função:', rh?.cargo)}
        {linha('Setor:', admissional.setor)}
        {linha('RG:', candidato?.rg, ['CPF:', candidato?.cpf])}
      </div>

      <h3 className="text-[12px] font-extrabold underline mb-1.5">ATESTADO DE SAÚDE OCUPACIONAL</h3>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] mb-5">
        {TIPOS_ASO.map((tipo) => (
          <span key={tipo} className={tipo === 'Admissional' ? 'font-bold' : ''}>
            <Marca marcado={tipo === 'Admissional'} />
            {tipo}
          </span>
        ))}
      </div>

      <h3 className="text-[12px] font-extrabold underline mb-1.5">EXAMES COMPLEMENTARES</h3>
      {editavel && (
        <p className="no-print text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 mb-2">
          Clique nos exames para marcar ou desmarcar antes de imprimir. As marcações são salvas no convite.
        </p>
      )}
      <div className="grid grid-cols-3 border border-black text-[12px]">
        {EXAMES_COMPLEMENTARES.map((coluna, ci) => (
          <div key={ci} className={ci < 2 ? 'border-r border-black' : ''}>
            {coluna.map((exame) => {
              const marcado = exames.includes(exame);
              return (
                <button
                  key={exame}
                  type="button"
                  disabled={!editavel}
                  onClick={() => editavel && onToggleExame(exame)}
                  className={`block w-full text-left px-2 py-1 border-b border-black/30 last:border-b-0 ${
                    editavel ? 'hover:bg-emerald-50 cursor-pointer' : 'cursor-default'
                  } ${marcado ? 'font-bold' : ''}`}
                >
                  <Marca marcado={marcado} />
                  {exame}
                  {exame === 'Outros' && admissional.outrosExames ? `: ${admissional.outrosExames}` : ''}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p className="mt-8 text-[12px] font-bold">
        Responsável pelo Encaminhamento: {RESPONSAVEL_ENCAMINHAMENTO}
        <span className="ml-8">Data: {hojeBR()}</span>
      </p>
    </div>
  );
}
