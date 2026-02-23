import { useState } from 'react';
import { useApp, DEFAULT_EMAIL_TEMPLATE } from '@/contexts/AppContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';

const AddClientModal = () => {
  const { addClient } = useApp();
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emailTemplate, setEmailTemplate] = useState(DEFAULT_EMAIL_TEMPLATE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !name || !email) return;
    addClient({ company, name, email, emailTemplate });
    setCompany('');
    setName('');
    setEmail('');
    setEmailTemplate(DEFAULT_EMAIL_TEMPLATE);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md hover:shadow-lg transition-all hover:scale-105">
          <Plus className="h-7 w-7" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">Novo Cliente</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label>Nome da Empresa</Label>
            <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Empresa Ltda" required />
          </div>
          <div className="space-y-2">
            <Label>Nome do Cliente</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="João da Silva" required />
          </div>
          <div className="space-y-2">
            <Label>E-mail do Cliente</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="cliente@email.com" required />
          </div>
          <div className="space-y-2">
            <Label>Conteúdo do E-mail</Label>
            <Textarea
              value={emailTemplate}
              onChange={(e) => setEmailTemplate(e.target.value)}
              rows={6}
              className="text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-primary text-primary-foreground">
              Adicionar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddClientModal;
