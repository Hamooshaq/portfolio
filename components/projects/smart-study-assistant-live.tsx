"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Layers3,
  LoaderCircle,
  MessageSquareText,
  Send,
  Sparkles,
  Trash2,
  UploadCloud
} from "lucide-react";
import { LiveDeploymentLauncher } from "@/components/projects/live-deployment-launcher";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { liveDeployments } from "@/config/deployments";
import { smartStudyApiConfig } from "@/config/smart-study-api";
import { cn } from "@/lib/cn";

type ApiBase = { ok: boolean; error?: string };
type PreparedDocument = ApiBase & {
  document_id: string;
  filename: string;
  document_type: "pdf" | "pptx";
  section_count: number;
  chunk_count: number;
  expires_in_seconds: number;
};
type Source = { source_label: string; score: number; excerpt: string };
type AskResult = ApiBase & { answer: string; sources: Source[] };
type Flashcard = { question: string; answer: string; source: string };
type QuizItem = { id: number; question: string; options: string[]; source: string };
type GradeResult = ApiBase & {
  correct: number;
  total: number;
  percent: number;
  results: Array<{ question: string; selected_answer: string; correct_answer: string; is_correct: boolean; source: string }>;
};
type ChatMessage = { role: "user" | "assistant"; content: string; sources?: Source[] };
type Output =
  | { kind: "welcome" }
  | { kind: "summary"; content: string }
  | { kind: "flashcards"; cards: Flashcard[] }
  | { kind: "quiz"; quiz: QuizItem[] }
  | { kind: "grade"; grade: GradeResult };

const ACCEPTED_TYPES = ".pdf,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation";

export function SmartStudyAssistantLive() {
  const [file, setFile] = useState<File | null>(null);
  const [document, setDocument] = useState<PreparedDocument | null>(null);
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [output, setOutput] = useState<Output>({ kind: "welcome" });
  const [answers, setAnswers] = useState<string[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chat.length > 0) chatEnd.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [chat]);

  async function loadSample() {
    setBusy("Loading sample"); setError(null);
    try { const response = await fetch("/samples/machine-learning-notes.pdf"); if (!response.ok) throw new Error("Sample is unavailable."); setFile(new File([await response.blob()], "machine-learning-notes.pdf", {type:"application/pdf"})); } catch (e) { setError(messageFrom(e)); } finally { setBusy(null); }
  }

  async function prepare() {
    if (!file) return setError("Choose a PDF or PPTX document first.");
    if (file.size > 15 * 1024 * 1024) return setError("The document exceeds the 15 MB limit.");
    setBusy("Preparing document");
    setError(null);
    try {
      const prepared = await call<PreparedDocument>(smartStudyApiConfig.endpoints.prepare, [file, file.name]);
      if (document) await call<ApiBase>(smartStudyApiConfig.endpoints.delete, [document.document_id]).catch(() => undefined);
      setDocument(prepared);
      setChat([]);
      setAnswers([]);
      setOutput({ kind: "welcome" });
    } catch (caught) {
      setError(messageFrom(caught));
    } finally {
      setBusy(null);
    }
  }

  async function ask() {
    if (!document) return setError("Prepare a document before asking a question.");
    const prompt = question.trim();
    if (!prompt) return setError("Enter a question about the document.");
    setChat((current) => [...current, { role: "user", content: prompt }]);
    setQuestion("");
    setBusy("Finding grounded evidence");
    setError(null);
    try {
      const result = await call<AskResult>(smartStudyApiConfig.endpoints.ask, [document.document_id, prompt]);
      setChat((current) => [...current, { role: "assistant", content: result.answer, sources: result.sources }]);
    } catch (caught) {
      setError(messageFrom(caught));
    } finally {
      setBusy(null);
    }
  }

  async function runStudyTool(kind: "summary" | "flashcards" | "quiz") {
    if (!document) return setError("Prepare a document before generating study material.");
    setBusy(kind === "summary" ? "Creating summary" : kind === "flashcards" ? "Creating flashcards" : "Creating quiz");
    setError(null);
    try {
      if (kind === "summary") {
        const result = await call<ApiBase & { summary: string }>(smartStudyApiConfig.endpoints.summary, [document.document_id]);
        setOutput({ kind, content: result.summary });
      } else if (kind === "flashcards") {
        const result = await call<ApiBase & { flashcards: Flashcard[] }>(smartStudyApiConfig.endpoints.flashcards, [document.document_id, 6]);
        setOutput({ kind, cards: result.flashcards });
      } else {
        const result = await call<ApiBase & { quiz: QuizItem[] }>(smartStudyApiConfig.endpoints.quiz, [document.document_id, 5]);
        setAnswers(Array(result.quiz.length).fill(""));
        setOutput({ kind, quiz: result.quiz });
      }
    } catch (caught) {
      setError(messageFrom(caught));
    } finally {
      setBusy(null);
    }
  }

  async function gradeQuiz(quiz: QuizItem[]) {
    if (!document) return;
    if (answers.some((answer) => !answer)) return setError("Answer every quiz question before grading.");
    setBusy("Grading quiz");
    setError(null);
    try {
      const grade = await call<GradeResult>(smartStudyApiConfig.endpoints.grade, [document.document_id, JSON.stringify(answers)]);
      setOutput({ kind: "grade", grade });
    } catch (caught) {
      setError(messageFrom(caught));
      setOutput({ kind: "quiz", quiz });
    } finally {
      setBusy(null);
    }
  }

  async function removeDocument() {
    if (document) await call<ApiBase>(smartStudyApiConfig.endpoints.delete, [document.document_id]).catch(() => undefined);
    setDocument(null);
    setFile(null);
    setChat([]);
    setAnswers([]);
    setOutput({ kind: "welcome" });
    setError(null);
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#f3f7fb] shadow-sm">
      <header className="flex flex-col gap-5 border-b border-slate-200 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#0067ac] p-2 shadow-sm">
            <img src="/portfolio-artifacts/smart-study/binus-logo.png" alt="BINUS University" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#12324a]">Smart Study Assistant</p>
            <p className="text-sm text-slate-500">Grounded learning from your PDF or PowerPoint</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>BGE-M3</Badge><Badge>FAISS</Badge><Badge>Qwen3</Badge>
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-8">
        <div className="grid gap-7 xl:grid-cols-[0.7fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Live document RAG" title="Study the document, not the open web.">
              <p>This native portfolio experience preserves the original app&apos;s upload-once workflow, grounded chat, page or slide citations, summary, flashcards, quiz, and grading.</p>
            </SectionHeading>
            <LiveDeploymentLauncher deployment={liveDeployments.smartStudy} />
            <p className="mt-4 text-xs leading-5 text-slate-500">Chat and summaries run on a compact local Qwen model. Flashcards and quizzes use exact-source cloze exercises, not generated claims. Cloud adaptation: temporary sessions replace local accounts and permanent history. The original app&apos;s authentication, persistence, activity tracking, and optional vision analysis remain local-only.</p>
          </div>

          <div className="rounded-3xl bg-[#102d43] p-5 text-white sm:p-6">
            <div className="flex items-start gap-3">
              <UploadCloud className="mt-1 h-5 w-5 text-cyan-300" />
              <div><p className="font-semibold">Prepare once, ask many questions</p><p className="mt-1 text-sm leading-6 text-white/60">Embeddings are created once and reused through an explicit temporary document ID.</p></div>
            </div>
            <button type="button" onClick={() => void loadSample()} disabled={Boolean(busy)} className="mt-4 text-sm text-cyan-200 underline">Use sample study notes</button>
            <label className="mt-5 block rounded-2xl border border-dashed border-white/20 bg-white/[0.05] p-4">
              <span className="text-sm font-medium">PDF or PPTX · maximum 15 MB</span>
              <input type="file" accept={ACCEPTED_TYPES} onChange={(event) => { setFile(event.target.files?.[0] ?? null); setError(null); }} className="mt-3 block w-full text-xs text-white/60 file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#102d43]" />
              {file ? <span className="mt-3 block break-all text-xs text-cyan-200">{file.name} · {formatBytes(file.size)}</span> : null}
            </label>
            <button type="button" onClick={() => void prepare()} disabled={!file || Boolean(busy)} className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-[#102d43] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40">
              {busy === "Preparing document" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {busy === "Preparing document" ? "Preparing on Hugging Face…" : "Upload & prepare document"}
            </button>
            <p className="mt-4 text-xs leading-5 text-white/45">Privacy: processing is temporary. Do not upload confidential, sensitive, or personally identifiable information. PDF: up to 60 pages. PPTX: up to 60 slides.</p>
          </div>
        </div>

        {error ? <p role="alert" className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">{error}</p> : null}

        <div className="mt-7 grid gap-5 xl:grid-cols-[0.38fr_0.82fr_0.8fr]">
          <aside className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between"><p className="font-semibold text-[#12324a]">Document</p>{document ? <button type="button" onClick={() => void removeDocument()} aria-label="Remove temporary document" className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button> : null}</div>
            {document ? <div className="mt-4 rounded-2xl bg-cyan-50 p-4"><FileText className="h-6 w-6 text-[#0067ac]" /><p className="mt-3 break-words text-sm font-semibold text-[#12324a]">{document.filename}</p><p className="mt-2 text-xs leading-5 text-slate-500">{document.document_type.toUpperCase()} · {document.section_count} pages/slides · {document.chunk_count} chunks</p><span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" />Ready for this visit</span></div> : <p className="mt-4 rounded-2xl border border-dashed border-slate-200 p-4 text-sm leading-6 text-slate-500">Upload and prepare a document to unlock the live workspace.</p>}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Study tools</p>
            <div className="mt-3 grid gap-2">
              <ToolButton icon={BookOpen} label="Summary" disabled={!document || Boolean(busy)} onClick={() => void runStudyTool("summary")} />
              <ToolButton icon={Layers3} label="Flashcards" disabled={!document || Boolean(busy)} onClick={() => void runStudyTool("flashcards")} />
              <ToolButton icon={GraduationCap} label="Quiz & grading" disabled={!document || Boolean(busy)} onClick={() => void runStudyTool("quiz")} />
            </div>
          </aside>

          <section className="flex min-h-[520px] flex-col rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2"><MessageSquareText className="h-5 w-5 text-[#0067ac]" /><p className="font-semibold text-[#12324a]">Document chat</p></div>
            <div className="mt-4 flex-1 space-y-4 overflow-y-auto rounded-2xl bg-slate-50 p-4 xl:max-h-[540px]">
              {!chat.length ? <div className="flex h-full min-h-64 items-center justify-center text-center"><div><MessageSquareText className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 text-sm font-medium text-slate-600">Ask a question grounded in the prepared document.</p><p className="mt-1 text-xs text-slate-400">Every answer includes retrieved page or slide evidence.</p></div></div> : chat.map((message, index) => <ChatBubble key={`${message.role}-${index}`} message={message} />)}
              {busy === "Finding grounded evidence" ? <div className="flex items-center gap-2 text-sm text-slate-500"><LoaderCircle className="h-4 w-4 animate-spin" />Retrieving evidence and generating a grounded answer…</div> : null}
              <div ref={chatEnd} />
            </div>
            <form onSubmit={(event) => { event.preventDefault(); void ask(); }} className="mt-4 flex gap-2">
              <textarea value={question} onChange={(event) => setQuestion(event.target.value)} disabled={!document || Boolean(busy)} rows={2} placeholder={document ? "Ask about this document…" : "Prepare a document first"} className="min-h-12 flex-1 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#0067ac] disabled:bg-slate-100" />
              <button type="submit" disabled={!document || !question.trim() || Boolean(busy)} aria-label="Send question" className="flex w-12 items-center justify-center rounded-2xl bg-[#0067ac] text-white transition hover:bg-[#00558e] disabled:bg-slate-200 disabled:text-slate-400"><Send className="h-4 w-4" /></button>
            </form>
          </section>

          <StudyOutput output={output} answers={answers} setAnswers={setAnswers} busy={busy} gradeQuiz={gradeQuiz} />
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon: Icon, label, disabled, onClick }: { icon: typeof BookOpen; label: string; disabled: boolean; onClick: () => void }) {
  return <button type="button" disabled={disabled} onClick={onClick} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-cyan-200 hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40"><Icon className="h-4 w-4 text-[#0067ac]" />{label}</button>;
}

function ChatBubble({ message }: { message: ChatMessage }) {
  return <div className={cn("max-w-[92%] rounded-2xl p-3 text-sm leading-6", message.role === "user" ? "ml-auto bg-[#0067ac] text-white" : "border border-slate-200 bg-white text-slate-700")}><p className="whitespace-pre-wrap">{message.content}</p>{message.sources?.length ? <div className="mt-3 flex flex-wrap gap-1.5">{message.sources.map((source, index) => <span key={`${source.source_label}-${index}`} title={`Similarity ${source.score}`} className="rounded-full bg-cyan-50 px-2.5 py-1 text-[11px] font-semibold text-[#0067ac]">{source.source_label}</span>)}</div> : null}</div>;
}

function StudyOutput({ output, answers, setAnswers, busy, gradeQuiz }: { output: Output; answers: string[]; setAnswers: (answers: string[]) => void; busy: string | null; gradeQuiz: (quiz: QuizItem[]) => void }) {
  return <section className="min-h-[520px] rounded-3xl border border-slate-200 bg-white p-5"><div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-[#0067ac]" /><p className="font-semibold text-[#12324a]">Study output</p></div>{busy && busy !== "Preparing document" && busy !== "Finding grounded evidence" ? <div className="mt-5 flex items-center gap-2 rounded-2xl bg-cyan-50 p-4 text-sm text-[#0067ac]"><LoaderCircle className="h-4 w-4 animate-spin" />{busy}…</div> : null}<div className="mt-4 max-h-[600px] overflow-y-auto">
    {output.kind === "welcome" ? <div className="rounded-2xl border border-dashed border-slate-200 p-5 text-sm leading-7 text-slate-500"><p className="font-semibold text-slate-700">A focused cloud subset of the full local app</p><p className="mt-2">Generate a document-wide summary, active-recall flashcards, or a graded quiz. Results are real model output based on the uploaded document.</p></div> : null}
    {output.kind === "summary" ? <div><OutputLabel>Summary</OutputLabel><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{output.content}</p></div> : null}
    {output.kind === "flashcards" ? <div className="space-y-3"><OutputLabel>Flashcards</OutputLabel>{output.cards.map((card, index) => <details key={`${card.question}-${index}`} className="group rounded-2xl border border-slate-200 p-4"><summary className="cursor-pointer list-none text-sm font-semibold text-slate-800">{card.question}</summary><p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">{card.answer}</p>{card.source ? <p className="mt-2 text-xs font-medium text-[#0067ac]">{card.source}</p> : null}</details>)}</div> : null}
    {output.kind === "quiz" ? <div className="space-y-5"><OutputLabel>Quiz</OutputLabel>{output.quiz.map((item, index) => <fieldset key={item.id} className="rounded-2xl border border-slate-200 p-4"><legend className="px-1 text-sm font-semibold leading-6 text-slate-800">{index + 1}. {item.question}</legend><div className="mt-3 space-y-2">{item.options.map((option) => <label key={option} className={cn("flex cursor-pointer gap-2 rounded-xl border p-3 text-xs leading-5", answers[index] === option ? "border-cyan-300 bg-cyan-50" : "border-slate-100")}><input type="radio" name={`question-${index}`} value={option} checked={answers[index] === option} onChange={() => { const next = [...answers]; next[index] = option; setAnswers(next); }} className="mt-1 accent-[#0067ac]" />{option}</label>)}</div>{item.source ? <p className="mt-3 text-xs text-slate-400">Source: {item.source}</p> : null}</fieldset>)}<button type="button" disabled={Boolean(busy)} onClick={() => void gradeQuiz(output.quiz)} className="w-full rounded-full bg-[#0067ac] px-5 py-3 text-sm font-semibold text-white disabled:bg-slate-200">Grade my answers</button></div> : null}
    {output.kind === "grade" ? <div><div className="rounded-2xl bg-[#102d43] p-5 text-white"><p className="text-xs uppercase tracking-[0.14em] text-white/50">Quiz result</p><p className="mt-2 text-3xl font-bold">{output.grade.correct}/{output.grade.total} <span className="text-base font-medium text-cyan-300">· {output.grade.percent}%</span></p></div><div className="mt-4 space-y-3">{output.grade.results.map((result, index) => <div key={`${result.question}-${index}`} className={cn("rounded-2xl border p-4 text-sm", result.is_correct ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50")}><p className="font-semibold text-slate-800">{result.question}</p><p className="mt-2 text-xs text-slate-600">Your answer: {result.selected_answer || "No answer"}</p>{!result.is_correct ? <p className="mt-1 text-xs font-medium text-emerald-700">Correct answer: {result.correct_answer}</p> : null}{result.source ? <p className="mt-2 text-xs text-[#0067ac]">{result.source}</p> : null}</div>)}</div></div> : null}
  </div></section>;
}

function OutputLabel({ children }: { children: React.ReactNode }) { return <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{children}</p>; }

async function call<T extends ApiBase>(apiName: string, inputs: unknown[]): Promise<T> {
  const [{ PublicSpaceClient }, { handle_file }] = await Promise.all([
    import("@/lib/public-space-client"),
    import("@gradio/client")
  ]);
  const client = await PublicSpaceClient.connect(smartStudyApiConfig.spaceId);
  const response = await client.predict(apiName, inputs.map((input) => input instanceof File ? handle_file(input) : input));
  const value = Array.isArray(response.data) ? response.data[0] : response.data;
  if (!value || typeof value !== "object") throw new Error("The study service returned an unexpected response.");
  const result = value as T;
  if (!result.ok) throw new Error(result.error || "The study service could not complete this request.");
  return result;
}

function messageFrom(error: unknown) {
  const details = error && typeof error === "object" ? error as { message?: unknown; title?: unknown } : {};
  const message = typeof details.message === "string" ? details.message : "The study service could not complete this request.";
  const title = typeof details.title === "string" ? details.title : "";
  if (/zerogpu|cuda|worker error|runtimeerror/i.test(`${title} ${message}`)) {
    return "The document service encountered a runtime error. Please try again after the service recovers; your file has not been prepared.";
  }
  if (/fetch|network|connection/i.test(message)) {
    return "Could not connect to the document service. Check your connection and try again. If this continues, open the Hugging Face demo to check its status.";
  }
  return message;
}

function formatBytes(bytes: number) { return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`; }
