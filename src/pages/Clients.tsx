import { useNavigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import AddClientModal from '@/components/AddClientModal';
import { LogOut } from 'lucide-react';

const Clients = () => {
  const { clients, setIsLoggedIn } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };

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
              className="client-card"
              onClick={() => navigate(`/clients/${client.id}`)}
            >
              <h3 className="text-lg font-bold text-foreground">{client.company}</h3>
              <p className="text-sm text-muted-foreground">{client.name}</p>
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
    </div>
  );
};

export default Clients;
