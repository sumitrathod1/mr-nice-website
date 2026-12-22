import { TAXI_ENABLED } from "@/config/site";

export type Faq = { question: string; answer: string };

/** Home page FAQs. Answers are placeholders: see CONTENT-TODO.md. */
export const HOME_FAQS: Faq[] = [
  {
    question: "What documents do I need to rent a car or bike?",
    answer: "[FAQ ANSWER: documents needed]",
  },
  {
    question: "Is there a security deposit?",
    answer: "[FAQ ANSWER: deposit amount and how it is returned]",
  },
  {
    question: "Can I pick up the vehicle at Mopa or Dabolim airport?",
    answer: "[FAQ ANSWER: airport pickup and any extra charge]",
  },
  {
    question: "Can you bring the vehicle to my hotel?",
    answer: "[FAQ ANSWER: hotel delivery areas and charges]",
  },
  TAXI_ENABLED
    ? {
        question: "How do I book a taxi?",
        answer: "[FAQ ANSWER: taxi booking steps and how fares are set]",
      }
    : {
        question: "How do I pay?",
        answer: "[FAQ ANSWER: payment methods and when to pay]",
      },
];
