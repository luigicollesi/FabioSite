import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Contract {
  id: string;
  title: string;
  date: string;
  content: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  emailTemplate: string;
  contracts: Contract[];
}

interface AppContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  clients: Client[];
  addClient: (client: Omit<Client, 'id' | 'contracts'>) => void;
  removeClient: (id: string) => void;
  currentEditorContent: string;
  setCurrentEditorContent: (c: string) => void;
  addContract: (clientId: string, contract: Omit<Contract, 'id'>) => void;
  getClient: (id: string) => Client | undefined;
}

const AppContext = createContext<AppContextType | null>(null);

const DEFAULT_EMAIL_TEMPLATE = `Prezado(a),

Segue em anexo o contrato referente aos serviços profissionais acordados entre as partes. Solicitamos a gentileza de revisar o documento em sua integralidade e nos retornar com sua aprovação ou eventuais considerações.

Permanecemos à disposição para quaisquer esclarecimentos que se façam necessários.

Atenciosamente,
Departamento Jurídico`;

const initialClients: Client[] = [
  {
    id: '1',
    name: 'Carlos Silva',
    company: 'Tech Solutions Ltda',
    email: 'carlos@techsolutions.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [
      {
        id: 'c1',
        title: 'Contrato de Prestação de Serviços',
        date: '2026-01-15',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">CONTRATO ANTERIOR</h1><p>Conteúdo do contrato anterior de exemplo...</p></div>',
      },
    ],
  },
  {
    id: '2',
    name: 'Ana Oliveira',
    company: 'Construtora Horizonte S.A.',
    email: 'ana@horizontesa.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [],
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [currentEditorContent, setCurrentEditorContent] = useState('');

  const addClient = (client: Omit<Client, 'id' | 'contracts'>) => {
    setClients((prev) => [
      ...prev,
      { ...client, id: Date.now().toString(), contracts: [] },
    ]);
  };

  const removeClient = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const addContract = (clientId: string, contract: Omit<Contract, 'id'>) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === clientId
          ? { ...c, contracts: [...c.contracts, { ...contract, id: Date.now().toString() }] }
          : c
      )
    );
  };

  const getClient = (id: string) => clients.find((c) => c.id === id);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        clients,
        addClient,
        removeClient,
        currentEditorContent,
        setCurrentEditorContent,
        addContract,
        getClient,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export { DEFAULT_EMAIL_TEMPLATE };
