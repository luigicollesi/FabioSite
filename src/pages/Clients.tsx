import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import AddClientModal from '@/components/AddClientModal';
import { LogOut, Trash2 } from 'lucide-react';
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
  const { clients, removeClient, setIsLoggedIn } = useApp();
  const navigate = useNavigate();
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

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
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <div className="space-y-3">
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
