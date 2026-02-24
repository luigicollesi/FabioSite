import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Download, Mail, FileText, ArrowLeft, Plus, ChevronRight } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { toast } from 'sonner';

const ContractFinal = () => {
  const { id, contractId } = useParams<{ id: string; contractId?: string }>();
  const { getClient, currentEditorContent, currentModelType, addContract, setCurrentEditorContent, setCurrentModelType } = useApp();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const client = getClient(id || '');

  const isHistory = !!contractId;
  const historyContract = isHistory
    ? client?.contracts.find((c) => c.id === contractId)
    : null;

  const content = isHistory ? historyContract?.content || '' : currentEditorContent;

  const [emailTo, setEmailTo] = useState(client?.email || '');
  const [emailBody, setEmailBody] = useState(client?.emailTemplate || '');

  if (!client) return null;

  const downloadPDF = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;

      while (heightLeft > 0) {
        position -= 297;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= 297;
      }

      pdf.save(`contrato-${client.company.replace(/\s+/g, '-').toLowerCase()}.pdf`);
      toast.success('PDF baixado com sucesso!');
    } catch {
      toast.error('Erro ao gerar PDF.');
    }
  };

  const downloadDOCX = () => {
    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"><title>Contrato</title>
      <style>
        body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.6; color: #1a1a1a; }
        .contract-header-box { border: 2px solid #1e3a5f; padding: 16px 20px; margin-bottom: 24px; background: #f0f4f8; }
        .contract-columns { column-count: 2; column-gap: 30px; text-align: justify; }
        .contract-footer { border-top: 2px solid #1e3a5f; margin-top: 40px; padding-top: 20px; text-align: center; }
      </style>
      </head><body>${content}</body></html>
    `;
    const blob = new Blob([htmlContent], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contrato-${client.company.replace(/\s+/g, '-').toLowerCase()}.docx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('DOCX baixado com sucesso!');
  };

  const handleSendEmail = () => {
    toast.success(`E-mail enviado para ${emailTo}!`);
  };

  const handleNewContract = () => {
    if (!isHistory) {
      const modelLabel = currentModelType ? `Contrato ${currentModelType}` : 'Contrato Modelo';
      addContract(client.id, {
        title: modelLabel,
        date: new Date().toISOString().split('T')[0],
        content: currentEditorContent,
        modelType: currentModelType || 'Modelo não informado',
      });
    }
    setCurrentEditorContent('');
    setCurrentModelType('');
    navigate(`/clients/${id}`);
  };

  const handleEditHistory = () => {
    if (!historyContract) return;
    setCurrentEditorContent(historyContract.content);
    setCurrentModelType(historyContract.modelType || '');
    navigate(`/clients/${id}/editor`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <button onClick={() => navigate('/clients')} className="text-primary font-medium hover:underline">
            Clientes
          </button>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <button onClick={() => navigate(`/clients/${id}`)} className="text-primary font-medium hover:underline">
            {client.company}
          </button>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground font-semibold">
            {isHistory ? 'Contrato' : 'Finalizar Contrato'}
          </span>
        </div>

        {/* PDF Preview - email attachment style */}
        <div className="email-preview-card mb-6">
          <div className="email-preview-header">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">contrato-{client.company.replace(/\s+/g, '-').toLowerCase()}.pdf</p>
              <p className="text-xs text-muted-foreground">Documento PDF</p>
            </div>
          </div>
          <div className="p-4 bg-secondary/30 max-h-[500px] overflow-y-auto">
            <div
              ref={previewRef}
              className="document-page !my-0 !shadow-sm"
              style={{ transform: 'scale(0.7)', transformOrigin: 'top center', marginBottom: '-30%' }}
            >
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>
          </div>
        </div>

        {/* Download Buttons */}
        <div className="flex gap-3 mb-8">
          <Button onClick={downloadPDF} className="flex-1 gap-2 bg-primary text-primary-foreground">
            <Download className="h-4 w-4" />
            Baixar PDF
          </Button>
          <Button onClick={downloadDOCX} variant="outline" className="flex-1 gap-2">
            <Download className="h-4 w-4" />
            Baixar DOCX
          </Button>
        </div>

        {/* Email Section */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Enviar por E-mail
          </h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>E-mail do Cliente</Label>
              <Input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} type="email" />
            </div>
            <div className="space-y-2">
              <Label>Conteúdo do E-mail</Label>
              <Textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)} rows={6} />
            </div>
            <Button onClick={handleSendEmail} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
              <Mail className="h-4 w-4" />
              Enviar PDF por E-mail
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {isHistory && (
            <Button variant="outline" onClick={handleEditHistory} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Editar Contrato
            </Button>
          )}
          {!isHistory && (
            <Button variant="outline" onClick={() => navigate(`/clients/${id}/editor`)} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Editor
            </Button>
          )}
          <Button onClick={handleNewContract} className="flex-1 bg-primary text-primary-foreground gap-2">
            <Plus className="h-4 w-4" />
            Criar Novo Contrato
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContractFinal;
