import { useState, useRef } from 'react';
import { FileText, Table } from 'lucide-react';

interface FileDropZoneProps {
  accept: string;
  label: string;
  icon: 'pdf' | 'excel';
}

const FileDropZone = ({ accept, label, icon }: FileDropZoneProps) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setFileName(file.name);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const Icon = icon === 'pdf' ? FileText : Table;

  return (
    <div
      className={`file-drop-zone ${dragging ? 'dragging' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />
      <Icon className="mx-auto h-10 w-10 text-muted-foreground mb-3" />
      {fileName ? (
        <p className="text-sm font-medium text-foreground">{fileName}</p>
      ) : (
        <>
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground mt-1">Arraste ou clique para selecionar</p>
        </>
      )}
    </div>
  );
};

export default FileDropZone;
