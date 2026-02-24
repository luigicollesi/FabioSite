import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import FileDropZone from '@/components/FileDropZone';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText, ChevronRight } from 'lucide-react';

const ClientDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getClient } = useApp();
  const navigate = useNavigate();
  const client = getClient(id || '');

  if (!client) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Cliente não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-8">
          <button
            onClick={() => navigate('/clients')}
            className="text-primary font-medium hover:underline"
          >
            Clientes
          </button>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground font-semibold">{client.company}</span>
        </div>

        {/* File Upload Zones */}
        <h2 className="text-lg font-semibold text-foreground mb-3">Novo Contrato</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <FileDropZone accept=".pdf" label="Arrastar PDF" icon="pdf" />
          <FileDropZone accept=".xlsx,.xlsm" label="Arrastar Excel (.xlsx, .xlsm)" icon="excel" />
        </div>

        <Button
          onClick={() => navigate(`/clients/${id}/editor`)}
          className="w-full bg-primary text-primary-foreground gap-2"
        >
          Próximo
          <ArrowRight className="h-4 w-4" />
        </Button>

        {/* Contract History */}
        {client.contracts.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-foreground mb-3">Contratos Anteriores</h2>
            <div className="space-y-2">
              {client.contracts.map((contract) => (
                <div
                  key={contract.id}
                  className="client-card flex items-center justify-between"
                  onClick={() => navigate(`/clients/${id}/contract/${contract.id}`)}
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground text-sm">{contract.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(contract.date).toLocaleDateString('pt-BR')}
                        {contract.modelType ? ` · ${contract.modelType}` : ''}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ClientDetail;
