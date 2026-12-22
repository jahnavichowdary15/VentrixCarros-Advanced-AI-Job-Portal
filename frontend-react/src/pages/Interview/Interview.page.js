// Page behaviour ported from frontend/interview.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

const API_BASE = API_ORIGIN + "/api/v1/mock-interviews";

const roleSelect = document.getElementById("roleSelect");
const jobDescription = document.getElementById("jobDescription");
const startInterview = document.getElementById("startInterview");
const interviewEmpty = document.getElementById("interviewEmpty");
const interviewSession = document.getElementById("interviewSession");
const finalResult = document.getElementById("finalResult");
const sessionLabel = document.getElementById("sessionLabel");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerBox = document.getElementById("answerBox");
const submitAnswer = document.getElementById("submitAnswer");
const skipQuestion = document.getElementById("skipQuestion");
const questionProgress = document.getElementById("questionProgress");
const feedbackCard = document.getElementById("feedbackCard");
const feedbackText = document.getElementById("feedbackText");
const timerElement = document.getElementById("timer");
const restartInterview = document.getElementById("restartInterview");
const finalScore = document.getElementById("finalScore");
const interviewTypeButtons = document.querySelectorAll("[data-interview-type]");

let selectedInterviewType = "Technical";
let interviewId = null;
let questions = [];
let currentQuestion = 0;
let answers = [];
let timerInterval = null;
let secondsRemaining = 300;
let isEvaluating = false;
let awaitingNext = false;
let interviewFinished = false;
let timerExpired = false;

function getToken() {
  return localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken");
}

async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  if (!token) throw new Error("Your login session is missing. Please log in again.");

  const { method = "GET", body } = options;
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body !== undefined ? { "Content-Type": "application/json" } : {})
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an unreadable response.");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
}

function showStatus(message, isError = false) {
  let status = document.getElementById("interviewStatus");
  if (!status) {
    status = document.createElement("div");
    status.id = "interviewStatus";
    status.style.cssText = "border-radius:8px;font-size:13px;margin-top:12px;padding:12px;";
    startInterview.insertAdjacentElement("afterend", status);
  }
  status.style.background = isError ? "#fef2f2" : "#eff6ff";
  status.style.border = `1px solid ${isError ? "#fecaca" : "#bfdbfe"}`;
  status.style.color = isError ? "#b91c1c" : "#1d4ed8";
  status.textContent = message;
}

function setBusy(button, busy, text) {
  button.disabled = busy;
  if (text) button.textContent = text;
}

interviewTypeButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
  button.addEventListener("click", () => {
    // While questions are being answered the type is fixed, so say why
    // instead of silently ignoring the click.
    if (interviewId && !interviewFinished && questions.length) {
      showStatus(`This interview is ${selectedInterviewType}. Finish it or select Restart to choose another type.`, true);
      return;
    }
    interviewTypeButtons.forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
    selectedInterviewType = button.dataset.interviewType;
  });
});

startInterview.addEventListener("click", startNewInterview);

async function startNewInterview() {
  if (isEvaluating) return;
  setBusy(startInterview, true, "Generating AI questions...");
  try {
    const data = await apiRequest("start", {
      method: "POST",
      body: {
        role: roleSelect.value,
        interviewType: selectedInterviewType,
        jobDescription: jobDescription.value.trim()
      }
    });

    if (!data.interviewId || !Array.isArray(data.questions) || data.questions.length !== 5) {
      throw new Error("The server returned an incomplete interview session.");
    }

    interviewId = data.interviewId;
    questions = data.questions;
    answers = Array(questions.length).fill(null);
    currentQuestion = 0;
    awaitingNext = false;
    interviewFinished = false;
    timerExpired = false;

    finalResult.classList.remove("show");
    interviewEmpty.style.display = "none";
    interviewSession.classList.add("show");
    sessionLabel.textContent = `${data.role || roleSelect.value} · ${data.interviewType || selectedInterviewType}`;
    updateQuestion();
    startTimer();
    showStatus("Your personalized AI interview has started!");
    await loadInterviewHistory();
  } catch (error) {
    console.error("Interview start error:", error);
    showStatus(error.message, true);
  } finally {
    setBusy(startInterview, false, "Start mock interview");
  }
}

function startTimer() {
  timers.clearInterval(timerInterval);
  secondsRemaining = 300;
  timerExpired = false;
  updateTimerDisplay();
  timerInterval = timers.setInterval(() => {
    secondsRemaining = Math.max(0, secondsRemaining - 1);
    updateTimerDisplay();
    if (secondsRemaining === 0) {
      timers.clearInterval(timerInterval);
      timerExpired = true;
      if (!isEvaluating) finishInterview();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  timerElement.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateQuestion() {
  if (currentQuestion >= questions.length) {
    finishInterview();
    return;
  }
  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  questionText.textContent = questions[currentQuestion];
  questionProgress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  answerBox.value = "";
  feedbackCard.classList.remove("show");
  feedbackCard.replaceChildren();
  awaitingNext = false;
  submitAnswer.disabled = false;
  skipQuestion.disabled = false;
  submitAnswer.textContent = "Submit answer";
}

submitAnswer.addEventListener("click", handleSubmitAnswer);

async function handleSubmitAnswer() {
  if (isEvaluating || interviewFinished) return;
  if (awaitingNext) {
    if (currentQuestion === questions.length - 1) {
      await finishInterview();
    } else {
      currentQuestion++;
      updateQuestion();
    }
    return;
  }

  const answer = answerBox.value.trim();
  if (!answer) {
    alert("Please enter your answer before continuing, or skip this question.");
    answerBox.focus();
    return;
  }

  isEvaluating = true;
  submitAnswer.disabled = true;
  skipQuestion.disabled = true;
  submitAnswer.textContent = "AI is evaluating...";

  try {
    const data = await apiRequest("evaluate", {
      method: "POST",
      body: {
        interviewId,
        questionIndex: currentQuestion,
        role: roleSelect.value,
        interviewType: selectedInterviewType,
        question: questions[currentQuestion],
        answer
      }
    });

    const evaluation = data.evaluation;
    answers[currentQuestion] = {
      question: questions[currentQuestion],
      answer,
      score: evaluation.score,
      evaluation,
      skipped: false
    };
    displayFeedback(evaluation);
    awaitingNext = true;
    submitAnswer.textContent = currentQuestion === questions.length - 1 ? "View final report" : "Next question";
  } catch (error) {
    console.error("Answer evaluation error:", error);
    feedbackCard.replaceChildren();
    feedbackText.textContent = error.message;
    feedbackCard.appendChild(feedbackText);
    feedbackCard.classList.add("show");
    submitAnswer.textContent = "Try again";
  } finally {
    isEvaluating = false;
    submitAnswer.disabled = false;
    skipQuestion.disabled = false;
    if (timerExpired && !interviewFinished) await finishInterview();
  }
}

function displayFeedback(evaluation) {
  feedbackCard.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = `AI Feedback — Score: ${evaluation.score}/100`;
  feedbackCard.appendChild(heading);

  const feedback = document.createElement("p");
  feedback.textContent = evaluation.feedback;
  feedback.style.marginTop = "9px";
  feedbackCard.appendChild(feedback);

  addFeedbackList(feedbackCard, "Strengths", evaluation.strengths || []);
  addFeedbackList(feedbackCard, "Areas to improve", evaluation.improvements || []);

  const sampleHeading = document.createElement("strong");
  sampleHeading.textContent = "Suggested improved answer";
  sampleHeading.style.display = "block";
  sampleHeading.style.marginTop = "12px";
  feedbackCard.appendChild(sampleHeading);

  const sample = document.createElement("p");
  sample.textContent = evaluation.sampleAnswer || "No sample answer was provided.";
  sample.style.marginTop = "6px";
  feedbackCard.appendChild(sample);
  feedbackCard.classList.add("show");
}

function addFeedbackList(container, headingText, items) {
  const heading = document.createElement("strong");
  heading.textContent = headingText;
  heading.style.display = "block";
  heading.style.marginTop = "12px";
  container.appendChild(heading);

  const list = document.createElement("ul");
  list.style.paddingLeft = "20px";
  list.style.marginTop = "6px";
  (Array.isArray(items) ? items : []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  container.appendChild(list);
}

skipQuestion.addEventListener("click", handleSkipQuestion);

function handleSkipQuestion() {
  if (isEvaluating || awaitingNext || interviewFinished) return;
  answers[currentQuestion] = {
    question: questions[currentQuestion],
    answer: "Skipped by candidate.",
    score: 0,
    skipped: true
  };
  if (currentQuestion === questions.length - 1) {
    finishInterview();
  } else {
    currentQuestion++;
    updateQuestion();
  }
}

async function finishInterview() {
  if (interviewFinished || isEvaluating || !interviewId) return;
  timers.clearInterval(timerInterval);

  // Ensure all unanswered questions are represented as skipped in the final report.
  const completedAnswers = questions.map((question, index) => answers[index] || ({
    question,
    answer: "Skipped by candidate.",
    score: 0,
    skipped: true
  }));

  interviewFinished = true;
  submitAnswer.disabled = true;
  skipQuestion.disabled = true;
  submitAnswer.textContent = "Generating report...";

  try {
    const data = await apiRequest("final-report", {
      method: "POST",
      body: {
        interviewId,
        role: roleSelect.value,
        interviewType: selectedInterviewType,
        answers: completedAnswers
      }
    });
    displayFinalReport(data.report);
    await loadInterviewHistory();
    showStatus("Your interview report has been saved successfully.");
  } catch (error) {
    console.error("Final report error:", error);
    interviewFinished = false;
    interviewSession.classList.add("show");
    feedbackCard.replaceChildren();
    feedbackText.textContent = `Your answers were recorded, but the final report could not be generated. ${error.message}`;
    feedbackCard.appendChild(feedbackText);
    feedbackCard.classList.add("show");
    submitAnswer.disabled = false;
    skipQuestion.disabled = false;
    submitAnswer.textContent = "Retry final report";
  }
}

function displayFinalReport(report) {
  interviewSession.classList.remove("show");
  interviewEmpty.style.display = "none";
  finalResult.classList.add("show");
  finalScore.textContent = report.overallScore ?? "—";
  finalResult.querySelector("h2").textContent = `${report.performance || "Completed"} interview performance`;
  finalResult.querySelector("p").textContent = report.summary || "Your interview report is ready.";

  const oldDetails = document.getElementById("finalReportDetails");
  if (oldDetails) oldDetails.remove();
  const details = document.createElement("div");
  details.id = "finalReportDetails";
  details.style.cssText = "margin:24px auto 0;max-width:600px;text-align:left;";
  addFeedbackList(details, "Your strengths", report.strengths || []);
  addFeedbackList(details, "Areas to improve", report.improvements || []);
  addFeedbackList(details, "Recommendations", report.recommendations || []);
  finalResult.insertBefore(details, restartInterview);
  finalResult.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function loadInterviewHistory() {
  const list = document.getElementById("interviewHistoryList");
  if (!list) return;
  list.textContent = "Loading interview history...";
  try {
    const data = await apiRequest("history");
    list.replaceChildren();
    if (!Array.isArray(data.interviews) || data.interviews.length === 0) {
      list.textContent = "No previous interviews yet. Your completed interviews will appear here.";
      return;
    }

    data.interviews.forEach((item) => {
      const card = document.createElement("article");
      card.className = "history-item";
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = item.role || "Mock interview";
      const meta = document.createElement("p");
      const date = item.createdAt ? new Date(item.createdAt).toLocaleString() : "Date unavailable";
      meta.textContent = `${item.interviewType || "Interview"} · ${date} · ${item.status || "IN_PROGRESS"}`;
      info.append(title, meta);
      const score = document.createElement("span");
      score.className = "history-score";
      score.textContent = item.overallScore == null ? "In progress" : `${item.overallScore}/100`;
      const open = document.createElement("button");
      open.type = "button";
      open.className = "history-open";
      open.textContent = "View report";
      open.disabled = item.status !== "COMPLETED";
      open.addEventListener("click", () => openSavedInterview(item.id));
      card.append(info, score, open);
      list.appendChild(card);
    });
  } catch (error) {
    console.error("Interview history error:", error);
    list.textContent = error.message;
  }
}

async function openSavedInterview(id) {
  try {
    const data = await apiRequest(encodeURIComponent(id));
    const saved = data.interview;
    if (!saved || !saved.report) throw new Error("A final report is not available for this interview yet.");
    interviewId = saved.id;
    // A saved report is a finished interview: the type buttons stay usable.
    interviewFinished = true;
    displayFinalReport(saved.report);
    showStatus(`Viewing saved interview: ${saved.role}`);
  } catch (error) {
    showStatus(error.message, true);
  }
}

restartInterview.addEventListener("click", () => {
  timers.clearInterval(timerInterval);
  interviewId = null;
  questions = [];
  answers = [];
  currentQuestion = 0;
  awaitingNext = false;
  interviewFinished = false;
  isEvaluating = false;
  timerExpired = false;
  secondsRemaining = 300;
  updateTimerDisplay();
  finalResult.classList.remove("show");
  interviewSession.classList.remove("show");
  interviewEmpty.style.display = "flex";
  feedbackCard.classList.remove("show");
  feedbackCard.replaceChildren();
  questionProgress.style.width = "0%";
  submitAnswer.disabled = false;
  skipQuestion.disabled = false;
  submitAnswer.textContent = "Submit answer";
  startInterview.textContent = "Start mock interview";
  startInterview.disabled = false;
  answerBox.value = "";
  showStatus("Ready for a new interview. Choose your settings and start again.");
});

// Load saved interviews when the page opens.
listen(document, "DOMContentLoaded", loadInterviewHistory);


}
