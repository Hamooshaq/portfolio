export interface LiveDeployment {
  id: "forecasting" | "deepfake" | "crowd" | "smart-study";
  label: string;
  provider: "Render" | "Hugging Face Spaces";
  runtime: string;
  url: string | null;
  coldStartNote: string;
}

function externalUrl(value: string | undefined) {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function externalUrlWithFallback(value: string | undefined, fallback: string) {
  return externalUrl(value) ?? fallback;
}

export const liveDeployments = {
  forecasting: {
    id: "forecasting",
    label: "Open Streamlit planner",
    provider: "Hugging Face Spaces",
    runtime: "Streamlit / Python",
    url: externalUrlWithFallback(process.env.NEXT_PUBLIC_FORECASTING_APP_URL, "https://hamooshaq-forecasting-planner.hf.space"),
    coldStartNote: "Free services can sleep after inactivity. First load may take a moment."
  },
  deepfake: {
    id: "deepfake",
    label: "Open deepfake detector",
    provider: "Hugging Face Spaces",
    runtime: "Gradio / PyTorch CPU",
    url: externalUrlWithFallback(
      process.env.NEXT_PUBLIC_DEEPFAKE_SPACE_URL,
      "https://hamooshaq-deepfake-detection.hf.space"
    ),
    coldStartNote: "The Space lazy-loads the checkpoint. Short videos work best on the free CPU tier."
  },
  crowd: {
    id: "crowd",
    label: "Open crowd counter",
    provider: "Hugging Face Spaces",
    runtime: "Gradio / PyTorch CPU",
    url: externalUrlWithFallback(
      process.env.NEXT_PUBLIC_CROWD_SPACE_URL,
      "https://hamooshaq-crowd-detection.hf.space"
    ),
    coldStartNote: "The Space loads model weights on first prediction. Medium-size images are recommended."
  },
  smartStudy: {
    id: "smart-study",
    label: "Open Smart Study Assistant Space",
    provider: "Hugging Face Spaces",
    runtime: "Gradio API / BGE-M3 / FAISS / local Qwen2.5",
    url: externalUrlWithFallback(
      process.env.NEXT_PUBLIC_SMART_STUDY_SPACE_URL,
      "https://hamooshaq-smart-study-assistant-demo.hf.space"
    ),
    coldStartNote: "The free Space may need time to wake and load BGE-M3 before the first document is prepared."
  }
} satisfies Record<string, LiveDeployment>;
