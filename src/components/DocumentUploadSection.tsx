import React, { useRef, useState } from 'react';
import { Upload, FileText, CheckCircle2, Trash2, AlertCircle, File, Eye } from 'lucide-react';
import { UploadedDoc } from '../types';

interface DocumentUploadSectionProps {
  documents: UploadedDoc[];
  onAddDocument: (doc: UploadedDoc) => void;
  onRemoveDocument: (id: string) => void;
}

export const DocumentUploadSection: React.FC<DocumentUploadSectionProps> = ({
  documents,
  onAddDocument,
  onRemoveDocument,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<UploadedDoc['category']>('marksheet');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const newDoc: UploadedDoc = {
        id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: event.target?.result as string,
        category: selectedCategory,
      };
      onAddDocument(newDoc);
    };
    reader.readAsDataURL(file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getCategoryLabel = (cat: UploadedDoc['category']) => {
    switch (cat) {
      case 'marksheet':
        return 'Academic Marksheet / Transcript';
      case 'id_proof':
        return 'Government ID / Passport';
      case 'certificate':
        return 'Transfer / Migration Certificate';
      default:
        return 'Supporting Document';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <label className="block text-sm font-semibold text-slate-800">
            Academic Documents & ID Proofs (Optional)
          </label>
          <p className="text-xs text-slate-500">
            Attach transcripts, marksheets, or government IDs to fast-track verification.
          </p>
        </div>
        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
          {documents.length} File{documents.length === 1 ? '' : 's'} Attached
        </span>
      </div>

      {/* Category selector & Upload Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Document Type:</span>
          {(
            [
              { id: 'marksheet', label: 'Marksheet' },
              { id: 'id_proof', label: 'Govt ID Proof' },
              { id: 'certificate', label: 'Transfer Cert' },
              { id: 'other', label: 'Other Document' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-3.5 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-600 bg-blue-50/80 scale-[1.01]'
              : 'border-slate-300 hover:border-blue-400 bg-white'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700">
            <Upload className="w-4 h-4 text-blue-600" />
            <span>Upload {getCategoryLabel(selectedCategory)}</span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-0.5">
            Click to choose or drag & drop (PDF, PNG, JPG up to 10MB)
          </span>
        </div>
      </div>

      {/* List of uploaded files */}
      {documents.length > 0 && (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl text-xs shadow-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-semibold text-slate-800 truncate block max-w-xs sm:max-w-sm">
                    {doc.name}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="text-blue-600 font-medium">{getCategoryLabel(doc.category)}</span>
                    <span>•</span>
                    <span>{formatFileSize(doc.size)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Attached</span>
                </span>

                <button
                  type="button"
                  onClick={() => onRemoveDocument(doc.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title="Remove document"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
