"use client";

import { useState } from "react";
import Image from "next/image";

type Personality = "bold" | "cozy" | "zen" | "nightowl" | "artisan";

interface Answer {
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface PersonalityInfo {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

const personalities: Record<Personality, PersonalityInfo> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/espresso-bold.jpg",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/coffee-cozy.jpg",
  },
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/coffee-minimal.jpg",
  },
  nightowl: {
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Sleep is optional",
    image: "/coffee-night.jpg",
  },
  artisan: {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/coffee-pourover.jpg",
  },
};

const questions: Question[] = [
  {
    question: "What's your ideal Saturday morning?",
    answers: [
      { text: "Sunrise hike or something adventurous", personality: "bold" },
      { text: "Slow morning with a book and blanket", personality: "cozy" },
      { text: "Quiet meditation or yoga", personality: "zen" },
      { text: "Sleep in until noon", personality: "nightowl" },
      { text: "Check out that new brunch spot everyone's talking about", personality: "artisan" },
    ],
  },
  {
    question: "How do you approach a vacation?",
    answers: [
      { text: "Jam-packed itinerary, see everything", personality: "bold" },
      { text: "Cozy cabin, no plans needed", personality: "cozy" },
      { text: "Solo retreat, disconnect completely", personality: "zen" },
      { text: "Nightlife and late dinners", personality: "nightowl" },
      { text: "Research the best local spots like a local", personality: "artisan" },
    ],
  },
  {
    question: "It's Friday night. What are you doing?",
    answers: [
      { text: "Something spontaneous - concert, road trip, who knows", personality: "bold" },
      { text: "Movie night at home with comfort food", personality: "cozy" },
      { text: "Quiet evening, early to bed", personality: "zen" },
      { text: "Night's just getting started at 10pm", personality: "nightowl" },
      { text: "That new speakeasy with the craft cocktails", personality: "artisan" },
    ],
  },
  {
    question: "What's your work style?",
    answers: [
      { text: "Thrive under pressure, love a challenge", personality: "bold" },
      { text: "Steady and reliable, no drama", personality: "cozy" },
      { text: "Focused deep work, no distractions", personality: "zen" },
      { text: "Most productive after everyone else leaves", personality: "nightowl" },
      { text: "Quality over quantity, every detail matters", personality: "artisan" },
    ],
  },
  {
    question: "Pick a meal:",
    answers: [
      { text: "Street food from a food truck you've never tried", personality: "bold" },
      { text: "Mom's recipe, the one that tastes like home", personality: "cozy" },
      { text: "Simple grain bowl, clean ingredients", personality: "zen" },
      { text: "Late-night diner at 2am", personality: "nightowl" },
      { text: "Chef's tasting menu, the full experience", personality: "artisan" },
    ],
  },
  {
    question: "How do you recharge?",
    answers: [
      { text: "Doing something active - sports, hiking, moving", personality: "bold" },
      { text: "Comfort zone: familiar places, familiar people", personality: "cozy" },
      { text: "Solitude and silence", personality: "zen" },
      { text: "Staying up late with my own thoughts", personality: "nightowl" },
      { text: "Learning something new, going down rabbit holes", personality: "artisan" },
    ],
  },
];

type Screen = "start" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (personality: Personality) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  };

  const calculateResults = () => {
    const counts: Record<Personality, number> = {
      bold: 0,
      cozy: 0,
      zen: 0,
      nightowl: 0,
      artisan: 0,
    };

    answers.forEach((answer) => {
      counts[answer]++;
    });

    const total = answers.length;
    const results = Object.entries(counts)
      .map(([personality, count]) => ({
        personality: personality as Personality,
        percentage: Math.round((count / total) * 100),
        count,
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  };

  const handleRestart = () => {
    setScreen("start");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  if (screen === "start") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">
          PERSONALITY QUIZ
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 max-w-lg leading-tight">
          What&apos;s Your Coffee Personality?
        </h1>
        <p className="text-white/60 text-center mb-12 max-w-md">
          Answer 6 questions to discover which coffee matches your vibe
        </p>
        <button
          onClick={handleStart}
          className="px-8 py-4 border border-white/20 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-[#0a0a0a] transition-all"
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (screen === "quiz") {
    const question = questions[currentQuestion];
    return (
      <div className="min-h-screen flex flex-col px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-8">
            QUESTION {currentQuestion + 1} OF {questions.length}
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            {question.question}
          </h2>
          <div className="w-full space-y-3">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer.personality)}
                className="answer-option w-full text-left px-6 py-4 text-white/90"
              >
                {answer.text}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`progress-dot ${
                index === currentQuestion
                  ? "active"
                  : index < currentQuestion
                  ? "completed"
                  : ""
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  const results = calculateResults();
  const topResult = results[0];
  const topPersonality = personalities[topResult.personality];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4 text-center">
          YOUR RESULT
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-2">
          {topPersonality.name}
        </h1>
        <p className="text-white/60 text-center mb-8 italic">
          &ldquo;{topPersonality.tagline}&rdquo;
        </p>

        <div className="relative w-full aspect-[16/9] mb-8 overflow-hidden">
          <Image
            src={topPersonality.image}
            alt={topPersonality.coffee}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">
            YOUR COFFEE
          </p>
          <p className="text-xl font-semibold">{topPersonality.coffee}</p>
        </div>

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-6 text-center">
            FULL BREAKDOWN
          </p>
          <div className="space-y-4">
            {results.map((result) => {
              const info = personalities[result.personality];
              return (
                <div
                  key={result.personality}
                  className={`flex items-center gap-4 p-4 ${
                    result.personality === topResult.personality
                      ? "border border-white/30"
                      : "border border-white/10"
                  }`}
                >
                  <div className="relative w-16 h-16 flex-shrink-0 overflow-hidden">
                    <Image
                      src={info.image}
                      alt={info.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold">{info.name}</p>
                    <p className="text-sm text-white/50">{info.coffee}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{result.percentage}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleRestart}
            className="px-8 py-4 border border-white/20 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-[#0a0a0a] transition-all"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    </div>
  );
}
