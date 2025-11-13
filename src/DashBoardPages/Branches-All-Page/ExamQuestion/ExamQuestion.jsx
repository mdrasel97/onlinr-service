import React, { useState, useEffect } from "react";

// --- UI Components Recreation (Shadcn-like) using Tailwind CSS ---

// Button Component
const Button = ({
  children,
  onClick,
  variant = "default",
  className = "",
  disabled = false,
}) => {
  let baseStyles =
    "px-4 py-2 font-semibold transition-colors duration-200 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2";
  let variantStyles = "";

  switch (variant) {
    case "default":
      variantStyles =
        "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500";
      break;
    case "outline":
      variantStyles =
        "bg-white text-indigo-600 border border-indigo-600 hover:bg-indigo-50 focus:ring-indigo-500";
      break;
    case "secondary":
      variantStyles =
        "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500";
      break;
  }

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className} ${disabledStyles}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// Card Components
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white border border-gray-200 rounded-xl shadow-lg ${className}`}
  >
    {children}
  </div>
);
const CardHeader = ({ children, className = "" }) => (
  <div className={`p-5 border-b border-gray-100 ${className}`}>{children}</div>
);
const CardTitle = ({ children, className = "" }) => (
  <h2 className={`text-lg font-bold text-gray-900 ${className}`}>{children}</h2>
);
const CardContent = ({ children, className = "" }) => (
  <div className={`p-5 ${className}`}>{children}</div>
);

// Progress Component
const Progress = ({ value, className = "" }) => (
  <div className={`w-full bg-gray-200 rounded-full h-2.5 ${className}`}>
    <div
      className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
      style={{ width: `${value}%` }}
    ></div>
  </div>
);

// Label Component
const Label = ({ htmlFor, children, className = "" }) => (
  <label
    htmlFor={htmlFor}
    className={`text-base font-medium text-gray-700 cursor-pointer ${className}`}
  >
    {children}
  </label>
);

// Simple Radio Input Component
const RadioGroupItem = ({ value, id, checked, onChange }) => (
  <input
    type="radio"
    id={id}
    value={value}
    checked={checked}
    onChange={onChange}
    className="h-5 w-5 text-indigo-600 border-gray-300 focus:ring-indigo-500 transition duration-150 ease-in-out"
  />
);

// RadioGroup Container (Handles state internally using props)
const RadioGroup = ({ value, onValueChange, children, className = "" }) => {
  // We need to map over children to inject checked state and onChange handler
  return (
    <div className={`space-y-3 ${className}`}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        const radioItem = child.props.children.find(
          (c) => React.isValidElement(c) && c.type === RadioGroupItem
        );

        if (!radioItem) return child;

        // Clone the RadioGroupItem to inject checked and onChange props
        const checked = radioItem.props.value === value;
        const id = radioItem.props.id;

        const newRadioItem = React.cloneElement(radioItem, {
          checked: checked,
          onChange: () => onValueChange(radioItem.props.value),
        });

        // Find and update the label to reference the new ID
        const label = child.props.children.find(
          (c) => React.isValidElement(c) && c.type === Label
        );

        let newLabel = label;
        if (label) {
          newLabel = React.cloneElement(label, { htmlFor: id });
        }

        return (
          <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-indigo-50 transition duration-150">
            {newRadioItem}
            {newLabel}
          </div>
        );
      })}
    </div>
  );
};

// --- Main Exam Component ---

// Type definitions removed for compatibility with JSX/Babel
/*
interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
}
*/

const questions = [
  // Type annotation removed here
  {
    id: 1,
    text: "Which of the following is not a JavaScript data type?",
    options: ["Boolean", "String", "Float", "Symbol"],
    correctAnswer: "Float",
  },
  {
    id: 2,
    text: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    correctAnswer: "Cascading Style Sheets",
  },
  {
    id: 3,
    text: "Which HTML element is used for the largest heading?",
    options: ["<heading>", "<h1>", "<head>", "<h6>"],
    correctAnswer: "<h1>",
  },
  {
    id: 4,
    text: "What is the correct way to declare a variable in JavaScript?",
    options: ["variable name;", "var name;", "v name;", "let name;"],
    correctAnswer: "let name;",
  },
  {
    id: 5,
    text: "Which property is used to change the background color in CSS?",
    options: ["color", "bgcolor", "background-color", "bg-color"],
    correctAnswer: "background-color",
  },
];

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  // Use index (0-based) as key for answers storage
  const [answers, setAnswers] = useState({}); // Type annotation removed here
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds
  const [examFinished, setExamFinished] = useState(false);

  // Timer countdown effect
  useEffect(() => {
    if (timeLeft > 0 && !examFinished) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !examFinished) {
      handleSubmitExam();
    }
  }, [timeLeft, examFinished]);

  // Format seconds to MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Handle answer selection
  const handleAnswerSelect = (value) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }));
  };

  // Navigation handlers
  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1)
      setCurrentQuestion(currentQuestion + 1);
  };
  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) setCurrentQuestion(currentQuestion - 1);
  };
  const handleQuestionNavigation = (index) => {
    setCurrentQuestion(index);
  };

  // Submit exam
  const handleSubmitExam = () => {
    // Custom logic to handle submission confirmation without native browser confirm()
    setExamFinished(true);
  };

  // Calculate score percentage
  const calculateScore = () => {
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correctCount++;
    });
    return {
      correctCount,
      scorePercentage: Math.round((correctCount / questions.length) * 100),
    };
  };

  // --- Submission Result View ---
  if (examFinished) {
    const { correctCount, scorePercentage } = calculateScore();
    const answeredCount = Object.keys(answers).length;
    const isPassing = scorePercentage >= 70; // Example passing score

    return (
      <div className="min-h-screen bg-white p-4 flex items-center justify-center font-inter">
        <Card className="w-full max-w-lg p-6 bg-white shadow-2xl">
          <CardHeader className="border-b-0 pb-0">
            <CardTitle
              className={`text-center text-3xl ${
                isPassing ? "text-green-600" : "text-red-600"
              }`}
            >
              {isPassing ? "Congratulations!" : "Try Again!"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="text-center">
              <div
                className="text-6xl font-extrabold mb-1"
                style={{ color: isPassing ? "#10B981" : "#EF4444" }}
              >
                {scorePercentage}%
              </div>
              <p className="text-xl font-medium text-gray-700">Final Score</p>
            </div>

            <Progress value={scorePercentage} className="h-3 bg-gray-200" />

            <div className="space-y-3 p-4 bg-white rounded-lg border">
              <div className="flex justify-between font-medium text-gray-800">
                <span>Total Questions:</span>
                <span>{questions.length}</span>
              </div>
              <div className="flex justify-between font-medium text-gray-800">
                <span>Answered:</span>
                <span>{answeredCount}</span>
              </div>
              <div className="flex justify-between font-medium text-gray-800">
                <span>Correct Answers:</span>
                <span className="text-green-600 font-bold">{correctCount}</span>
              </div>
              <div className="flex justify-between font-medium text-gray-800">
                <span>Time Used:</span>
                <span>{formatTime(60 * 60 - timeLeft)}</span>
              </div>
            </div>

            <Button
              className="w-full text-lg h-12 bg-indigo-600 hover:bg-indigo-700"
              onClick={() => window.location.reload()}
            >
              Retake Exam
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // --- Main Exam Interface View ---
  const currentQ = questions[currentQuestion];
  const progressValue = (Object.keys(answers).length / questions.length) * 100;
  const timerColor =
    timeLeft <= 60 ? "text-red-600 animate-pulse" : "text-indigo-600";

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Web Development Certification Exam
            </h1>
            <p className="text-sm text-gray-500">
              Total Questions: {questions.length} | Time limit: 60:00
            </p>
          </div>
          <div className="flex items-center space-x-6">
            <div
              className={`text-2xl font-extrabold ${timerColor} p-2 rounded-lg bg-white`}
            >
              {formatTime(timeLeft)}
            </div>
            <Button
              variant="default"
              onClick={handleSubmitExam}
              className="h-10"
            >
              Submit Exam
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Question Navigation & Progress */}
        <aside className="lg:w-1/4 space-y-8">
          {/* Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={progressValue} className="h-3" />
              <p className="text-sm text-gray-600 mt-3 font-medium">
                {Object.keys(answers).length} of {questions.length} questions
                answered
              </p>
            </CardContent>
          </Card>

          {/* Question Navigation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Question Navigation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-5 gap-2">
                {questions.map((q, index) => {
                  const isAnswered = !!answers[index];
                  const isActive = currentQuestion === index;
                  let btnClass = isAnswered
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-white hover:bg-gray-200 text-gray-800 border border-gray-300";
                  if (isActive) {
                    btnClass =
                      "bg-indigo-600 text-white ring-2 ring-offset-2 ring-indigo-500 transform scale-105";
                  }

                  return (
                    <button
                      key={q.id}
                      className={`h-10 w-10 p-0 rounded-full transition duration-150 font-semibold ${btnClass}`}
                      onClick={() => handleQuestionNavigation(index)}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-white border border-gray-300 mr-2"></div>
                  <span>Not answered</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 ring-2 ring-offset-2 ring-indigo-500 mr-2"></div>
                  <span>Current Question</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content - Question Card */}
        <main className="lg:w-3/4">
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className="text-xl">
                Question {currentQuestion + 1} of {questions.length}
                <span className="text-sm font-normal text-gray-500 ml-3">
                  {answers[currentQuestion] ? " (Answered)" : " (Unanswered)"}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <p className="text-2xl font-bold text-gray-900 leading-relaxed">
                {currentQ.text}
              </p>

              <RadioGroup
                value={answers[currentQuestion] || ""}
                onValueChange={handleAnswerSelect}
                className="space-y-4"
              >
                {currentQ.options.map((option, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <RadioGroupItem
                      value={option}
                      id={`q${currentQuestion}-option-${idx}`}
                    />
                    <Label
                      htmlFor={`q${currentQuestion}-option-${idx}`}
                      className="text-lg"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex justify-between pt-6 border-t border-gray-100">
                <Button
                  variant="outline"
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestion === 0}
                >
                  &larr; Previous Question
                </Button>

                {currentQuestion < questions.length - 1 ? (
                  <Button onClick={handleNextQuestion}>
                    Next Question &rarr;
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    onClick={handleSubmitExam}
                    className="bg-red-500 hover:bg-red-600 text-white"
                  >
                    Final Submit
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default App;
