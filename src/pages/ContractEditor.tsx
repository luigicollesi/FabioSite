import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { generateContractBlob, docxBlobToHtml } from '@/lib/contractTemplate';

const ContractEditor = () => {
  const { id } = useParams<{ id: string }>();
  const { getClient, models, currentEditorContent, setCurrentEditorContent, setCurrentModelType } = useApp();
  const navigate = useNavigate();
  const editorRef = useRef<HTMLDivElement>(null);
  const client = getClient(id || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (client && !currentEditorContent) {
      setLoading(true);
      if (models.length > 0) {
        const randomModel = models[Math.floor(Math.random() * models.length)];
        setCurrentEditorContent(randomModel.content);
        setCurrentModelType(randomModel.type);
        setLoading(false);
      } else {
        generateContractBlob(client.company, client.name)
          .then((blob) => docxBlobToHtml(blob))
          .then((html) => {
            setCurrentEditorContent(html);
            setCurrentModelType('Modelo padrão');
          })
          .catch((err) => {
            console.error('Error generating contract template:', err);
          })
          .finally(() => setLoading(false));
      }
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
            disabled={loading}
          >
            Próximo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {loading ? (
          <div className="document-page flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Gerando template...</span>
          </div>
        ) : (
          <div className="document-page">
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              dangerouslySetInnerHTML={{ __html: currentEditorContent }}
            />
          </div>
        )}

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
            disabled={loading}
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
