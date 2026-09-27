import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";

const stack = [
  "Python",
  "PyTorch",
  "Transformers",
  "Sentence Transformers",
  "Qwen 2.5",
  "PyPDF",
  "python-pptx",
  "NumPy",
  "Pandas",
  "SciPy",
  "Pydantic",
  "Pytest"
];

const pipeline = [
  {
    step: "01",
    title: "Parse",
    description:
      "Parse PDF and PowerPoint learning materials while preserving page- and slide-level provenance."
  },
  {
    step: "02",
    title: "Structure",
    description:
      "Represent document content using parent, child, and neighboring structural units."
  },
  {
    step: "03",
    title: "Chunk",
    description:
      "Compare fixed-size chunks with structure-bounded chunks that respect page or slide boundaries."
  },
  {
    step: "04",
    title: "Embed",
    description:
      "Generate local dense embeddings using Sentence Transformers."
  },
  {
    step: "05",
    title: "Retrieve / Route",
    description:
      "Retrieve evidence with exact cosine similarity and optionally route questions to child, parent, or parent-plus-neighbor context."
  },
  {
    step: "06",
    title: "Generate / Refuse",
    description:
      "Generate answers with a local Qwen model or return INSUFFICIENT_EVIDENCE when grounded context is unavailable."
  },
  {
    step: "07",
    title: "Evaluate",
    description:
      "Measure retrieval quality, source attribution, refusal behavior, answer metrics, context usage, and latency."
  }
] as const;

const baselines = [
  {
    id: "B0",
    title: "No Retrieval",
    description:
      "Generator answers without retrieved document context."
  },
  {
    id: "B1",
    title: "Fixed-size",
    description:
      "Fixed-size chunks with overlap that may cross page boundaries."
  },
  {
    id: "B2",
    title: "Structure-aware",
    description:
      "Child chunks constrained by page or slide structure."
  },
  {
    id: "B3",
    title: "Predicted Routing",
    description:
      "Rule-based routing selects child, parent, or parent + neighbor context."
  },
  {
    id: "B4",
    title: "Oracle Routing",
    description:
      "Uses annotated question type as a diagnostic reference condition."
  }
] as const;

export function RAGThesisCaseStudy() {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Undergraduate thesis research"
            title="Multi-Granular Retrieval for Educational RAG"
          >
            <p>
              A reproducible, fully local experiment comparing fixed-size,
              structure-aware, and question-routed retrieval over PDF and
              PowerPoint learning materials.
            </p>
          </SectionHeading>

          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Research question
            </p>

            <p className="mt-3 text-lg font-semibold leading-7 text-slate-950">
              How much document context should be retrieved for different
              question types when the model, retriever, and context budget are
              controlled?
            </p>
          </div>

          <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
              Status
            </p>

            <p className="mt-3 font-semibold text-slate-950">
              Jul 2026 — Present
            </p>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              Experimental pipeline implemented and primary experiment
              completed. The work remains an undergraduate thesis research
              project.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950 p-5 text-white sm:p-6">
          <p className="text-sm font-semibold">Research pipeline</p>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
            Documents remain local throughout the experiment. Retrieval,
            routing, generation, refusal, and evaluation are executed under
            controlled and reproducible configurations.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {pipeline.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <p className="font-mono text-xs text-white/35">
                  {item.step}
                </p>

                <h3 className="mt-2 font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/55">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-slate-950">
          Controlled retrieval configurations
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {baselines.map((baseline) => (
            <div
              key={baseline.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="font-mono text-xs font-semibold text-slate-400">
                {baseline.id}
              </p>

              <h3 className="mt-2 font-semibold text-slate-950">
                {baseline.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-600">
                {baseline.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          value="10"
          label="Learning documents"
          detail="5 PDF + 5 PPTX"
        />

        <Stat
          value="160"
          label="Test questions"
          detail="128 answerable + 32 unanswerable"
        />

        <Stat
          value="800 / 800"
          label="Primary experiment records"
          detail="0 execution errors"
        />

        <Stat
          value="34 / 34"
          label="Tests passing"
          detail="Unit and integration tests"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Key result
          </p>

          <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-slate-950">
            The experiment revealed a retrieval trade-off rather than a
            universal winner.
          </h3>

          <p className="mt-4 leading-8 text-slate-600">
            Fixed-size retrieval achieved the highest evidence recall, while
            structure-aware strategies reduced context usage. Predicted
            multi-granular routing did not significantly outperform the
            structure-aware baseline on this benchmark.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Scope & limitations
          </p>

          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <p>Small English-language educational corpus.</p>
            <p>Two domains: AI and Data Structures & Algorithms.</p>
            <p>Text-first document processing rather than multimodal QA.</p>
            <p>No claim about improved student learning outcomes.</p>
            <p>Automated answer-quality rubric remains exploratory.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  value,
  label,
  detail
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <p className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">
        {value}
      </p>

      <p className="mt-2 text-sm font-semibold text-slate-800">
        {label}
      </p>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        {detail}
      </p>
    </div>
  );
}