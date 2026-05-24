"use client";
import { RepoList } from "@/components/github/RepoList";
import { UserCard } from "@/components/github/UserCard";
import { useState, useRef } from "react";

// Quick-access suggestions so users can explore without typing
const SUGGESTIONS = ["torvalds", "gaearon", "sindresorhus", "tj", "yyx990803"];

export default function GithubPage() {
  const [inputValue, setInputValue] = useState("");
  const [username, setUsername] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSearch(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    setUsername(trimmed);
    setInputValue(trimmed);
    inputRef.current?.blur();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    handleSearch(inputValue);
  }

  return (
    <div
      className="min-h-screen bg-base text-primary px-4 py-12"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      {/* Google Fonts — Syne (display) + DM Mono (body) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
      `}</style>

      <div className="max-w-2xl mx-auto">
        {/* Page header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-accent text-xs font-mono tracking-widest uppercase">
              DevPulse
            </span>
            <span className="text-muted text-xs font-mono">/</span>
            <span className="text-secondary text-xs font-mono">github</span>
          </div>
          <h1
            className="text-3xl font-bold text-primary leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            GitHub Explorer
          </h1>
          <p className="mt-1.5 text-secondary text-sm">
            Search any public GitHub profile and their repositories.
          </p>
        </div>

        {/* Search form */}
        <form onSubmit={handleSubmit} className="mb-5">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted font-mono text-sm select-none">
                gh/
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="username"
                autoComplete="off"
                spellCheck={false}
                className="
    w-full pl-10 pr-4 py-3
    bg-surface border border-border
    text-primary text-sm font-mono
    rounded-md outline-none
    placeholder:text-faint
    focus:border-accent-border focus:ring-0
    transition-colors duration-200
  "
              />
            </div>
            <button
              type="submit"
              className="
    px-6 py-3
    bg-accent text-white text-sm font-mono font-semibold
    rounded-md
    hover:bg-accent-hover
    active:scale-[0.98]
    transition-all duration-150
    disabled:opacity-40
  "
              disabled={!inputValue.trim()}
            >
              Search
            </button>
          </div>
        </form>

        {/* Suggestion chips */}
        <div className="flex items-center gap-2 flex-wrap mb-10">
          <span className="text-muted text-xs font-mono">try:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => handleSearch(s)}
              className="
    px-2.5 py-1 text-xs font-mono
    border border-border text-secondary rounded-sm
    hover:border-accent-border hover:text-accent-text
    transition-colors duration-150
  "
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results — only render when a username has been searched */}
        {username && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <UserCard username={username} />
            <RepoList username={username} />
          </div>
        )}

        {/* Empty state */}
        {!username && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4 opacity-20">⌕</div>
            <p className="text-muted text-sm font-mono">
              Enter a GitHub username to begin
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
