import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
// Assuming you have an instance of axios with an interceptor for security
import useAxiosSecure from "../../CustomHooks/useAxios";

// Initial structure for one empty question
const getEmptyQuestion = () => ({
  question: "",
  option1: "",
  option2: "",
  option3: "",
  option4: "",
  correctAnswer: "",
});

const OnlineExamPageAddAdminBulk = () => {
  const {
    register,
    handleSubmit,
    reset,
    control, // Needed for useFieldArray
    formState: { isSubmitting },
  } =
    // Initialize form with a single question field array
    useForm({
      defaultValues: {
        subjectName: "",
        questions: [getEmptyQuestion()],
      },
    });

  // Hook for dynamic array of fields
  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const [message, setMessage] = useState("");
  const axiosSecure = useAxiosSecure();
  const API_URL = "https://work-two-one.vercel.app/bulk"; // Your bulk post endpoint

  // Custom Tailwind styles (using your saved preferences)
  const styles = {
    container:
      "max-w-4xl mx-auto p-8 border-2 border-indigo-500 bg-gray-800 bg-opacity-80 backdrop-blur-sm shadow-xl rounded-xl text-gray-100", // bg-gray-800, border-indigo-500, backdrop-blur-sm
    card: "bg-gray-900 p-6 rounded-lg shadow-lg border border-gray-700", // bg-gray-900, border-gray-700
    label: "block text-sm font-medium text-gray-300 mb-1", // text-gray-300
    input:
      "w-full p-3 border border-gray-700 rounded-md bg-gray-950 text-gray-200 placeholder-gray-500 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150", // bg-gray-950
    questionTitle: "text-xl font-bold mb-4 text-indigo-400", // text-indigo-400
    optionGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4",
    button:
      "px-6 py-3 text-lg font-semibold text-gray-100 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-150 ease-in-out shadow-lg", // bg-indigo-600, hover:bg-indigo-700
    removeButton:
      "px-3 py-1 text-sm font-medium text-gray-100 bg-pink-500 rounded-lg hover:bg-pink-400 transition duration-150", // bg-pink-500, hover:bg-pink-400
    message: {
      success: "mt-6 p-4 rounded-lg bg-indigo-600 text-gray-100 font-medium",
      error: "mt-6 p-4 rounded-lg bg-pink-500 text-gray-100 font-medium", // Using pink for errors to match your secondary accent
    },
  };

  // The submit handler
  const onSubmit = async (data) => {
    setMessage("");

    const subjectName = data.subjectName.trim();
    if (!subjectName) {
      setMessage("❌ Error: Subject Name is required for all questions.");
      return;
    }

    // --- Core Logic: Filtering and Formatting Data ---
    const finalQuestions = data.questions
      .map((q, index) => {
        const options = [q.option1, q.option2, q.option3, q.option4].filter(
          (opt) => opt.trim() !== ""
        );

        // 1. Check if the question is fully formed (required fields)
        if (
          q.question.trim() &&
          options.length === 4 &&
          q.correctAnswer.trim()
        ) {
          // 2. Client-side validation: Correct Answer must match one option
          if (!options.includes(q.correctAnswer.trim())) {
            setMessage(
              `❌ Validation Error in Question ${
                index + 1
              }: The correct answer must exactly match one of the four options.`
            );
            return null; // Reject this question
          }

          // 3. Structure the data for the API
          return {
            // NOTE: Using a simple timestamp + index for a unique ID placeholder
            id: Date.now() + index,
            subjectName: subjectName,
            question: q.question.trim(),
            options: options,
            answer: q.correctAnswer.trim(),
          };
        }
        return null; // Discard incomplete or empty questions
      })
      .filter((q) => q !== null); // Remove all rejected (null) entries

    // Check if any valid questions remain after filtering
    if (finalQuestions.length === 0) {
      setMessage(
        "⚠️ Warning: No complete and valid questions were entered. Please fill in all fields (Question, 4 Options, Correct Answer) for at least one row."
      );
      return;
    }

    try {
      // 4. Post the filtered array of valid questions
      const res = await axiosSecure.post(API_URL, finalQuestions);

      if (res.data.success) {
        setMessage(
          `✅ Success! Successfully posted ${finalQuestions.length} question(s) under the subject '${subjectName}'.`
        );
        // Reset the form with one empty field
        reset({ subjectName: "", questions: [getEmptyQuestion()] });
      } else {
        setMessage(
          `❌ Server Error: ${res.data.message || "Failed to post questions."}`
        );
      }
    } catch (error) {
      console.error("Post Error:", error);
      setMessage(
        `❌ Post Failed. Network or server issue. (Error: ${
          error.response?.status || "Unknown"
        })`
      );
    }
  };

  // --- JSX Rendering ---
  return (
    <div className={styles.container}>
      <h1 className="text-3xl font-extrabold text-indigo-400 mb-6 border-b border-gray-700 pb-3">
        📚 Bulk Add Exam Questions
      </h1>
      <p className="text-gray-400 mb-6">
        Enter multiple questions for the same subject below. Incomplete
        questions will be ignored during submission.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* GLOBAL SUBJECT NAME INPUT */}
        <div className={styles.card}>
          <label htmlFor="subjectName" className={styles.label}>
            <span className="text-indigo-400 font-bold">REQUIRED:</span> Subject
            Name / Category for ALL questions
          </label>
          <input
            id="subjectName"
            type="text"
            placeholder="e.g., Philosophy Basics"
            className={styles.input}
            {...register("subjectName", { required: true })}
          />
        </div>

        {/* DYNAMIC QUESTION LIST */}
        <div className="space-y-6">
          {fields.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.card} border-indigo-500 border`}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className={`${styles.questionTitle} text-lg`}>
                  Question #{index + 1}
                </h2>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className={styles.removeButton}
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* Question Text */}
              <div className="mb-4">
                <label
                  htmlFor={`questions[${index}].question`}
                  className={styles.label}
                >
                  Question Text
                </label>
                <input
                  id={`questions[${index}].question`}
                  type="text"
                  placeholder="Write the question here..."
                  className={styles.input}
                  {...register(`questions[${index}].question`)}
                />
              </div>

              {/* Options Input (4 fields) */}
              <div className="space-y-4">
                <p className="text-gray-400 text-sm">Options (A, B, C, D)</p>
                <div className={styles.optionGrid}>
                  {/* Options 1-4 */}
                  {["option1", "option2", "option3", "option4"].map(
                    (opt, optIndex) => (
                      <div key={opt}>
                        <label
                          htmlFor={`questions[${index}].${opt}`}
                          className={styles.label}
                        >
                          Option {optIndex + 1}
                        </label>
                        <input
                          id={`questions[${index}].${opt}`}
                          type="text"
                          placeholder={`Option ${optIndex + 1}`}
                          className={styles.input}
                          {...register(`questions[${index}].${opt}`)}
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Correct Answer Input */}
              <div className="mt-6">
                <label
                  htmlFor={`questions[${index}].correctAnswer`}
                  className={styles.label}
                >
                  <span className="text-pink-400 font-semibold">
                    Correct Answer
                  </span>{" "}
                  (Must match one option exactly)
                </label>
                <input
                  id={`questions[${index}].correctAnswer`}
                  type="text"
                  placeholder="Paste the exact text of the correct option here"
                  className={styles.input}
                  {...register(`questions[${index}].correctAnswer`)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Add Question Button */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => append(getEmptyQuestion())}
            className={`${styles.button} w-auto`}
          >
            ➕ Add Another Question
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`${styles.button} w-full`}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Submitting All Valid Questions..."
            : `Submit All (${fields.length} Rows)`}
        </button>
      </form>

      {/* Submission Message */}
      {message && (
        <div
          className={
            message.startsWith("❌") || message.startsWith("⚠️")
              ? styles.message.error
              : styles.message.success
          }
          role="alert"
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default OnlineExamPageAddAdminBulk;
