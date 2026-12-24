import { useCallback, useState } from 'react';

/**
 * Reusable DialogueManager hook.
 * Manages active state, line stepping, choice branching, and outcome completion.
 * Designed for easy extension with reputation, quests, rewards, and penalties.
 */
export function useDialogueManager({ onChoiceSelected, onConversationComplete } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState('opening'); // 'opening' | 'choice' | 'react' | 'outcome'
  const [lineIndex, setLineIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);

  const openDialogue = useCallback(() => {
    setIsOpen(true);
    setPhase('opening');
    setLineIndex(0);
    setSelectedChoice(null);
  }, []);

  const closeDialogue = useCallback(() => {
    setIsOpen(false);
    setPhase('opening');
    setLineIndex(0);
    setSelectedChoice(null);
  }, []);

  const advanceLine = useCallback(
    (conversation) => {
      if (!conversation) return;
      if (phase === 'opening') {
        if (lineIndex < conversation.opening.length - 1) {
          setLineIndex((i) => i + 1);
        } else {
          setPhase('choice');
        }
      } else if (phase === 'react' && selectedChoice) {
        if (lineIndex < selectedChoice.react.length - 1) {
          setLineIndex((i) => i + 1);
        } else {
          setPhase('outcome');
        }
      }
    },
    [phase, lineIndex, selectedChoice]
  );

  const chooseOption = useCallback(
    (choice) => {
      setSelectedChoice(choice);
      setPhase('react');
      setLineIndex(0);
      if (onChoiceSelected) onChoiceSelected(choice);
    },
    [onChoiceSelected]
  );

  const finishConversation = useCallback(() => {
    const choice = selectedChoice;
    closeDialogue();
    if (onConversationComplete) onConversationComplete(choice);
  }, [selectedChoice, closeDialogue, onConversationComplete]);

  return {
    isOpen,
    phase,
    lineIndex,
    selectedChoice,
    openDialogue,
    closeDialogue,
    advanceLine,
    chooseOption,
    finishConversation
  };
}
