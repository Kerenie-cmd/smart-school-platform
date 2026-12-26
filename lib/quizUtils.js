// Marking formula required by the project brief:
// Score percentage = (Number of correct answers / Total questions) × 100

export function calculateResults(questionList, answers = {}) {
  const total = questionList.length;
  let correct = 0;

  const details = questionList.map((question) => {
    const selectedIndex = answers[question.id];
    const isCorrect = selectedIndex === question.correctIndex;
    const isAnswered = selectedIndex !== undefined && selectedIndex !== null;
    if (isCorrect) correct += 1;

    return {
      questionId: question.id,
      question: question.question,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect,
      isAnswered,
      explanation: question.explanation,
      options: question.options,
    };
  });

  const incorrect = total - correct;
  const percentage = total > 0 ? (correct / total) * 100 : 0;
  const roundedPercentage = Math.round(percentage);

  let feedback = "Keep practising — reviewing the explanations will help you improve.";
  if (roundedPercentage >= 90) feedback = "Excellent work! You have a strong grasp of this topic.";
  else if (roundedPercentage >= 70) feedback = "Good job! A little more revision will make it perfect.";
  else if (roundedPercentage >= 50) feedback = "Fair result. Revise the topics you missed and try again.";

  return {
    total,
    correct,
    incorrect,
    percentage: roundedPercentage,
    feedback,
    details,
  };
}

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export const DIFFICULTIES = ["easy", "medium", "hard"];
