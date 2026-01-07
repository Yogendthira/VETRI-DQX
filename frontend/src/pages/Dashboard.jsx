import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Database, Shield, Zap, FileCheck } from "lucide-react";
import UploadCard from "../components/UploadCard";
import ReportCards from "../components/ReportCards";
import QualityChart from "../components/QualityChart";
import ProfileAvatar from "../components/ProfileAvatar";
import ThemeSelector from "../components/ThemeSelector";
import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";

export default function Dashboard({ setIsAuthenticated }) {
    const [report, setReport] = useState(null);
    const navigate = useNavigate();
    const { getColors, getThemeInfo } = useTheme();
    const { clearUser } = useUser();
    const colors = getColors();
    const themeInfo = getThemeInfo();

    const handleLogout = () => {
        localStorage.removeItem("token");
        clearUser();
        setIsAuthenticated(false);
        navigate("/login");
    };

    return (
        <div
            className="min-h-screen transition-colors duration-500"
            style={{ backgroundColor: colors.primary }}
        >
            {/* Background pattern with logo */}
            <div className="fixed inset-0 opacity-5 pointer-events-none">
                <img src="/logo.jpg" alt="" className="w-full h-full object-cover" />
            </div>

            {/* Header */}
            <header
                className="sticky top-0 z-50 backdrop-blur-xl shadow-sm transition-colors duration-500"
                style={{
                    backgroundColor: `${colors.cardBg}`,
                    borderBottom: `1px solid ${colors.border}`,
                }}
            >
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo - Lion + Text */}
                        <div className="flex items-center gap-3">
                            <img src="/lion.png" alt="VETRI DQX" className="h-10 w-10 object-contain" />
                            <div>
                                <h1
                                    className="text-xl font-bold"
                                    style={{
                                        background: `linear-gradient(to right, ${colors.accent1}, ${colors.accent2})`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    VETRI DQX
                                </h1>
                                <p className="text-xs" style={{ color: colors.textSecondary }}>
                                    Data Quality Xpert
                                </p>
                            </div>
                        </div>

                        {/* Right side controls */}
                        <div className="flex items-center gap-4">
                            <ThemeSelector />

                            <ProfileAvatar
                                size="medium"
                                onClick={() => navigate("/profile")}
                            />

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                                style={{
                                    color: colors.textSecondary,
                                    backgroundColor: colors.cardBg,
                                    border: `1px solid ${colors.border}`,
                                }}
                            >
                                <LogOut className="w-5 h-5" />
                                <span className="font-medium hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 50%, ${colors.primary} 100%)`,
                    }}
                />
                <div className="absolute inset-0 opacity-10">
                    <img src="/logo.jpg" alt="" className="w-full h-full object-cover" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-16">
                    <div className="text-center">
                        <img src="/logo.jpg" alt="VETRI DQX" className="h-24 mx-auto mb-6 object-contain" />
                        <p className="text-xl max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
                            Your Best AI Data Quality Xpert Copilot - Clean, validate, and standardize your B2B datasets
                        </p>
                        <p className="mt-2 text-sm" style={{ color: colors.accent1 }}>
                            Current Theme: {themeInfo.name}
                        </p>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                        {[
                            { icon: Database, title: "Smart Validation", desc: "AI-powered field validation" },
                            { icon: Shield, title: "Duplicate Detection", desc: "Find & merge duplicates" },
                            { icon: Zap, title: "Auto Correction", desc: "Intelligent fixes with confidence" },
                        ].map((feature, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
                                style={{
                                    backgroundColor: colors.cardBg,
                                    border: `1px solid ${colors.border}`,
                                }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                                    style={{
                                        background: `linear-gradient(135deg, ${colors.accent1}, ${colors.accent2})`,
                                    }}
                                >
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold" style={{ color: colors.textPrimary }}>
                                    {feature.title}
                                </h3>
                                <p className="text-sm" style={{ color: colors.textSecondary }}>
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 -mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <div>
                        <UploadCard setReport={setReport} />
                    </div>

                    {/* Instructions */}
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
                                    background: `linear-gradient(135deg, ${colors.accent2}, ${colors.accent1})`,
                                }}
                            >
                                <FileCheck className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                                    How It Works
                                </h2>
                                <p className="text-sm" style={{ color: colors.textSecondary }}>
                                    Simple 3-step process
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { step: "1", title: "Upload CSV", desc: "Upload your B2B dataset with company and contact information" },
                                { step: "2", title: "AI Processing", desc: "Our AI validates, corrects, and normalizes your data" },
                                { step: "3", title: "Get Results", desc: "Download cleaned data with quality score and detailed report" },
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div
                                        className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg"
                                        style={{
                                            background: `linear-gradient(135deg, ${colors.accent1}, ${colors.accent2})`,
                                        }}
                                    >
                                        {item.step}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold" style={{ color: colors.textPrimary }}>
                                            {item.title}
                                        </h3>
                                        <p className="text-sm" style={{ color: colors.textSecondary }}>
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div
                            className="mt-8 p-4 rounded-2xl"
                            style={{
                                backgroundColor: `${colors.accent1}20`,
                                border: `1px solid ${colors.accent1}40`,
                            }}
                        >
                            <p className="text-sm" style={{ color: colors.textPrimary }}>
                                <span style={{ color: colors.accent1, fontWeight: 600 }}>Pro Tip:</span> Use the sample.csv from the backend/data folder to test the system!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                {report && (
                    <div className="mt-8">
                        <ReportCards report={report} />
                        <QualityChart score={report.qa_report.quality_score} />

                        {/* Download Section */}
                        <div
                            className="mt-8 rounded-3xl shadow-2xl p-8 transition-colors duration-500"
                            style={{
                                backgroundColor: colors.cardBg,
                                border: `1px solid ${colors.border}`,
                            }}
                        >
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div>
                                    <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                                        Cleaned Dataset Ready!
                                    </h3>
                                    <p style={{ color: colors.textSecondary }}>
                                        Your data has been processed and cleaned
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm" style={{ color: colors.textSecondary }}>
                                        Output Location
                                    </p>
                                    <p
                                        className="font-mono text-sm px-3 py-1 rounded-lg"
                                        style={{
                                            backgroundColor: colors.secondary,
                                            color: colors.textPrimary,
                                        }}
                                    >
                                        {report.cleaned_file_path}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer
                className="mt-12 transition-colors duration-500"
                style={{
                    backgroundColor: colors.secondary,
                    borderTop: `1px solid ${colors.border}`,
                }}
            >
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex items-center gap-3">
                            <img src="/lion.png" alt="VETRI DQX" className="h-10 w-10 object-contain" />
                            <img src="/logo.jpg" alt="VETRI DQX" className="h-12 object-contain" />
                        </div>
                        <p className="text-sm text-center" style={{ color: colors.textSecondary }}>
                            © 2024 VETRI DQX - Your Best AI Data Quality Xpert Copilot
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
