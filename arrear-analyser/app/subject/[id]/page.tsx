"use client";

import { use, useEffect, useState } from "react";
import { Bot, Loader2, BrainCircuit, CheckCircle2 } from "lucide-react";

interface Topic {
  id: number;
  title: string;
  probability: number;
}

function getProbabilityColor(probability: number): string {
  if (probability >= 90) return "bg-green-100 text-green-800 border-green-200";
  if (probability >= 75) return "bg-yellow-100 text-yellow-800 border-yellow-200";
  return "bg-red-100 text-red-800 border-red-200";
}

export default function SubjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    async function fetchAnalysis() {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subjectId: id }),
        });
        const data = await response.json();
        setTopics(data.topics);
      } catch (error) {
        console.error("Failed to fetch analysis:", error);
      } finally {
        setIsAnalyzing(false);
      }
    }

    fetchAnalysis();
  }, [id]);

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white px-4">
        <div className="flex flex-col items-center gap-6 max-w-md text-center">
          <div className="relative">
            <Bot className="w-16 h-16 text-indigo-400" />
            <Loader2 className="w-8 h-8 text-indigo-300 animate-spin absolute -bottom-2 -right-2" />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white">
            AI Analysis in Progress
          </h1>

          <div className="flex flex-col gap-3 w-full">
            <p className="animate-pulse text-slate-300 text-sm font-medium">
              🔍 LLM Agent analyzing past 5 years of Sastra question papers...
            </p>
            <p
              className="animate-pulse text-slate-400 text-sm"
              style={{ animationDelay: "0.5s" }}
            >
              📚 Cross-referencing with current syllabus...
            </p>
            <p
              className="animate-pulse text-slate-500 text-sm"
              style={{ animationDelay: "1s" }}
            >
              🧠 Calculating topic probability scores...
            </p>
          </div>

          <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden mt-2">
            <div className="bg-indigo-500 h-full rounded-full animate-pulse w-3/4" />
          </div>

          <p className="text-xs text-slate-500">Subject ID: {id}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <BrainCircuit className="w-8 h-8 text-indigo-400" />
          <h1 className="text-3xl font-bold tracking-tight">
            AI Prediction Results
          </h1>
        </div>
        <p className="text-slate-400 mb-8 ml-11">
          Subject ID:{" "}
          <span className="font-mono text-indigo-300">{id}</span> &mdash; Based
          on 5 years of Sastra question papers
        </p>

        <div className="flex flex-col gap-4">
          {topics.map((topic, index) => (
            <div
              key={topic.id}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-5 flex items-start justify-between gap-4 shadow-lg hover:border-indigo-500 hover:shadow-indigo-900/40 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                <span className="text-slate-500 font-mono text-sm mt-1 w-5 shrink-0">
                  {index + 1}.
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <h2 className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      {topic.title}
                    </h2>
                  </div>
                  <p className="text-slate-400 text-sm ml-6">
                    High likelihood based on recurring patterns
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getProbabilityColor(
                  topic.probability
                )}`}
              >
                {topic.probability}% likely
              </span>
            </div>
          ))}
        </div>

        {topics.length === 0 && (
          <div className="text-center text-slate-500 mt-16">
            No predictions available for this subject.
          </div>
        )}
      </div>
    </div>
  );
}
