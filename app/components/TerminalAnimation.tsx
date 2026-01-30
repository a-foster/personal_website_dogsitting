'use client';

import { useEffect, useState } from 'react';

const commands = [
  { command: 'whoami', output: ['adam.foster'] },
  { command: 'cat skills.txt', output: ['Platform Engineering', 'Kubernetes | Terraform | GitOps'] },
  { command: 'uptime', output: ['10+ years in tech'] },
];

export default function TerminalAnimation() {
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentCommand = commands[currentCommandIndex].command;

    // Typing animation
    if (isTyping && typedText.length < currentCommand.length) {
      const timeout = setTimeout(() => {
        setTypedText(currentCommand.slice(0, typedText.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    }

    // Show output after typing is complete
    if (typedText.length === currentCommand.length && !showOutput) {
      const timeout = setTimeout(() => {
        setShowOutput(true);
      }, 300);
      return () => clearTimeout(timeout);
    }

    // Move to next command after showing output
    if (showOutput) {
      const timeout = setTimeout(() => {
        const nextIndex = (currentCommandIndex + 1) % commands.length;
        setCurrentCommandIndex(nextIndex);
        setTypedText('');
        setShowOutput(false);
        setIsTyping(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [typedText, showOutput, currentCommandIndex, isTyping]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-lg overflow-hidden border border-dark-border shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-dark-elevated px-4 py-3 flex items-center gap-2 border-b border-dark-border">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27ca3f]"></div>
          </div>
          <span className="text-dark-text-muted text-sm ml-2 font-mono">terminal</span>
        </div>

        {/* Terminal Content */}
        <div className="bg-[#0d0d0d] p-4 font-mono text-sm h-[220px] overflow-hidden">
          {/* Previous commands */}
          {commands.slice(0, currentCommandIndex).map((cmd, index) => (
            <div key={index} className="mb-3">
              <div className="text-dark-text-muted">
                <span className="text-[#27ca3f]">$</span>{' '}
                <span className="text-accent-primary">{cmd.command}</span>
              </div>
              {cmd.output.map((line, lineIndex) => (
                <div key={lineIndex} className="text-dark-text-primary ml-2">
                  {line}
                </div>
              ))}
            </div>
          ))}

          {/* Current command being typed */}
          <div className="mb-3">
            <div className="text-dark-text-muted">
              <span className="text-[#27ca3f]">$</span>{' '}
              <span className="text-accent-primary">{typedText}</span>
              {!showOutput && (
                <span className="inline-block w-2 h-4 bg-accent-primary ml-0.5 align-middle animate-pulse"></span>
              )}
            </div>
            {showOutput && (
              <div className="animate-fadeIn">
                {commands[currentCommandIndex].output.map((line, lineIndex) => (
                  <div key={lineIndex} className="text-dark-text-primary ml-2">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Blinking cursor at the end */}
          {showOutput && (
            <div className="text-dark-text-muted">
              <span className="text-[#27ca3f]">$</span>{' '}
              <span className="inline-block w-2 h-4 bg-accent-primary ml-0.5 align-middle animate-pulse"></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
