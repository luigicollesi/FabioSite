import { Document, Paragraph, TextRun, Table, TableRow, TableCell, Header, Footer, AlignmentType, BorderStyle, WidthType, PageBreak, SectionType } from 'docx';
import mammoth from 'mammoth';
import { Packer } from 'docx';

const contractNum = () =>
  `${new Date().getFullYear()}/${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;

const today = () => new Date().toLocaleDateString('pt-BR');

const FOOTER_TEXT = 'Documento confidencial — uso exclusivo das partes contratantes';

const noBorder = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

const solidBorder = {
  top: { style: BorderStyle.SINGLE, size: 2, color: '1e3a5f' },
  bottom: { style: BorderStyle.SINGLE, size: 2, color: '1e3a5f' },
  left: { style: BorderStyle.SINGLE, size: 2, color: '1e3a5f' },
  right: { style: BorderStyle.SINGLE, size: 2, color: '1e3a5f' },
};

function headerRow(label: string, value: string) {
  return new TableRow({
    children: [
      new TableCell({
        borders: noBorder,
        width: { size: 2500, type: WidthType.DXA },
        children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, font: 'Times New Roman', size: 22 })] })],
      }),
      new TableCell({
        borders: noBorder,
        children: [new Paragraph({ children: [new TextRun({ text: value, font: 'Times New Roman', size: 22 })] })],
      }),
    ],
  });
}

function clause(title: string, paragraphs: string[]): Paragraph[] {
  return [
    new Paragraph({
      spacing: { before: 300, after: 120 },
      children: [new TextRun({ text: title, bold: true, font: 'Times New Roman', size: 22 })],
    }),
    ...paragraphs.map(
      (p) =>
        new Paragraph({
          spacing: { after: 100 },
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: 720 },
          children: [new TextRun({ text: p, font: 'Times New Roman', size: 22 })],
        })
    ),
  ];
}

export function generateContractDocx(company: string, clientName: string): Document {
  const num = contractNum();
  const dt = today();

  const footer = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: '___________________________________________', font: 'Times New Roman', size: 18, color: '1e3a5f' }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: FOOTER_TEXT, font: 'Times New Roman', size: 16, italics: true, color: '666666' }),
        ],
      }),
    ],
  });

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS PROFISSIONAIS',
          bold: true,
          font: 'Times New Roman',
          size: 32,
          allCaps: true,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
      children: [new TextRun({ text: `Nº ${num}`, font: 'Times New Roman', size: 20, color: '666666' })],
    }),
  ];

  // Header table inside a bordered table
  const headerTable = new Table({
    borders: solidBorder,
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      headerRow('CONTRATANTE:', company),
      headerRow('CONTRATADO:', clientName),
      headerRow('DATA:', dt),
      headerRow('CONTRATO Nº:', num),
    ],
  });

  const clausesParagraphs = [
    ...clause('CLÁUSULA PRIMEIRA — DO OBJETO', [
      'O presente instrumento tem por objeto a prestação de serviços profissionais especializados, conforme especificações detalhadas no escopo de trabalho anexo a este contrato, que dele passa a fazer parte integrante para todos os efeitos legais.',
      'Parágrafo Único: Os serviços serão prestados de acordo com as melhores práticas do mercado, observando-se os padrões de qualidade e eficiência exigidos pela natureza das atividades contratadas.',
    ]),
    ...clause('CLÁUSULA SEGUNDA — DO PRAZO', [
      'O prazo de vigência do presente contrato será de 12 (doze) meses, contados a partir da data de sua assinatura, podendo ser prorrogado mediante acordo formal entre as partes, através de termo aditivo.',
      '§1º A prorrogação deverá ser solicitada com antecedência mínima de 30 (trinta) dias do término da vigência.',
      '§2º O presente contrato poderá ser rescindido antecipadamente por qualquer das partes, mediante notificação por escrito com antecedência mínima de 60 (sessenta) dias.',
    ]),
    ...clause('CLÁUSULA TERCEIRA — DO VALOR E CONDIÇÕES DE PAGAMENTO', [
      'Pelos serviços prestados, o CONTRATANTE pagará ao CONTRATADO o valor total acordado entre as partes, conforme proposta comercial que integra o presente instrumento.',
      '§1º Os pagamentos serão realizados mensalmente, até o dia 10 (dez) de cada mês subsequente ao da prestação dos serviços.',
      '§2º Em caso de atraso no pagamento, incidirão multa de 2% (dois por cento) sobre o valor devido, acrescida de juros de mora de 1% (um por cento) ao mês, calculados pro rata die.',
    ]),
    ...clause('CLÁUSULA QUARTA — DAS OBRIGAÇÕES DO CONTRATANTE', [
      'Constituem obrigações do CONTRATANTE:',
      'a) Fornecer todas as informações e documentos necessários à execução dos serviços;',
      'b) Efetuar os pagamentos nas condições e prazos estabelecidos;',
      'c) Designar preposto responsável pelo acompanhamento dos serviços;',
      'd) Comunicar formalmente ao CONTRATADO qualquer irregularidade observada na execução dos serviços.',
    ]),
    ...clause('CLÁUSULA QUINTA — DAS OBRIGAÇÕES DO CONTRATADO', [
      'Constituem obrigações do CONTRATADO:',
      'a) Executar os serviços com zelo, diligência e boa técnica;',
      'b) Manter sigilo sobre todas as informações obtidas em razão da prestação dos serviços;',
      'c) Cumprir fielmente os prazos estabelecidos;',
      'd) Comunicar ao CONTRATANTE qualquer fato que possa comprometer a execução dos serviços.',
    ]),
    ...clause('CLÁUSULA SEXTA — DA CONFIDENCIALIDADE', [
      'As partes comprometem-se a manter em absoluto sigilo e confidencialidade todas as informações, dados, documentos e demais elementos de qualquer natureza que venham a ter conhecimento ou acesso em razão deste contrato, não podendo divulgá-los a terceiros sem prévia autorização por escrito da outra parte.',
    ]),
    ...clause('CLÁUSULA SÉTIMA — DA PROPRIEDADE INTELECTUAL', [
      'Todos os trabalhos, relatórios, estudos, projetos, criações e demais produtos desenvolvidos em razão deste contrato serão de propriedade exclusiva do CONTRATANTE, cabendo ao CONTRATADO apenas o direito de citação para fins de referência profissional.',
    ]),
    ...clause('CLÁUSULA OITAVA — DAS DISPOSIÇÕES GERAIS', [
      'O presente contrato é regido pelas leis da República Federativa do Brasil. As partes elegem o foro da Comarca de São Paulo/SP para dirimir quaisquer questões oriundas do presente instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.',
    ]),
    new Paragraph({ spacing: { before: 600 }, children: [new TextRun({ text: 'Local e data: __________________, ______ de __________________ de 20______', font: 'Times New Roman', size: 22 })] }),
    new Paragraph({ spacing: { before: 600 }, children: [] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200 },
      children: [new TextRun({ text: '___________________________________                    ___________________________________', font: 'Times New Roman', size: 22 })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60 },
      children: [
        new TextRun({ text: 'CONTRATANTE                                                        CONTRATADO', font: 'Times New Roman', size: 20 }),
      ],
    }),
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, bottom: 1440, left: 1134, right: 1134 },
          },
        },
        headers: {},
        footers: { default: footer },
        children: [...children, headerTable as unknown as Paragraph, ...clausesParagraphs],
      },
    ],
  });

  return doc;
}

export async function generateContractBlob(company: string, clientName: string): Promise<Blob> {
  const doc = generateContractDocx(company, clientName);
  return await Packer.toBlob(doc);
}

export async function docxBlobToHtml(blob: Blob): Promise<string> {
  const arrayBuffer = await blob.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer });
  return result.value;
}
