import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Contract {
  id: string;
  title: string;
  date: string;
  content: string;
  modelType: string;
}

export interface ModelTemplate {
  id: string;
  type: string;
  fileName: string;
  createdAt: string;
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
  models: ModelTemplate[];
  connectedEmail: string;
  setConnectedEmail: (v: string) => void;
  addClient: (client: Omit<Client, 'id' | 'contracts'>) => void;
  removeClient: (id: string) => void;
  currentEditorContent: string;
  setCurrentEditorContent: (c: string) => void;
  currentModelType: string;
  setCurrentModelType: (v: string) => void;
  addContract: (clientId: string, contract: Omit<Contract, 'id'>) => void;
  addModel: (model: Omit<ModelTemplate, 'id'>) => void;
  updateModel: (modelId: string, model: Omit<ModelTemplate, 'id'>) => void;
  getClient: (id: string) => Client | undefined;
}

const AppContext = createContext<AppContextType | null>(null);

const DEFAULT_EMAIL_TEMPLATE = `Prezado(a),

Segue em anexo o contrato referente aos serviços profissionais acordados entre as partes. Solicitamos a gentileza de revisar o documento em sua integralidade e nos retornar com sua aprovação ou eventuais considerações.

Permanecemos à disposição para quaisquer esclarecimentos que se façam necessários.

Atenciosamente,
Departamento Jurídico`;

const DEFAULT_MODEL_HTML = `
  <div style="font-family: 'Times New Roman', Georgia, serif; padding: 20px;">
    <h1 style="text-align:center; font-size: 18pt; margin-bottom: 18px;">CONTRATO MODELO</h1>
    <div class="contract-header-box">
      <p><strong>PARTES:</strong> {{denominacao_social_outra_parte}}</p>
      <p><strong>VIGÊNCIA:</strong> {{datas_vigencia}}</p>
      <p><strong>VALOR TOTAL:</strong> {{valor_total}}</p>
    </div>
    <div class="contract-columns">
      <p>
        Este instrumento estabelece as condições gerais da prestação de serviços, definindo
        prazos, responsabilidades e obrigações. O conteúdo abaixo é apenas um exemplo de
        estrutura de contrato para edição de marcadores.
      </p>
      <p>
        As partes concordam que todas as cláusulas serão interpretadas de boa-fé e em
        conformidade com a legislação aplicável. Quaisquer ajustes deverão ser formalizados
        por termo aditivo.
      </p>
    </div>
    <div class="contract-footer">
      <p>Assinaturas das partes</p>
    </div>
  </div>
`;

const initialClients: Client[] = [
  {
    id: '1',
    name: 'Cliente 1',
    company: 'Cliente 1',
    email: 'cliente1@exemplo.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [
      {
        id: 'c1',
        title: 'Contrato Modelo 1',
        date: '2026-01-15',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">CONTRATO ANTERIOR</h1><p>Conteúdo do contrato anterior de exemplo...</p></div>',
        modelType: 'Modelo 1',
      },
      {
        id: 'c2',
        title: 'Contrato Modelo 2',
        date: '2026-02-05',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">CONSULTORIA</h1><p>Resumo do contrato de consultoria para Tech Solutions...</p></div>',
        modelType: 'Modelo 2',
      },
      {
        id: 'c3',
        title: 'Contrato Modelo 3',
        date: '2026-02-19',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">SaaS B2B</h1><p>Licenciamento e prestação contínua de software.</p></div>',
        modelType: 'Modelo 3',
      },
    ],
  },
  {
    id: '2',
    name: 'Cliente 2',
    company: 'Cliente 2',
    email: 'cliente2@exemplo.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [
      {
        id: 'c4',
        title: 'Contrato Modelo 1',
        date: '2026-01-22',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">SERVIÇOS</h1><p>Contrato para acompanhamento de obra.</p></div>',
        modelType: 'Modelo 1',
      },
      {
        id: 'c5',
        title: 'Contrato Modelo 2',
        date: '2026-02-03',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">CONSULTORIA</h1><p>Planejamento e validação de projetos.</p></div>',
        modelType: 'Modelo 2',
      },
    ],
  },
  {
    id: '3',
    name: 'Cliente 3',
    company: 'Cliente 3',
    email: 'cliente3@exemplo.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [
      {
        id: 'c6',
        title: 'Contrato Modelo 1',
        date: '2026-01-28',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">SERVIÇOS</h1><p>Operação logística com SLA definido.</p></div>',
        modelType: 'Modelo 1',
      },
      {
        id: 'c7',
        title: 'Contrato Modelo 3',
        date: '2026-02-12',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">SaaS B2B</h1><p>Plataforma de gestão de rotas.</p></div>',
        modelType: 'Modelo 3',
      },
      {
        id: 'c8',
        title: 'Contrato Modelo 4',
        date: '2026-02-21',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">FORNECIMENTO</h1><p>Fornecimento recorrente de materiais.</p></div>',
        modelType: 'Modelo 4',
      },
    ],
  },
  {
    id: '4',
    name: 'Cliente 4',
    company: 'Cliente 4',
    email: 'cliente4@exemplo.com.br',
    emailTemplate: DEFAULT_EMAIL_TEMPLATE,
    contracts: [
      {
        id: 'c9',
        title: 'Contrato Modelo 2',
        date: '2026-01-19',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">CONSULTORIA</h1><p>Consultoria em processos clínicos.</p></div>',
        modelType: 'Modelo 2',
      },
      {
        id: 'c10',
        title: 'Contrato Modelo 4',
        date: '2026-02-08',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">FORNECIMENTO</h1><p>Fornecimento de insumos hospitalares.</p></div>',
        modelType: 'Modelo 4',
      },
      {
        id: 'c11',
        title: 'Contrato Modelo 3',
        date: '2026-02-16',
        content: '<div style="font-family: Times New Roman, serif; padding: 20px;"><h1 style="text-align:center;">SaaS B2B</h1><p>Assinatura do sistema de prontuário eletrônico.</p></div>',
        modelType: 'Modelo 3',
      },
    ],
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [models, setModels] = useState<ModelTemplate[]>([
    {
      id: 'm1',
      type: 'Modelo 1',
      fileName: 'modelo-1.docx',
      createdAt: '2026-02-10',
      content: DEFAULT_MODEL_HTML,
    },
    {
      id: 'm2',
      type: 'Modelo 2',
      fileName: 'modelo-2.docx',
      createdAt: '2026-02-12',
      content: DEFAULT_MODEL_HTML,
    },
    {
      id: 'm3',
      type: 'Modelo 3',
      fileName: 'modelo-3.docx',
      createdAt: '2026-02-18',
      content: DEFAULT_MODEL_HTML,
    },
    {
      id: 'm4',
      type: 'Modelo 4',
      fileName: 'modelo-4.docx',
      createdAt: '2026-02-20',
      content: DEFAULT_MODEL_HTML,
    },
  ]);
  const [currentEditorContent, setCurrentEditorContent] = useState('');
  const [currentModelType, setCurrentModelType] = useState('');
  const [connectedEmail, setConnectedEmail] = useState('');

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

  const addModel = (model: Omit<ModelTemplate, 'id'>) => {
    setModels((prev) => [...prev, { ...model, id: Date.now().toString() }]);
  };

  const updateModel = (modelId: string, model: Omit<ModelTemplate, 'id'>) => {
    setModels((prev) => prev.map((m) => (m.id === modelId ? { ...model, id: modelId } : m)));
  };

  const getClient = (id: string) => clients.find((c) => c.id === id);

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        clients,
        models,
        connectedEmail,
        setConnectedEmail,
        addClient,
        removeClient,
        currentEditorContent,
        setCurrentEditorContent,
        currentModelType,
        setCurrentModelType,
        addContract,
        addModel,
        updateModel,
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
