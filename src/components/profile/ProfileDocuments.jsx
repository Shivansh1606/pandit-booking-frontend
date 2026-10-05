/* eslint-disable react/prop-types */
import { useState } from "react";
import { Download, FileText, Trash2 } from "lucide-react";
import { deletePanditDocument, downloadPanditDocument, uploadPanditDocument } from "@/services/panditService";
import { downloadBlob, validateUploadFile } from "@/components/shared/formUtils";
import { Feedback } from "@/components/shared/AppPage";

export default function ProfileDocuments({ documents, onDocumentsChanged, setNotice }) {
  const [documentType, setDocumentType] = useState("identity");
  const [identityKind, setIdentityKind] = useState("masked_aadhaar");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const handleUpload = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fileError = validateUploadFile(file);
    if (fileError) { setError(fileError); return; }
    setBusy("upload"); setError("");
    try {
      await uploadPanditDocument({ documentType, identityProofKind: documentType === "identity" ? identityKind : "", file });
      form.reset(); setFile(null);
      await onDocumentsChanged();
      setNotice({ type: "success", message: "Document uploaded. Your profile may require another review." });
    } catch (uploadError) { setError(uploadError.message || "The document could not be uploaded."); }
    finally { setBusy(""); }
  };
  const handleDownload = async (item) => {
    setBusy(item.id); setError("");
    try { downloadBlob(await downloadPanditDocument(item), item.original_name); }
    catch (downloadError) { setError(downloadError.message || "Download failed. Please try again."); }
    finally { setBusy(""); }
  };
  const handleDelete = async (item) => {
    if (!window.confirm(`Remove "${item.original_name}"? Removing a document may return your profile to pending review.`)) return;
    setBusy(item.id); setError("");
    try { await deletePanditDocument(item.id); await onDocumentsChanged(); setNotice({ type: "success", message: "Document removed. Check your updated review status." }); }
    catch (deleteError) { setError(deleteError.message || "The document could not be removed."); }
    finally { setBusy(""); }
  };
  return (
    <div className="flow-stack">
      {error && <Feedback type="error" title="Document action unsuccessful">{error}</Feedback>}
      <div className="flow-two-column">
        <section className="flow-card flow-form">
          <h2>Verification documents</h2><p className="flow-card-description">PDF, JPG or PNG, up to 5 MB. Use a masked copy if submitting Aadhaar. Documents are not part of your public profile.</p>
          <form onSubmit={handleUpload} className="flow-stack">
            <label className="flow-field" htmlFor="profile-document-type">Document category<select id="profile-document-type" value={documentType} onChange={(event) => setDocumentType(event.target.value)} disabled={Boolean(busy)}><option value="identity">Identity proof</option><option value="address">Address proof</option><option value="qualification">Qualification certificate</option></select></label>
            {documentType === "identity" && <label className="flow-field" htmlFor="profile-identity-kind">Identity proof type<select id="profile-identity-kind" value={identityKind} onChange={(event) => setIdentityKind(event.target.value)} disabled={Boolean(busy)}><option value="masked_aadhaar">Masked Aadhaar</option><option value="voter_id">Voter ID</option><option value="driving_licence">Driving licence</option><option value="passport">Passport</option><option value="other">Other government ID</option></select></label>}
            <label className="flow-field" htmlFor="profile-document-file">Choose document<input id="profile-document-file" type="file" accept=".pdf,.jpg,.jpeg,.png" required disabled={Boolean(busy)} onChange={(event) => { setFile(event.target.files?.[0] || null); setError(""); }} /></label>
            <button className="flow-button" type="submit" disabled={Boolean(busy) || !file}>{busy === "upload" ? "Uploading document…" : "Upload for review"}</button>
          </form>
        </section>
        <section className="flow-card">
          <h2>Your uploaded documents</h2><p className="flow-card-description">Follow the review of each file. Replacing identity proof or removing a document can return your profile to review.</p>
          <div className="document-list">
            {documents.length ? documents.map((item) => <article key={item.id} className="document-item">
              <div className="document-item__title"><FileText size={21} aria-hidden="true" /><div><strong>{item.original_name}</strong><small>{item.document_type_display || item.document_type} · {Math.ceil((item.file_size || 0) / 1024)} KB</small><small>{item.verification_status === "verified" ? "Approved" : item.verification_status === "rejected" ? "Updates needed" : "Pending review"}</small></div></div>
              {item.review_note && <p className="document-review-note">{item.review_note}</p>}
              <div className="document-item__actions"><button type="button" disabled={Boolean(busy)} onClick={() => handleDownload(item)} aria-label={`Download ${item.original_name}`}><Download size={16} aria-hidden="true" />Download</button><button type="button" disabled={Boolean(busy)} onClick={() => handleDelete(item)} aria-label={`Remove ${item.original_name}`}><Trash2 size={16} aria-hidden="true" />Remove</button></div>
            </article>) : <Feedback title="No documents uploaded yet">Add your identity proof to complete the verification requirements.</Feedback>}
          </div>
        </section>
      </div>
    </div>
  );
}
