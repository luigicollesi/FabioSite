import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const getContractTemplate = (company: string, clientName: string) => {
  const contractNum = `${new Date().getFullYear()}/${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
  const today = new Date().toLocaleDateString('pt-BR');

  return `
    <h1 style="text-align: center; font-size: 18pt; font-weight: bold; text-transform: uppercase; margin-bottom: 6px; letter-spacing: 1px;">
      CONTRATO DE PRESTAÇÃO DE SERVIÇOS PROFISSIONAIS
    </h1>
    <p style="text-align: center; font-size: 10pt; color: #666; margin-bottom: 28px;">Nº ${contractNum}</p>

    <div class="contract-header-box">
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 4px 0; width: 160px; font-weight: bold;">CONTRATANTE:</td><td>${company}</td></tr>
        <tr><td style="padding: 4px 0; font-weight: bold;">CONTRATADO:</td><td>${clientName}</td></tr>
        <tr><td style="padding: 4px 0; font-weight: bold;">DATA:</td><td>${today}</td></tr>
        <tr><td style="padding: 4px 0; font-weight: bold;">CONTRATO Nº:</td><td>${contractNum}</td></tr>
      </table>
    </div>

    <div class="contract-columns">
      <p style="margin-bottom: 16px;"><strong>CLÁUSULA PRIMEIRA — DO OBJETO</strong></p>
      <p style="margin-bottom: 12px; text-indent: 2em;">O presente instrumento tem por objeto a prestação de serviços profissionais especializados, conforme especificações detalhadas no escopo de trabalho anexo a este contrato, que dele passa a fazer parte integrante para todos os efeitos legais.</p>
      <p style="margin-bottom: 16px; text-indent: 2em;">Parágrafo Único: Os serviços serão prestados de acordo com as melhores práticas do mercado, observando-se os padrões de qualidade e eficiência exigidos pela natureza das atividades contratadas.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA SEGUNDA — DO PRAZO</strong></p>
      <p style="margin-bottom: 12px; text-indent: 2em;">O prazo de vigência do presente contrato será de 12 (doze) meses, contados a partir da data de sua assinatura, podendo ser prorrogado mediante acordo formal entre as partes, através de termo aditivo.</p>
      <p style="margin-bottom: 12px; text-indent: 2em;">§1º A prorrogação deverá ser solicitada com antecedência mínima de 30 (trinta) dias do término da vigência.</p>
      <p style="margin-bottom: 16px; text-indent: 2em;">§2º O presente contrato poderá ser rescindido antecipadamente por qualquer das partes, mediante notificação por escrito com antecedência mínima de 60 (sessenta) dias.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA TERCEIRA — DO VALOR E CONDIÇÕES DE PAGAMENTO</strong></p>
      <p style="margin-bottom: 12px; text-indent: 2em;">Pelos serviços prestados, o CONTRATANTE pagará ao CONTRATADO o valor total acordado entre as partes, conforme proposta comercial que integra o presente instrumento.</p>
      <p style="margin-bottom: 12px; text-indent: 2em;">§1º Os pagamentos serão realizados mensalmente, até o dia 10 (dez) de cada mês subsequente ao da prestação dos serviços.</p>
      <p style="margin-bottom: 16px; text-indent: 2em;">§2º Em caso de atraso no pagamento, incidirão multa de 2% (dois por cento) sobre o valor devido, acrescida de juros de mora de 1% (um por cento) ao mês, calculados pro rata die.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA QUARTA — DAS OBRIGAÇÕES DO CONTRATANTE</strong></p>
      <p style="margin-bottom: 8px; text-indent: 2em;">Constituem obrigações do CONTRATANTE:</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">a) Fornecer todas as informações e documentos necessários à execução dos serviços;</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">b) Efetuar os pagamentos nas condições e prazos estabelecidos;</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">c) Designar preposto responsável pelo acompanhamento dos serviços;</p>
      <p style="margin-bottom: 16px; padding-left: 2em;">d) Comunicar formalmente ao CONTRATADO qualquer irregularidade observada na execução dos serviços.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA QUINTA — DAS OBRIGAÇÕES DO CONTRATADO</strong></p>
      <p style="margin-bottom: 8px; text-indent: 2em;">Constituem obrigações do CONTRATADO:</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">a) Executar os serviços com zelo, diligência e boa técnica;</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">b) Manter sigilo sobre todas as informações obtidas em razão da prestação dos serviços;</p>
      <p style="margin-bottom: 4px; padding-left: 2em;">c) Cumprir fielmente os prazos estabelecidos;</p>
      <p style="margin-bottom: 16px; padding-left: 2em;">d) Comunicar ao CONTRATANTE qualquer fato que possa comprometer a execução dos serviços.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA SEXTA — DA CONFIDENCIALIDADE</strong></p>
      <p style="margin-bottom: 16px; text-indent: 2em;">As partes comprometem-se a manter em absoluto sigilo e confidencialidade todas as informações, dados, documentos e demais elementos de qualquer natureza que venham a ter conhecimento ou acesso em razão deste contrato, não podendo divulgá-los a terceiros sem prévia autorização por escrito da outra parte.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA SÉTIMA — DA PROPRIEDADE INTELECTUAL</strong></p>
      <p style="margin-bottom: 16px; text-indent: 2em;">Todos os trabalhos, relatórios, estudos, projetos, criações e demais produtos desenvolvidos em razão deste contrato serão de propriedade exclusiva do CONTRATANTE, cabendo ao CONTRATADO apenas o direito de citação para fins de referência profissional.</p>

      <p style="margin-bottom: 16px;"><strong>CLÁUSULA OITAVA — DAS DISPOSIÇÕES GERAIS</strong></p>
      <p style="margin-bottom: 16px; text-indent: 2em;">O presente contrato é regido pelas leis da República Federativa do Brasil. As partes elegem o foro da Comarca de São Paulo/SP para dirimir quaisquer questões oriundas do presente instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.</p>
    </div>

    <div class="contract-footer" style="position: absolute; bottom: 25mm; left: 20mm; right: 20mm;">
      <p style="margin-bottom: 50px;">Local e data: __________________, ______ de __________________ de 20______</p>
      <div style="display: flex; justify-content: space-around;">
        <div style="text-align: center;">
          <div style="border-top: 1px solid #333; width: 200px; margin: 0 auto;"></div>
          <p style="margin-top: 8px; font-size: 10pt;">CONTRATANTE</p>
        </div>
        <div style="text-align: center;">
          <div style="border-top: 1px solid #333; width: 200px; margin: 0 auto;"></div>
          <p style="margin-top: 8px; font-size: 10pt;">CONTRATADO</p>
        </div>
      </div>
    </div>
  `;
};

const ContractEditor = () => {
  const { id } = useParams<{ id: string }>();
  const { getClient, currentEditorContent, setCurrentEditorContent } = useApp();
  const navigate = useNavigate();
  const editorRef = useRef<HTMLDivElement>(null);
  const client = getClient(id || '');

  useEffect(() => {
    if (client && !currentEditorContent) {
      const template = getContractTemplate(client.company, client.name);
      setCurrentEditorContent(template);
    }
  }, [client]);

  const handleNext = () => {
    if (editorRef.current) {
      setCurrentEditorContent(editorRef.current.innerHTML);
    }
    navigate(`/clients/${id}/final`);
  };

  if (!client) return null;

  return (
    <div className="document-editor-bg">
      <div className="max-w-[900px] mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Button
            variant="outline"
            onClick={() => navigate(`/clients/${id}`)}
            className="gap-2 bg-card"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
          <h2 className="text-sm font-semibold text-foreground bg-card px-4 py-2 rounded-md shadow-sm">
            Editor de Contrato — {client.company}
          </h2>
          <Button
            onClick={handleNext}
            className="gap-2 bg-primary text-primary-foreground"
          >
            Próximo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="document-page">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            dangerouslySetInnerHTML={{ __html: currentEditorContent || getContractTemplate(client.company, client.name) }}
          />
        </div>

        <div className="flex justify-between py-4">
          <Button
            variant="outline"
            onClick={() => navigate(`/clients/${id}`)}
            className="gap-2 bg-card"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
          <Button
            onClick={handleNext}
            className="gap-2 bg-primary text-primary-foreground"
          >
            Próximo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContractEditor;
