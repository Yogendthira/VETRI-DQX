import { useState } from "react";
import { Upload, FileSpreadsheet, Loader2, CheckCircle } from "lucide-react";
import { uploadCSV } from "../services/api";
import { useTheme } from "../context/ThemeContext";

export default function UploadCard({ setReport }) {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [success, setSuccess] = useState(false);
    const { getColors } = useTheme();
    const colors = getColors();

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        setSuccess(false);

        try {
            const res = await uploadCSV(file);
            setReport(res.data);
            setSuccess(true);
        } catch (err) {
            alert(err.response?.data?.detail || "Upload failed. Please try again.");
        }
        setLoading(false);
    };

    return (
        <div
            className="rounded-3xl shadow-2xl p-8 transition-colors duration-500"
            style={{
                backgroundColor: colors.cardBg,
                border: `1px solid ${colors.border}`,
            }}
        >
            <div className="flex items-center gap-3 mb-6">
                <div
                    className="p-3 rounded-2xl"
                    style={{
                        background: `linear-gradient(135deg, ${colors.accent1}, ${colors.accent2})`,
                    }}
                >
                    <Upload className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                        Upload Dataset
                    </h2>
                    <p className="text-sm" style={{ color: colors.textSecondary }}>
                        CSV files only
                    </p>
                </div>
            </div>

            <div
                className="relative border-2 border-dashed rounded-2xl p-10 transition-all duration-300"
                style={{
                    borderColor: dragActive
                        ? colors.accent1
                        : file
                            ? colors.accent1
                            : colors.border,
                    backgroundColor: dragActive
                        ? `${colors.accent1}20`
                        : file
                            ? `${colors.accent1}10`
                            : "transparent",
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    accept=".csv"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="flex flex-col items-center gap-4">
                    {file ? (
                        <>
                            <div
                                className="p-4 rounded-full"
                                style={{ backgroundColor: `${colors.accent1}20` }}
                            >
                                <FileSpreadsheet className="w-10 h-10" style={{ color: colors.accent1 }} />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold" style={{ color: colors.textPrimary }}>
                                    {file.name}
                                </p>
                                <p className="text-sm" style={{ color: colors.textSecondary }}>
                                    {(file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <div
                                className="p-4 rounded-full"
                                style={{ backgroundColor: colors.secondary }}
                            >
                                <Upload className="w-10 h-10" style={{ color: colors.textSecondary }} />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold" style={{ color: colors.textPrimary }}>
                                    Drag & drop your CSV file here
                                </p>
                                <p className="text-sm" style={{ color: colors.textSecondary }}>
                                    or click to browse
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <button
                onClick={handleUpload}
                disabled={!file || loading}
                className="mt-6 w-full py-4 px-6 rounded-2xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3"
                style={{
                    background:
                        !file || loading
                            ? colors.secondary
                            : `linear-gradient(135deg, ${colors.accent1}, ${colors.accent2})`,
                    cursor: !file || loading ? "not-allowed" : "pointer",
                    opacity: !file || loading ? 0.6 : 1,
                }}
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing with AI...
                    </>
                ) : success ? (
                    <>
                        <CheckCircle className="w-5 h-5" />
                        Cleaned Successfully!
                    </>
                ) : (
                    <>
                        <Upload className="w-5 h-5" />
                        Upload & Clean Data
                    </>
                )}
            </button>
        </div>
    );
}
