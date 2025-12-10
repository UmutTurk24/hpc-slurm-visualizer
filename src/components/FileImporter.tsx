import React, { useRef, useState } from 'react';
import { parseSlurmData } from '../utils/parser';
import { ParseResult } from '../types';

interface FileImporterProps {
  onImport: (result: ParseResult) => void;
}

export const FileImporter: React.FC<FileImporterProps> = ({ onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [showPasteArea, setShowPasteArea] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPasteText(''); // Clear paste area when file is selected
    }
  };

  const handleImport = async () => {
    setIsImporting(true);
    
    try {
      let rawText = '';
      
      if (showPasteArea && pasteText.trim()) {
        rawText = pasteText;
      } else if (selectedFile) {
        rawText = await selectedFile.text();
      } else {
        alert('Please select a file or paste data');
        setIsImporting(false);
        return;
      }

      const result = parseSlurmData(rawText);
      onImport(result);
      
      // Reset form
      setSelectedFile(null);
      setPasteText('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      alert(`Error importing data: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsImporting(false);
    }
  };

  const sampleData = `308915|GENLAB:Jupyter|student1@example.edu|RUNNING|16|32G
308916|GENLAB:Jupyter|student2@example.edu|RUNNING|16|32G
308917|PUB:Jupyter|student5@example.edu|RUNNING|2|2G`;

  const handleLoadSample = () => {
    setPasteText(sampleData);
    setShowPasteArea(true);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="file-importer">
      <div className="importer-header">
        <h2>Import SLURM Job Data</h2>
        <p className="subtitle">
          Upload a file or paste raw data in the format: JobID|JobName|User|State|ReqCPUS|ReqMem
        </p>
      </div>

      <div className="import-controls">
        <div className="file-input-group">
          <label htmlFor="file-input" className="file-label">
            Select SLURM Export File
          </label>
          <input
            id="file-input"
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv,text/plain"
            onChange={handleFileSelect}
            className="file-input"
            aria-label="Select SLURM export file"
          />
          {selectedFile && (
            <div className="file-info">
              <span className="file-name">{selectedFile.name}</span>
              <span className="file-size">({(selectedFile.size / 1024).toFixed(2)} KB)</span>
            </div>
          )}
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <div className="paste-area-group">
          <button
            type="button"
            onClick={() => setShowPasteArea(!showPasteArea)}
            className="toggle-paste-btn"
          >
            {showPasteArea ? 'Hide' : 'Show'} Paste Area
          </button>
          {showPasteArea && (
            <textarea
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste SLURM data here (one job per line)..."
              className="paste-textarea"
              rows={6}
            />
          )}
        </div>

        <div className="sample-data-group">
          <button
            type="button"
            onClick={handleLoadSample}
            className="sample-btn"
          >
            Load Sample Data
          </button>
        </div>

        <button
          onClick={handleImport}
          disabled={isImporting || (!selectedFile && !pasteText.trim())}
          className="import-btn"
        >
          {isImporting ? 'Importing...' : 'Import Data'}
        </button>
      </div>
    </div>
  );
};

