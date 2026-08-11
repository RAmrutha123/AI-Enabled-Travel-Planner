import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DocumentCard from '../components/DocumentCard';
import Modal from '../components/Modal';
import { FileText, Plus, Upload, AlertCircle, FileCheck, CheckCircle2, QrCode, Download } from 'lucide-react';

export default function TravelDocuments() {
  const { documents, uploadDocument, deleteDocument } = useAuth();
  
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState('Flight Ticket');
  const [docDestination, setDocDestination] = useState('Oslo');

  // Viewer Modal states
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!docTitle) {
      alert('Please enter a document name.');
      return;
    }
    uploadDocument(docTitle, docType, docDestination);
    setDocTitle('');
    setShowUploadForm(false);
    alert('Document uploaded successfully to secured cloud storage!');
  };

  // Requirement #7: Show PDF/Voucher Details Modal
  const handleView = (doc) => {
    setSelectedDoc(doc);
    setIsViewerOpen(true);
  };

  // Requirement #7: Download Ticket text block
  const handleDownload = (doc) => {
    let content = `==================================================\n`;
    content += `SECURE TRAVEL PLANNER VOUCHER: ${doc.title.toUpperCase()}\n`;
    content += `==================================================\n`;
    content += `Document ID: ${doc.id}\n`;
    content += `Document Type: ${doc.type}\n`;
    content += `Destination: ${doc.destination}\n`;
    content += `Sync Date: ${doc.date}\n`;
    content += `Security Status: ${doc.status}\n`;
    content += `File Size Reference: ${doc.size}\n\n`;
    content += `--------------------------------------------------\n`;
    content += `This is an official encrypted digital travel document compiled\n`;
    content += `by Destify AI Travel Planner. Please present this document\n`;
    content += `at check-in portals or customs control gates.\n`;
    content += `==================================================\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.title.replace(/\s+/g, '_')}_Voucher.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-fade-in text-xs font-semibold select-none">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-violet-400" />
            <span>Travel Document Vault</span>
          </h2>
          <p className="text-slate-400 text-[11px] font-semibold mt-1">
            Secure cloud repository for flight vouchers, lodging receipts, passports, and coverage policies
          </p>
        </div>

        <button
          onClick={() => setShowUploadForm(!showUploadForm)}
          className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-2xl shadow-xl shadow-violet-500/25 active:scale-95 transition-all text-xs flex items-center gap-1.5"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Upload File</span>
        </button>
      </div>

      {/* Upload Form Box */}
      {showUploadForm && (
        <form 
          onSubmit={handleUploadSubmit}
          className="bg-slate-900 border border-white/10 p-5 rounded-3xl flex flex-col gap-4 animate-scale-in"
        >
          <h3 className="text-white text-sm font-black uppercase tracking-wider">Secure Document Upload</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Document Title</label>
              <input
                type="text"
                placeholder="e.g. Boarding Pass SK804"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Document Type</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none focus:border-violet-500"
              >
                <option value="Flight Ticket">Flight Ticket</option>
                <option value="Accommodation Voucher">Accommodation Voucher</option>
                <option value="Insurance Policy">Insurance Policy</option>
                <option value="Passport Copy">Passport Copy</option>
                <option value="Other Receipt">Other Receipt</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 font-bold">Trip / Destination</label>
              <input
                type="text"
                placeholder="e.g. Oslo"
                value={docDestination}
                onChange={(e) => setDocDestination(e.target.value)}
                className="px-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white font-semibold focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-white/5 pt-4 mt-1">
            <button
              type="button"
              onClick={() => setShowUploadForm(false)}
              className="px-4.5 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-300 font-bold border border-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold rounded-xl shadow-lg"
            >
              <span>Submit Secure Upload</span>
            </button>
          </div>
        </form>
      )}

      {/* Security alert info */}
      <div className="bg-slate-900/40 border border-white/5 p-4 rounded-2xl flex items-center gap-3.5">
        <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0" />
        <p className="text-slate-400 text-[11px] leading-relaxed font-semibold">
          Your document assets are protected with AES-256 encryption keys synced to your authentication profiles. Only authenticated devices can view the keys.
        </p>
      </div>

      {/* Document cards list */}
      <div className="flex flex-col gap-3.5">
        {documents.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/40 border border-dashed border-white/10 rounded-3xl text-slate-500">
            No secure documents uploaded yet.
          </div>
        ) : (
          documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              document={doc}
              onView={handleView}
              onDownload={handleDownload}
              onDelete={deleteDocument}
            />
          ))
        )}
      </div>

      {/* Requirement #7: Document Visualizer Modal */}
      {selectedDoc && (
        <Modal
          isOpen={isViewerOpen}
          onClose={() => setIsViewerOpen(false)}
          title={`Secure Document Reader`}
        >
          <div className="flex flex-col gap-5 text-xs font-semibold text-left select-none">
            
            {/* Ticket Header Graphic */}
            <div className="p-4 bg-gradient-to-r from-violet-900 to-indigo-900/60 rounded-2xl border border-violet-500/25 flex justify-between items-center gap-4">
              <div>
                <span className="text-[9px] bg-cyan-400 text-slate-950 font-black uppercase px-2 py-0.5 rounded">
                  {selectedDoc.type}
                </span>
                <h4 className="text-white text-sm font-black mt-2">{selectedDoc.title}</h4>
              </div>
              <FileCheck className="w-10 h-10 text-cyan-400 shrink-0" />
            </div>

            {/* Document Details grid */}
            <div className="grid grid-cols-2 gap-4 bg-slate-950/40 p-4 rounded-2xl border border-white/5 text-[11px]">
              <div>
                <span className="text-slate-500 block font-bold uppercase text-[9px] mb-0.5">Owner</span>
                <span className="text-slate-200 font-extrabold">Akshata C P</span>
              </div>
              <div>
                <span className="text-slate-500 block font-bold uppercase text-[9px] mb-0.5">Destination</span>
                <span className="text-slate-200 font-extrabold">{selectedDoc.destination}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-bold uppercase text-[9px] mb-0.5">Sync Date</span>
                <span className="text-slate-200 font-extrabold">{selectedDoc.date}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-bold uppercase text-[9px] mb-0.5">Encryption Key status</span>
                <span className="text-emerald-400 font-black uppercase text-[10px] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {selectedDoc.status}
                </span>
              </div>
            </div>

            {/* Simulated QR Code check-in barcode */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
              <QrCode className="w-16 h-16 text-slate-300 shrink-0" />
              <div className="leading-relaxed">
                <span className="text-slate-100 font-extrabold block">Bar Code Check-in Verification</span>
                <p className="text-slate-400 text-[10px] font-semibold mt-1">
                  Scan this code at security checkpoints or entry lounges. Valid for flights, hotel check-ins, or museum tickets.
                </p>
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex gap-2 border-t border-white/5 pt-4 mt-1">
              <button
                onClick={() => setIsViewerOpen(false)}
                className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-slate-300 font-bold border border-white/5 text-center"
              >
                Close Viewer
              </button>
              
              <button
                onClick={() => handleDownload(selectedDoc)}
                className="flex-1 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-extrabold rounded-xl shadow-lg flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF copy</span>
              </button>
            </div>

          </div>
        </Modal>
      )}

    </div>
  );
}
