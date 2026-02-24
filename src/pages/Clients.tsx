import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import AddClientModal from '@/components/AddClientModal';
import { BarChart3, FileSpreadsheet, LayoutTemplate, LogOut, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const Clients = () => {
  const { clients, models, connectedEmail, setConnectedEmail, removeClient, setIsLoggedIn } = useApp();
  const navigate = useNavigate();
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [emailDraft, setEmailDraft] = useState('');
  const reviewItems = [
    {
      clientId: '1',
      clientName: 'Cliente 1',
      contractId: 'c2',
      title: 'Contrato Modelo 2',
      date: '2026-02-05',
    },
    {
      clientId: '3',
      clientName: 'Cliente 3',
      contractId: 'c8',
      title: 'Contrato Modelo 4',
      date: '2026-02-21',
    },
    {
      clientId: '4',
      clientName: 'Cliente 4',
      contractId: 'c11',
      title: 'Contrato Modelo 3',
      date: '2026-02-16',
    },
  ];

  const usageByModel = [
    { label: 'Modelo 1', value: 42 },
    { label: 'Modelo 2', value: 31 },
    { label: 'Modelo 3', value: 18 },
    { label: 'Modelo 4', value: 12 },
  ];

  const modelClientMatrix = [
    { model: 'Modelo 1', values: [7, 5, 9, 3] },
    { model: 'Modelo 2', values: [4, 8, 2, 6] },
    { model: 'Modelo 3', values: [1, 3, 5, 2] },
    { model: 'Modelo 4', values: [2, 1, 3, 4] },
  ];
  const clientLabels = ['Cliente 1', 'Cliente 2', 'Cliente 3', 'Cliente 4'];
  const maxUsage = Math.max(...usageByModel.map((u) => u.value));
  const maxMatrix = Math.max(...modelClientMatrix.flatMap((row) => row.values));

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

  const handleDelete = () => {
    if (deleteTarget) {
      removeClient(deleteTarget);
      setDeleteTarget(null);
    }
  };

  const targetClient = clients.find((c) => c.id === deleteTarget);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Menu</h1>
          <div className="flex items-center gap-3">
            <Dialog open={emailDialogOpen} onOpenChange={setEmailDialogOpen}>
              <DialogTrigger asChild>
                <button
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground hover:border-primary"
                  onClick={() => {
                    setEmailDraft(connectedEmail);
                    setEmailDialogOpen(true);
                  }}
                >
                  Conectar e-mail
                  {connectedEmail && (
                    <span className="ml-1 rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                      {connectedEmail}
                    </span>
                  )}
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Conectar e-mail</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <Input
                    type="email"
                    placeholder="email@exemplo.com"
                    value={emailDraft}
                    onChange={(e) => setEmailDraft(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEmailDialogOpen(false);
                        setEmailDraft('');
                      }}
                    >
                      Cancelar
                    </Button>
                    <Button
                      onClick={() => {
                        setConnectedEmail(emailDraft.trim());
                        setEmailDialogOpen(false);
                      }}
                    >
                      Salvar
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <button className="relative inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground hover:border-primary">
                  <FileSpreadsheet className="h-4 w-4" />
                  Tarefas
                  <span className="ml-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-destructive px-1 text-xs font-semibold text-destructive-foreground">
                    3
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Contratos para Revisão</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  {reviewItems.map((item) => (
                    <button
                      key={item.contractId}
                      type="button"
                      className="client-card fixed-card flex items-center justify-between text-left"
                      onClick={() => navigate(`/clients/${item.clientId}/contract/${item.contractId}`)}
                    >
                      <div>
                        <p className="text-base font-semibold text-foreground">{item.clientName}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.title} · {new Date(item.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">Revisar</span>
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr_560px] gap-6 items-start">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-foreground">Modelos</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/models/new`)}
                className="gap-2"
              >
                <LayoutTemplate className="h-4 w-4" />
                Novo Modelo
              </Button>
            </div>

            {models.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Nenhum modelo cadastrado. Crie um modelo para reutilizar em novos contratos.
              </p>
            ) : (
              <div className="space-y-2">
                {models.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    className="client-card model-card flex items-center justify-between"
                    onClick={() => navigate(`/models/${model.id}/edit`)}
                  >
                    <div className="flex items-center gap-3">
                      <LayoutTemplate className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground text-sm truncate max-w-[150px]">{model.type}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(model.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground truncate max-w-[120px]">{model.fileName}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">Clientes</h2>
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="client-card flex items-center justify-between"
                >
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => navigate(`/clients/${client.id}`)}
                  >
                    <h3 className="text-lg font-bold text-foreground">{client.company}</h3>
                    <p className="text-sm text-muted-foreground">{client.name}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(client.id);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {clients.length === 0 && (
                <p className="text-center text-muted-foreground py-12">
                  Nenhum cliente cadastrado. Adicione um novo cliente abaixo.
                </p>
              )}
            </div>

            <div className="flex justify-center">
              <AddClientModal />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">Uso de Modelos</h2>
              <span className="text-xs text-muted-foreground">Dados fictícios</span>
            </div>

            <div className="bg-card border border-border rounded-lg p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Uso por Modelo</h3>
              <div className="space-y-3">
                {usageByModel.map((item) => (
                  <div key={item.label} className="grid grid-cols-[170px_1fr_50px] items-center gap-3">
                    <span className="text-sm text-foreground">{item.label}</span>
                    <div className="h-3 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.round((item.value / maxUsage) * 100)}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground text-right">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Modelo x Cliente</h3>
              <div className="overflow-x-auto">
                <div className="min-w-[620px]">
                  <div className="grid grid-cols-[200px_repeat(4,88px)] text-xs text-muted-foreground mb-2">
                    <span />
                    {clientLabels.map((client) => (
                      <span key={client} className="text-center">
                        {client}
                      </span>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {modelClientMatrix.map((row) => (
                      <div
                        key={row.model}
                        className="grid grid-cols-[200px_repeat(4,88px)] items-center gap-2"
                      >
                        <span className="text-sm text-foreground">{row.model}</span>
                        {row.values.map((value, idx) => (
                          <div key={`${row.model}-${idx}`} className="flex items-center justify-center">
                            <div
                              className="h-10 w-[88px] rounded-md border border-border heat-cell heat-cell-value"
                              style={{ '--heat': value / maxMatrix } as React.CSSProperties}
                              title={`Uso: ${value}`}
                            >
                              <span className="heat-cell-label">{value}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                    <span>Baixo</span>
                    <div className="h-2 w-24 rounded-full heat-legend" />
                    <span>Alto</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apagar cliente?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja apagar <strong>{targetClient?.company}</strong>? Todo o histórico de contratos deste cliente será perdido permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Apagar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Clients;
