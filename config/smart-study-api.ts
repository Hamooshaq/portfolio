export const smartStudyApiConfig = {
  spaceId:
    process.env.NEXT_PUBLIC_SMART_STUDY_SPACE_ID?.trim() ||
    "hamooshaq/smart-study-assistant-demo",
  endpoints: {
    prepare: "/prepare_document",
    ask: "/ask_document",
    summary: "/summarize_document",
    flashcards: "/generate_flashcards",
    quiz: "/generate_quiz",
    grade: "/grade_quiz",
    delete: "/delete_document"
  }
} as const;
