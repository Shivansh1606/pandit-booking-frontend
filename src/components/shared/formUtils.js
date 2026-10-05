export function getInitials(name = "") {
  return String(name).trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "HK";
}

export function validateUploadFile(file) {
  if (!file) return "Please choose a document.";
  if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) return "Choose a PDF, JPG or PNG file.";
  if (file.size > 5 * 1024 * 1024) return "Your document must be 5 MB or smaller.";
  if (!file.size) return "The selected file is empty. Please choose another file.";
  return "";
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Keep the object URL alive long enough for WebView download handlers.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
