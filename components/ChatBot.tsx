"use client";

import { useState } from "react";
import { laptopFAQ, phoneFAQ } from "../data/chatbot";

interface Props {
  equipment: string | null;
}

export default function ChatBot({ equipment }: Props) {
  const [open, setOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState("");

  const faqs =
    equipment === "Laptop"
      ? laptopFAQ
      : equipment === "Cell Phone"
      ? phoneFAQ
      : [];

  return (
    <>
      {/* Floating Button */}

      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: 25,
          right: 25,
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "none",
          background: "#22c55e",
          color: "white",
          fontSize: 16,
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
          zIndex: 9999,
        }}
      >
        Help
      </button>

      {/* Chat Window */}

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 100,
            right: 25,
            width: 360,
            maxHeight: "75vh",
            overflowY: "auto",
            background: "#172033",
            borderRadius: 18,
            padding: 20,
            color: "white",
            boxShadow: "0 10px 35px rgba(0,0,0,.45)",
            border: "1px solid #334155",
            zIndex: 9999,
          }}
        >
          {/* Header */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: 22,
              }}
            >
              AR Assistant
            </h2>

            <button
              onClick={() => setOpen(false)}
              style={{
                border: "none",
                background: "transparent",
                color: "white",
                cursor: "pointer",
                fontSize: 22,
              }}
            >
              ×
            </button>
          </div>

          {/* Equipment */}

          <div
            style={{
              marginBottom: 18,
              color: "#94a3b8",
              fontSize: 14,
            }}
          >
            Equipment:
            <strong
              style={{
                color: "white",
                marginLeft: 5,
              }}
            >
              {equipment ?? "None"}
            </strong>
          </div>

          {!equipment && (
            <div
              style={{
                color: "#94a3b8",
                lineHeight: 1.7,
              }}
            >
              Detect a Laptop or Cell Phone to load troubleshooting
              questions.
            </div>
          )}

          {equipment && (
            <>
              <h3
                style={{
                  marginTop: 0,
                  marginBottom: 12,
                }}
              >
                Frequently Asked Questions
              </h3>

              {faqs.map((faq, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedQuestion(faq.question);
                    setSelectedAnswer(faq.answer);
                  }}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    marginBottom: 10,
                    padding: 12,
                    borderRadius: 10,
                    border: "1px solid #334155",
                    background: "#1e293b",
                    color: "white",
                    cursor: "pointer",
                    transition: ".2s",
                  }}
                >
                  {faq.question}
                </button>
              ))}

              {selectedAnswer && (
                <div
                  style={{
                    marginTop: 20,
                    padding: 16,
                    background: "#0f172a",
                    borderRadius: 12,
                    border: "1px solid #22c55e",
                  }}
                >
                  <div
                    style={{
                      color: "#22c55e",
                      fontWeight: "bold",
                      marginBottom: 10,
                    }}
                  >
                    {selectedQuestion}
                  </div>

                  <div
                    style={{
                      whiteSpace: "pre-line",
                      color: "#e2e8f0",
                      lineHeight: 1.7,
                    }}
                  >
                    {selectedAnswer}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}