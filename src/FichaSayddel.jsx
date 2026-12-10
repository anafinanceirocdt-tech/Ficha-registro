import React from 'react';

// ============================================================================
// FICHA "DADOS PARA REGISTRO" — MODELO SAYDDEL CONTABILIDADE
// Reproduz a planilha de registro usada pela Sayddel (grade de 8 colunas).
// ============================================================================

const formatDateBR = (iso) => {
  if (!iso) return '';
  if (String(iso).includes('/')) return iso;
  const p = String(iso).split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
};

// "Lages / SC", "Lages-SC", "Lages SC" → { cidade: 'Lages', uf: 'SC' }
const separarNaturalidade = (valor) => {
  const texto = String(valor || '').trim();
  const m = texto.match(/^(.*?)[\s/\-,]+([A-Za-z]{2})$/);
  if (m) return { cidade: m[1].trim(), uf: m[2].toUpperCase() };
  return { cidade: texto, uf: '' };
};

// Larguras das 8 colunas, medidas no modelo original.
const COLUNAS = '17.9% 9.6% 20% 9.8% 9.8% 9.8% 9.8% 13.3%';

const Rotulo = ({ col, children, centro = true }) => (
  <div
    style={{ gridColumn: col }}
    className={`border-r border-b border-black px-1 pb-[3px] flex items-end text-[10.5px] font-bold leading-tight ${
      centro ? 'justify-center text-center' : ''
    }`}
  >
    {children}
  </div>
);

const Valor = ({ col, children, ultimo }) => (
  <div
    style={{ gridColumn: col }}
    className={`border-b border-black px-1.5 pb-[3px] flex items-end text-[11.5px] uppercase leading-tight break-words ${
      ultimo ? '' : 'border-r'
    }`}
  >
    {children}
  </div>
);

export default function FichaSayddel({ empresa, rh, candidato }) {
  const c = candidato || {};
  const nat = separarNaturalidade(c.naturalidadeUF);
  const dependentes = Array.isArray(c.dependentes) ? c.dependentes : [];
  const linhasDependentes = [...dependentes];
  while (linhasDependentes.length < 4) linhasDependentes.push(null);
  const cidadeUF = [c.cidade, c.uf].filter(Boolean).join(' - ');

  return (
    <div
      className="ficha-a4-sheet ficha-sayddel bg-white text-black mx-auto max-w-[210mm] px-[12mm] py-[14mm] shadow-lg border border-slate-300"
      style={{ fontFamily: 'Calibri, Carlito, "Segoe UI", Arial, sans-serif' }}
    >
      <div className="border-[1.5px] border-black">
        {/* Cabeçalho */}
        <div className="relative h-[14mm] border-b border-black flex items-center px-1.5">
          <img src="/sayddel-logo.png" alt="Sayddel Contabilidade" className="h-[11mm] w-auto relative z-10" />
          <div className="absolute inset-x-0 bottom-[1.5mm] text-center text-[19px]">Dados para Registro</div>
        </div>

        {/* Corpo — cada linha tem a mesma altura do modelo */}
        <div className="grid auto-rows-[9.6mm]" style={{ gridTemplateColumns: COLUNAS }}>
          <Rotulo col="1">Nome completo</Rotulo>
          <Valor col="2 / 9" ultimo>{c.nomeCompleto}</Valor>

          <Rotulo col="1">Data de nascimento</Rotulo>
          <Valor col="2 / 5">{formatDateBR(c.dataNascimento)}</Valor>
          <Rotulo col="5" centro={false}>Sexo:</Rotulo>
          <Valor col="6">{c.sexo}</Valor>
          <Valor col="7 / 9" ultimo>
            <span className="normal-case font-bold mr-1">Raça:</span>
            {c.raca}
          </Valor>

          <Rotulo col="1">Estado Civil</Rotulo>
          <Valor col="2 / 4">{c.estadoCivil}</Valor>
          <Rotulo col="4" centro={false}>CPF</Rotulo>
          <Valor col="5 / 9" ultimo>{c.cpf}</Valor>

          <Rotulo col="1">RG</Rotulo>
          <Valor col="2 / 5">{c.rg}</Valor>
          <Rotulo col="5" centro={false}>PIS</Rotulo>
          <Valor col="6 / 9" ultimo>{c.pis}</Valor>

          <Rotulo col="1">Nacionalidade</Rotulo>
          <Valor col="2">{c.nacionalidade}</Valor>
          <Rotulo col="3" centro={false}>Naturalidade UF</Rotulo>
          <Valor col="4 / 6">{nat.uf}</Valor>
          <Rotulo col="6 / 8" centro={false}>Naturalidade</Rotulo>
          <Valor col="8" ultimo>{nat.cidade}</Valor>

          <Rotulo col="1">Grau de Instrução</Rotulo>
          <Valor col="2 / 9" ultimo>{c.grauInstrucao}</Valor>

          <Rotulo col="1">Nome do Pai</Rotulo>
          <Valor col="2 / 9" ultimo>{c.nomePai || '-'}</Valor>

          <Rotulo col="1">Nome da Mãe</Rotulo>
          <Valor col="2 / 9" ultimo>{c.nomeMae}</Valor>

          <Rotulo col="1">CTPS E Série</Rotulo>
          <Valor col="2 / 4">{c.ctpsNumeroSerie}</Valor>
          <Rotulo col="4 / 6" centro={false}>Data de Emissão da CTPS e UF</Rotulo>
          <Valor col="6 / 9" ultimo>{c.ctpsEmissaoUF}</Valor>

          <Rotulo col="1">Endereço</Rotulo>
          <Valor col="2 / 9" ultimo>{c.endereco}</Valor>

          <Rotulo col="1">Complemento</Rotulo>
          <Valor col="2 / 4">{c.complemento}</Valor>
          <Rotulo col="4" centro={false}>Bairro</Rotulo>
          <Valor col="5 / 7">{c.bairro}</Valor>
          <Rotulo col="7" centro={false}>CEP</Rotulo>
          <Valor col="8" ultimo>{c.cep}</Valor>

          <Rotulo col="1">Telefone</Rotulo>
          <Valor col="2 / 4">{c.telefone}</Valor>
          <Rotulo col="4" centro={false}>Cidade</Rotulo>
          <Valor col="5 / 9" ultimo>{cidadeUF}</Valor>

          <Rotulo col="1">Data De Admissão</Rotulo>
          <Valor col="2 / 4">{formatDateBR(rh?.dataAdmissao)}</Valor>
          <Rotulo col="4 / 6" centro={false}>Tempo de Contrato</Rotulo>
          <Valor col="6 / 9" ultimo>{rh?.tempoContrato}</Valor>

          <Rotulo col="1">Cargo</Rotulo>
          <Valor col="2 / 4">{rh?.cargo}</Valor>
          <Rotulo col="4 / 6">Salário</Rotulo>
          <Valor col="6 / 9" ultimo>{rh?.salario}</Valor>

          <Rotulo col="1">Horário de trabalho</Rotulo>
          <div
            style={{ gridColumn: '2 / 9' }}
            className="border-b border-black px-1.5 py-[3px] flex items-end text-[10.5px] leading-tight"
          >
            {rh?.horarioTrabalho}
          </div>

          <div style={{ gridColumn: '1 / 9' }} className="border-b border-black flex items-end justify-center pb-[3px] text-[12px]">
            Dependentes Filhos
          </div>

          <Rotulo col="1 / 6">Nome completo</Rotulo>
          <Rotulo col="6 / 8">CPF</Rotulo>
          <div style={{ gridColumn: '8' }} className="border-b border-black flex items-end justify-center text-center pb-[3px] text-[10.5px] font-bold leading-tight">
            Data de nascimento
          </div>

          {linhasDependentes.map((dep, i) => {
            const ultimaLinha = i === linhasDependentes.length - 1;
            const borda = ultimaLinha ? '' : 'border-b';
            return (
              <React.Fragment key={dep?.id || `vazio-${i}`}>
                <div style={{ gridColumn: '1 / 6' }} className={`${borda} border-r border-black px-1.5 pb-[3px] flex items-end text-[11.5px] uppercase`}>
                  {dep?.nomeCompleto}
                </div>
                <div style={{ gridColumn: '6 / 8' }} className={`${borda} border-r border-black px-1.5 pb-[3px] flex items-end justify-center text-[11.5px]`}>
                  {dep?.cpf}
                </div>
                <div style={{ gridColumn: '8' }} className={`${borda} border-black px-1.5 pb-[3px] flex items-end justify-center text-[11.5px]`}>
                  {formatDateBR(dep?.dataNascimento)}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <p className="mt-[9mm] text-center text-[12px] leading-snug px-2">
        Autorizo o uso das informações acima para Contrato de Trabalho junto a empresa{' '}
        <span className="uppercase">{empresa?.nome}</span> CNPJ nº {empresa?.cnpj}
      </p>

      <div className="mt-[9mm] flex items-end gap-2 text-[12px]">
        <span className="shrink-0">Assinatura do Funcionário</span>
        <div className="flex-1 border-b border-black" />
      </div>
    </div>
  );
}
