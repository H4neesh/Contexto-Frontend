import { useState } from "react";

export default function UploadPanel() {
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadStatus("Uploading...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setUploadStatus(data.message || "Done!");
    } catch {
      setUploadStatus("Upload failed. Check the backend.");
    }
  };

  return (
    <div className="upload-panel">
      <h3>Upload Documents</h3>
      <p>Lesson plans, curricula, assessments (PDF or DOCX)</p>
      <input
        type="file"
        accept=".pdf,.docx"
        onChange={handleFileChange}
      />
      {uploadStatus && <p className="status">{uploadStatus}</p>}
    </div>
  );
}
