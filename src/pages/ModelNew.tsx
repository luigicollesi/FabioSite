import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ModelTemplate, useApp } from '@/contexts/AppContext';
import { docxBlobToHtml } from '@/lib/contractTemplate';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ArrowLeft, FileText, Undo2, XCircle, CheckCircle2 } from 'lucide-react';

type FieldKey = 'vigencia' | 'valor_total' | 'denominacao_social_outra_parte';

const FIELD_OPTIONS: Array<{
  key: FieldKey;
  label: string;
  example: string;
  marker: string;
}> = [
  {
    key: 'vigencia',
    label: 'Datas de vigência',
    example: 'Exemplo: de 01/11/2025 até 31/10/2026.',
    marker: '{{datas_vigencia}}',
  },
  {
    key: 'valor_total',
    label: 'Valor total',
    example: 'Exemplo: R$ 12.500,00 (doze mil e quinhentos reais).',
    marker: '{{valor_total}}',
  },
  {
    key: 'denominacao_social_outra_parte',
    label: 'Denominação Social da Outra Parte',
    example: 'Exemplo: Empresa XYZ Participações S.A.',
    marker: '{{denominacao_social_outra_parte}}',
  },
];

type Action =
  | { type: 'underline'; id: string }
  | { type: 'confirm'; htmlBefore: string; underlineIds: string[] };

const ModelNew = () => {
  const { modelId } = useParams<{ modelId?: string }>();
  const navigate = useNavigate();
  const { models, addModel, updateModel } = useApp();

  const [type, setType] = useState('');
  const [fileName, setFileName] = useState('');
  const [docHtml, setDocHtml] = useState('');
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [editingModelId, setEditingModelId] = useState<string | null>(null);
  const [activeField, setActiveField] = useState<FieldKey | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [canUndo, setCanUndo] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<Action[]>([]);

  const activeFieldMeta = useMemo(
    () => FIELD_OPTIONS.find((f) => f.key === activeField) || null,
    [activeField]
  );

  useEffect(() => {
    if (!modelId) return;
    const model = models.find((m) => m.id === modelId);
    if (!model) return;
    setSelectedModelId(model.id);
    setType(model.type);
    setFileName(model.fileName);
    setDocHtml(model.content);
    setEditingModelId(model.id);
    actionsRef.current = [];
    setActiveField(null);
    setPendingCount(0);
    setCanUndo(false);
  }, [modelId, models]);

  const updatePendingCount = () => {
    if (!contentRef.current) {
      setPendingCount(0);
      return;
    }
    const count = contentRef.current.querySelectorAll('[data-template-underline="true"]').length;
    setPendingCount(count);
    setCanUndo(actionsRef.current.length > 0);
  };

  const unwrapSpan = (el: HTMLElement) => {
    const parent = el.parentNode;
    if (!parent) return;
    const frag = document.createDocumentFragment();
    while (el.firstChild) frag.appendChild(el.firstChild);
    parent.replaceChild(frag, el);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.docx')) {
      toast.error('Envie um arquivo .docx.');
      return;
    }
    setFileName(file.name);
    try {
      const html = await docxBlobToHtml(file);
      setDocHtml(html);
      actionsRef.current = [];
      setActiveField(null);
      setPendingCount(0);
      setCanUndo(false);
      setSelectedModelId('');
      setEditingModelId(null);
      requestAnimationFrame(updatePendingCount);
    } catch (err) {
      console.error(err);
      toast.error('Não foi possível ler o arquivo .docx.');
    }
  };

  const handleUnderline = () => {
    if (!activeField || !contentRef.current) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    if (range.collapsed) return;
    if (!contentRef.current.contains(range.commonAncestorContainer)) return;

    const startEl = range.startContainer.parentElement;
    const endEl = range.endContainer.parentElement;
    const markerStart = startEl?.closest('[data-template-marker="true"]') as HTMLElement | null;
    const markerEnd = endEl?.closest('[data-template-marker="true"]') as HTMLElement | null;

    if (markerStart || markerEnd) {
      if (!markerStart || markerStart !== markerEnd) {
        toast.error('Selecione o marcador inteiro para substituir.');
        return;
      }

      const markerField = markerStart.getAttribute('data-field');
      if (markerField !== activeField) {
        toast.error('O marcador selecionado é de outro tipo.');
        return;
      }

      const markerText = markerStart.textContent || '';
      const selectionText = range.toString();
      const isExact =
        selectionText === markerText &&
        range.startContainer === markerStart.firstChild &&
        range.endContainer === markerStart.firstChild &&
        range.startOffset === 0 &&
        range.endOffset === markerText.length;

      if (!isExact) {
        toast.error('Selecione exatamente o marcador inteiro.');
        return;
      }

      const underlineId = `u_${Date.now()}_${Math.random().toString(16).slice(2)}`;
      const underline = document.createElement('span');
      underline.setAttribute('data-template-underline', 'true');
      underline.setAttribute('data-underline-id', underlineId);
      underline.setAttribute('data-field', activeField);
      underline.className = 'template-underline';
      underline.textContent = markerText;
      markerStart.replaceWith(underline);
      actionsRef.current.push({ type: 'underline', id: underlineId });
      updatePendingCount();
      selection.removeAllRanges();
      return;
    }

    const span = document.createElement('span');
    const underlineId = `u_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    span.setAttribute('data-template-underline', 'true');
    span.setAttribute('data-underline-id', underlineId);
    span.setAttribute('data-field', activeField);
    span.className = 'template-underline';

    try {
      range.surroundContents(span);
      actionsRef.current.push({ type: 'underline', id: underlineId });
      updatePendingCount();
      selection.removeAllRanges();
    } catch {
      toast.error('Selecione um trecho dentro do mesmo parágrafo.');
    }
  };

  const handleUndo = () => {
    const last = actionsRef.current.pop();
    if (!last || !contentRef.current) return;
    if (last.type === 'underline') {
      const el = contentRef.current.querySelector(`[data-underline-id="${last.id}"]`) as HTMLElement | null;
      if (el) unwrapSpan(el);
    } else if (last.type === 'confirm') {
      contentRef.current.innerHTML = last.htmlBefore;
      last.underlineIds.forEach((underlineId) => {
        const el = contentRef.current?.querySelector(`[data-underline-id="${underlineId}"]`) as HTMLElement | null;
        if (el) unwrapSpan(el);
      });
    }
    updatePendingCount();
  };

  const clearUnderlines = () => {
    if (!contentRef.current) return;
    contentRef.current
      .querySelectorAll('[data-template-underline="true"]')
      .forEach((el) => unwrapSpan(el as HTMLElement));
    actionsRef.current = actionsRef.current.filter((a) => a.type === 'confirm');
    updatePendingCount();
  };

  const handleCancel = () => {
    if (activeField || pendingCount > 0) {
      clearUnderlines();
      setActiveField(null);
      return;
    }
    navigate(`/clients`);
  };

  const handleConfirm = () => {
    if (!contentRef.current) return;
    if (activeField) {
      const targetSpans = Array.from(
        contentRef.current.querySelectorAll(`[data-template-underline="true"][data-field="${activeField}"]`)
      ) as HTMLElement[];
      if (targetSpans.length === 0) {
        toast.error('Sublinhe um trecho antes de confirmar.');
        return;
      }

      const htmlBefore = contentRef.current.innerHTML;
      const underlineIds = targetSpans
        .map((el) => el.getAttribute('data-underline-id'))
        .filter(Boolean) as string[];
      actionsRef.current = actionsRef.current.filter((a) => a.type !== 'underline');
      actionsRef.current.push({ type: 'confirm', htmlBefore, underlineIds });
      setCanUndo(true);

      const marker = activeFieldMeta?.marker || '';
      targetSpans.forEach((el) => {
        const markerEl = document.createElement('span');
        markerEl.setAttribute('data-template-marker', 'true');
        markerEl.setAttribute('data-field', activeField);
        markerEl.className = 'template-marker';
        markerEl.textContent = marker;
        el.replaceWith(markerEl);
      });

      setActiveField(null);
      updatePendingCount();
      return;
    }

    if (!type.trim()) {
      toast.error('Informe o tipo do modelo.');
      return;
    }
    if (!docHtml || !contentRef.current) {
      toast.error('Envie um arquivo .docx para continuar.');
      return;
    }

    const modelPayload: Omit<ModelTemplate, 'id'> = {
      type: type.trim(),
      fileName: fileName || 'modelo.docx',
      createdAt: editingModelId
        ? models.find((m) => m.id === editingModelId)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
      content: contentRef.current.innerHTML,
    };

    if (editingModelId) {
      updateModel(editingModelId, modelPayload);
    } else {
      addModel(modelPayload);
    }
    navigate(`/clients`);
  };

  const handleFieldSelect = (key: FieldKey) => {
    if (pendingCount > 0 && activeField && activeField !== key) {
      toast.error('Confirme ou cancele as marcações atuais antes de trocar de campo.');
      return;
    }
    setActiveField((prev) => (prev === key ? null : key));
  };

  const handleModelSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedModelId(value);
    if (!value) return;
    const model = models.find((m) => m.id === value);
    if (!model) return;
    setType(model.type);
    setFileName(model.fileName);
    setDocHtml(model.content);
    setEditingModelId(model.id);
    actionsRef.current = [];
    setActiveField(null);
    setPendingCount(0);
    setCanUndo(false);
    requestAnimationFrame(updatePendingCount);
  };

  return (
    <div className="document-editor-bg">
      <div className="max-w-[980px] mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Button variant="outline" onClick={() => navigate(`/clients`)} className="gap-2 bg-card">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
          <h2 className="text-sm font-semibold text-foreground bg-card px-4 py-2 rounded-md shadow-sm">
            Novo Modelo
          </h2>
          <div className="w-[94px]" />
        </div>

        <div className="bg-card border border-border rounded-lg p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tipo do Modelo</Label>
              <Input
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="Ex: Prestação de Serviços"
              />
            </div>
            <div className="space-y-2">
              <Label>Arquivo .docx</Label>
              <Input type="file" accept=".docx" onChange={handleFileChange} />
              {fileName && <p className="text-xs text-muted-foreground">{fileName}</p>}
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Label>Usar Modelo Existente</Label>
            <select
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              value={selectedModelId}
              onChange={handleModelSelect}
            >
              <option value="">Selecionar modelo</option>
              {models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.type}
                </option>
              ))}
            </select>
            {editingModelId && (
              <p className="text-xs text-muted-foreground">
                Editando modelo existente. Novas marcações serão salvas no mesmo modelo.
              </p>
            )}
          </div>
        </div>

        <div className="sticky top-0 z-10 bg-background/90 backdrop-blur border border-border rounded-lg p-3 mb-3">
          <div className="flex flex-wrap gap-2 items-center">
            {FIELD_OPTIONS.map((field) => (
              <Tooltip key={field.key}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => handleFieldSelect(field.key)}
                    className={`px-3 py-2 rounded-md border text-sm font-medium transition ${
                      activeField === field.key
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-foreground border-border hover:border-primary'
                    }`}
                  >
                    {field.label}
                  </button>
                </TooltipTrigger>
                <TooltipContent>{field.example}</TooltipContent>
              </Tooltip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <Button onClick={handleConfirm} className="gap-2 bg-primary text-primary-foreground">
              <CheckCircle2 className="h-4 w-4" />
              Confirmar
            </Button>
            <Button variant="outline" onClick={handleUndo} className="gap-2" disabled={!canUndo}>
              <Undo2 className="h-4 w-4" />
              Voltar
            </Button>
            <Button variant="outline" onClick={handleCancel} className="gap-2">
              <XCircle className="h-4 w-4" />
              Cancelar
            </Button>
            {activeFieldMeta && (
              <span className="text-xs text-muted-foreground ml-2">
                Modo de marcação: {activeFieldMeta.label}. Sublinhe o texto para inserir o marcador.
              </span>
            )}
            {!activeFieldMeta && (
              <span className="text-xs text-muted-foreground ml-2">
                Confirme sem selecionar um campo para salvar o modelo.
              </span>
            )}
          </div>
        </div>

        <div className="email-preview-card mb-10">
          <div className="email-preview-header">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">Prévia do Documento</p>
              <p className="text-xs text-muted-foreground">
                {activeField ? 'Selecione e sublinhe o texto para marcar.' : 'Selecione um campo acima para começar.'}
              </p>
            </div>
          </div>
          <div className="p-4 bg-secondary/30 max-h-[640px] overflow-y-auto">
            <div
              ref={contentRef}
              className={`document-page !my-0 !shadow-sm template-document ${activeField ? 'template-selecting' : ''}`}
              onMouseUp={handleUnderline}
              dangerouslySetInnerHTML={{
                __html:
                  docHtml ||
                  '<p style="text-align:center; color:#666;">Envie um arquivo .docx para visualizar o conteúdo.</p>',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelNew;
