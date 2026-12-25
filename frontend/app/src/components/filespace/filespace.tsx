import { useId, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import './filespace.css';

type FileKind = 'md' | 'pdf';

type StoredFile = {
  id: string;
  name: string;
  size: number;
  kind: FileKind;
};

function getFileKind(name: string): FileKind | null {
  const extension = name.split('.').pop()?.toLowerCase();
  if (extension === 'md' || extension === 'pdf') {
    return extension;
  }
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileSpace() {
  const inputId = useId();
  const [files, setFiles] = useState<StoredFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addFiles = (incoming: FileList | File[]) => {
    const accepted: StoredFile[] = [];
    const rejected: string[] = [];

    Array.from(incoming).forEach((file) => {
      const kind = getFileKind(file.name);
      if (!kind) {
        rejected.push(file.name);
        return;
      }

      accepted.push({
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        kind,
      });

      // TODO: Backend integration (Gin API) – upload file
      // const formData = new FormData();
      // formData.append('file', file);
      // await fetch('/api/files', {
      //   method: 'POST',
      //   body: formData,
      // });
    });

    if (accepted.length > 0) {
      setFiles((previous) => [...previous, ...accepted]);
    }

    if (rejected.length > 0) {
      setError(
        `Unsupported: ${rejected.join(', ')}. Only .md and .pdf files are allowed.`,
      );
    } else {
      setError(null);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(event.target.files);
    }
    // Reset so the same file can be selected again.
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length > 0) {
      addFiles(event.dataTransfer.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles((previous) => previous.filter((file) => file.id !== id));
    // TODO: Backend integration (Gin API) – delete file
    // await fetch(`/api/files/${id}`, { method: 'DELETE' });
  };

  return (
    <section className="filespace-page" id="filespace" aria-labelledby="filespace-title">
      <header className="filespace-header">
        <div>
          <h1 className="filespace-title" id="filespace-title">
            Filespace
          </h1>
          <p className="filespace-subtitle">
            Markdown and PDF documents for your knowledge base.
          </p>
        </div>
        <span className="filespace-count">
          {files.length} {files.length === 1 ? 'file' : 'files'}
        </span>
      </header>

      <div
        className={`dropzone${isDragging ? ' is-dragging' : ''}`}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="dropzone-main">
          <span className="dropzone-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16.5v1.75A1.75 1.75 0 005.75 20h12.5A1.75 1.75 0 0020 18.25V16.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="dropzone-copy">
            <p className="dropzone-title">Drag files here</p>
            <p className="dropzone-text">Supports .md and .pdf</p>
          </div>
        </div>

        <label htmlFor={inputId} className="dropzone-button">
          Choose files
        </label>
        <input
          id={inputId}
          className="dropzone-input"
          type="file"
          accept=".md,.pdf,text/markdown,application/pdf"
          multiple
          onChange={handleInputChange}
        />
      </div>

      {error && (
        <p className="filespace-error" role="alert">
          {error}
        </p>
      )}

      <div className="files-panel">
        {files.length === 0 ? (
          <div className="files-empty">
            <span className="files-empty-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 3.75h6.25L17.75 8.5v10.75A1.75 1.75 0 0116 21H7a1.75 1.75 0 01-1.75-1.75V5.5A1.75 1.75 0 017 3.75z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 3.75V8.5h4.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="files-empty-title">No files yet</p>
            <p className="files-empty-text">
              Upload Markdown or PDF files to get your knowledge base started.
            </p>
          </div>
        ) : (
          <div className="files-table-wrap">
            <table className="files-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Size</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {files.map((file) => (
                  <tr key={file.id}>
                    <td>
                      <div className="file-cell">
                        <span
                          className={`file-badge file-badge--${file.kind}`}
                          aria-hidden="true"
                        >
                          {file.kind.toUpperCase()}
                        </span>
                        <span className="file-name" title={file.name}>
                          {file.name}
                        </span>
                      </div>
                    </td>
                    <td>{file.kind === 'md' ? 'Markdown' : 'PDF'}</td>
                    <td>{formatFileSize(file.size)}</td>
                    <td>
                      <span className="file-status">
                        <span className="file-status-dot" aria-hidden="true" />
                        Ready
                      </span>
                    </td>
                    <td className="file-actions">
                      <button
                        type="button"
                        className="file-remove"
                        onClick={() => removeFile(file.id)}
                        aria-label={`Remove ${file.name}`}
                        title="Remove"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default FileSpace;
