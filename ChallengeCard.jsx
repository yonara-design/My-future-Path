import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Zap, Medal, Star } from "lucide-react";

const medalColors = {
  bronze: "from-amber-700 to-amber-600",
  prata: "from-slate-400 to-slate-300",
  ouro: "from-yellow-500 to-yellow-400",
};

const difficultyStyles = {
  iniciante: { bg: "bg-emerald-500/10", text: "text-emerald-400", label: "Iniciante" },
  intermediario: { bg: "bg-amber-500/10", text: "text-amber-400", label: "Intermediário" },
  avancado: { bg: "bg-rose-500/10", text: "text-rose-400", label: "Avançado" },
};

export default function ChallengeCard({ challenge, isCompleted, onComplete }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const diff = difficultyStyles[challenge.difficulty] || difficultyStyles.iniciante;

  const handleAnswer = (option, index) => {
    if (showResult || isCompleted) return;
    setSelectedOption(index);
    setIsCorrect(option.is_correct);
    setShowResult(true);

    if (option.is_correct) {
      setTimeout(() => {
        onComplete(challenge);
      }, 1500);
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setShowResult(false);
    setIsCorrect(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border transition-all duration-300 ${
        isCompleted
          ? "bg-emerald-500/5 border-emerald-500/20"
          : "bg-white/[0.03] border-white/[0.06]"
      }`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Badge className={`${diff.bg} ${diff.text} border-0 text-xs`}>
              {diff.label}
            </Badge>
            {challenge.medal && (
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r ${medalColors[challenge.medal]} text-white text-xs font-bold`}>
                <Medal className="w-3 h-3" />
                {challenge.medal}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1 text-violet-400">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs font-bold">+{challenge.xp_reward || 50} XP</span>
          </div>
        </div>

        <h4 className="text-lg font-semibold text-white mb-2">{challenge.title}</h4>
        <p className="text-sm text-slate-400 mb-1">{challenge.description}</p>
        <p className="text-sm text-slate-300 mt-3 mb-5 leading-relaxed">{challenge.question}</p>

        {isCompleted ? (
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Desafio completado!</span>
          </div>
        ) : (
          <div className="space-y-2">
            {challenge.options?.map((option, i) => {
              let optionStyle = "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.15] text-slate-300";
              
              if (showResult && selectedOption === i) {
                optionStyle = option.is_correct
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/30 text-rose-300";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(option, i)}
                  disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${optionStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-medium">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm">{option.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence>
          {showResult && !isCompleted && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4"
            >
              <div className={`p-4 rounded-xl ${isCorrect ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-rose-500/10 border border-rose-500/20"}`}>
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${isCorrect ? "text-emerald-300" : "text-rose-300"}`}>
                      {isCorrect ? "Excelente!" : "Não foi dessa vez..."}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {challenge.options?.[selectedOption]?.feedback}
                    </p>
                    {!isCorrect && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleRetry}
                        className="mt-2 text-rose-300 hover:text-rose-200 hover:bg-rose-500/10"
                      >
                        Tentar novamente
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}