"use client";

import { useState, useRef } from "react";
import { Upload, FileText, X, CheckCircle, Sprout, Droplets, Activity } from "lucide-react";
import axios from "axios";
import { cn } from "@/lib/utils";

export default function Home() {
    const [region, setRegion] = useState("Bengaluru Urban");
    const [acres, setAcres] = useState<string>("5");
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [dragActive, setDragActive] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (uploadedFile: File) => {
        const validTypes = [
            "image/jpeg", "image/png", "image/webp", "image/heic", "image/tiff",
            "application/pdf"
        ];

        if (!validTypes.includes(uploadedFile.type)) {
            alert("Invalid file type. Please upload an Image or PDF.");
            return;
        }

        if (uploadedFile.size > 200 * 1024 * 1024) {
            alert("File too large. Max 200MB.");
            return;
        }

        setFile(uploadedFile);
    };

    const handlePredict = async () => {
        if (!file) {
            alert("Please upload a soil image or report.");
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append("region", region);
        formData.append("acres", acres);
        formData.append("file", file);

        try {
            // Using 127.0.0.1 is often more reliable on Windows than localhost
            const response = await axios.post("http://127.0.0.1:8001/predict", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setResult(response.data);
        } catch (error: any) {
            console.error("Error predicting:", error);
            const msg = error.response?.data?.detail || error.message || "Unknown error";
            alert(`Failed to connect to backend: ${msg}. \n\nCheck if the backend terminal is open and says 'Application startup complete'.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                        OrganicCropAdvisor — Demo
                    </h1>
                    <p className="text-gray-400 mt-2">Gigifying Farming & Sustainable Agriculture</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column: Inputs */}
                    <div className="space-y-6 bg-[#111] p-6 rounded-2xl border border-gray-800 shadow-xl">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Region (Karnataka)</label>
                            <select
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                            >
                                <option>Bengaluru Urban</option>
                                <option>Mysuru</option>
                                <option>Hassan</option>
                                <option>Mandya</option>
                                <option>Shimoga</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Acres of Land</label>
                            <input
                                type="number"
                                value={acres}
                                onChange={(e) => setAcres(e.target.value)}
                                className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                            />
                        </div>

                        {/* File Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Upload Soil Image or Lab Report (PDF)</label>
                            <div
                                className={cn(
                                    "relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
                                    dragActive ? "border-orange-500 bg-orange-500/10" : "border-gray-700 hover:border-gray-500 bg-[#1a1a1a]"
                                )}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    className="hidden"
                                    accept="image/*,.pdf"
                                    onChange={handleChange}
                                />

                                {!file ? (
                                    <div className="flex flex-col items-center gap-3">
                                        <Upload className="w-10 h-10 text-gray-400" />
                                        <p className="text-sm text-gray-400">
                                            Drag & drop or <span className="text-orange-500 font-semibold">browse</span>
                                        </p>
                                        <p className="text-xs text-gray-500">JPG, PNG, PDF (Max 200MB)</p>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between bg-[#222] p-3 rounded-lg border border-gray-700">
                                        <div className="flex items-center gap-3">
                                            {file.type.includes("pdf") ? (
                                                <FileText className="w-8 h-8 text-red-400" />
                                            ) : (
                                                <img
                                                    src={URL.createObjectURL(file)}
                                                    alt="preview"
                                                    className="w-10 h-10 object-cover rounded-md"
                                                />
                                            )}
                                            <div className="text-left">
                                                <p className="text-sm font-medium text-white truncate max-w-[150px]">{file.name}</p>
                                                <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                            className="p-1 hover:bg-gray-700 rounded-full transition-colors"
                                        >
                                            <X className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <button
                            onClick={handlePredict}
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Analyzing Soil Data..." : "Predict & Recommend"}
                        </button>
                    </div>

                    {/* Right Column: Results */}
                    <div className="space-y-6">
                        {!result ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl p-12 bg-[#111]">
                                <Sprout className="w-16 h-16 mb-4 opacity-20" />
                                <p>Results will appear here after prediction</p>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

                                {/* Recommended Crop */}
                                <div className="bg-[#111] border border-green-900/50 rounded-2xl p-6 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full"></div>
                                    <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                                        <Sprout className="w-5 h-5" /> Recommended Crop
                                    </h3>
                                    <div className="flex items-end gap-4">
                                        <h2 className="text-4xl font-bold text-white">{result.recommended_crop.crop}</h2>
                                        <span className="text-sm text-gray-400 mb-2">({result.recommended_crop.yield_range})</span>
                                    </div>
                                    <p className="text-gray-400 mt-2 text-sm">{result.recommended_crop.reason}</p>
                                </div>

                                {/* Yield Predictions */}
                                <div className="bg-[#111] border border-gray-800 rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                                        <Activity className="w-5 h-5" /> Yield Estimates
                                    </h3>
                                    <div className="space-y-3">
                                        {result.yield_prediction.top_crops.map((crop: any, idx: number) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg">
                                                <span className="font-medium">{crop.crop}</span>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-gray-400 text-sm">{crop.yield}</span>
                                                    <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-blue-500"
                                                            style={{ width: `${crop.confidence * 100}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Fertilizers */}
                                <div className="bg-[#111] border border-gray-800 rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-yellow-400 mb-4 flex items-center gap-2">
                                        <Droplets className="w-5 h-5" /> Organic Fertilizers
                                    </h3>
                                    <div className="grid gap-3">
                                        {result.fertilizers.map((fert: any, idx: number) => (
                                            <div key={idx} className="p-3 bg-[#1a1a1a] rounded-lg border-l-4 border-yellow-500">
                                                <div className="flex justify-between items-start">
                                                    <span className="font-bold text-white">{fert.name}</span>
                                                    <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded">{fert.quantity}</span>
                                                </div>
                                                <p className="text-xs text-gray-400 mt-1">{fert.schedule}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Micro-Gigs */}
                                <div className="bg-[#111] border border-purple-900/50 rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-purple-400 mb-4 flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5" /> Available Micro-Gigs
                                    </h3>
                                    <div className="space-y-3">
                                        {result.micro_gigs.map((gig: any, idx: number) => (
                                            <div key={idx} className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl hover:bg-[#222] transition-colors cursor-pointer group">
                                                <div>
                                                    <h4 className="font-medium text-white group-hover:text-purple-400 transition-colors">{gig.title}</h4>
                                                    <p className="text-xs text-gray-500">{gig.description}</p>
                                                </div>
                                                <div className="text-right">
                                                    <span className="block text-lg font-bold text-green-400">₹{gig.reward}</span>
                                                    <span className="text-xs text-gray-600">Reward</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>
                </div>
            </div >
        </main >
    );
}
