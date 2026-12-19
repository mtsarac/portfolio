import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useI18n } from '../../hooks/useI18n'
import { projects } from '../projects/projectsData'
import { cvFiles } from './cvFiles'
import { completeInput, runCommand, type TerminalContext } from './terminal'

interface TerminalEntry {
  id: number
  command: string
}

export function Terminal() {
  const { t, lang } = useI18n()
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const nextId = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)

  const context: TerminalContext = {
    translate: t,
    projectNames: projects.map((project) => t(`projects.${project.i18nKey}.name`)),
    cvHref: cvFiles[lang],
  }

  const execute = (raw: string) => {
    const command = raw.trim()
    if (!command) return
    if (runCommand(command, context).clear) {
      setEntries([])
    } else {
      setEntries((current) => [...current, { id: nextId.current++, command }])
    }
    setHistory((current) => [...current, command])
    setHistoryIndex(null)
  }

  const executeRef = useRef(execute)

  useEffect(() => {
    executeRef.current = execute
  })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const text = 'whoami'
    let index = 0
    let timer = window.setTimeout(function type() {
      index += 1
      setInput(text.slice(0, index))
      if (index < text.length) {
        timer = window.setTimeout(type, 90)
        return
      }
      timer = window.setTimeout(() => {
        setInput('')
        executeRef.current(text)
      }, 350)
    }, 600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight })
  }, [entries])

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab') {
      const completed = completeInput(input)
      if (completed === input) return
      event.preventDefault()
      setInput(completed)
      return
    }
    if (event.key === 'Escape') {
      inputRef.current?.blur()
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(next)
      setInput(history[next])
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex === null) return
      const next = historyIndex + 1
      if (next >= history.length) {
        setHistoryIndex(null)
        setInput('')
        return
      }
      setHistoryIndex(next)
      setInput(history[next])
    }
  }

  const lines = entries.flatMap((entry) => {
    const result = runCommand(entry.command, context)
    return [
      { key: `${entry.id}-input`, kind: 'input' as const, text: entry.command },
      ...result.output.map((text, index) => ({ key: `${entry.id}-output-${index}`, kind: 'output' as const, text })),
    ]
  })

  return (
    <div
      role="region"
      aria-label="Terminal"
      className="w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 font-mono text-xs shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-1.5 border-b border-neutral-200 px-3 py-2 dark:border-neutral-700" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-2 text-neutral-500 dark:text-neutral-400">terminal</span>
      </div>
      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label={t('terminal.output')}
        tabIndex={0}
        className="h-44 space-y-1 overflow-y-auto px-3 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand dark:focus-visible:outline-brand-light"
      >
        {lines.map((line) => (
          <div
            key={line.key}
            className={
              line.kind === 'input'
                ? 'text-neutral-900 dark:text-neutral-100'
                : 'whitespace-pre-wrap text-neutral-600 dark:text-neutral-400'
            }
          >
            {line.kind === 'input' ? `$ ${line.text}` : line.text}
          </div>
        ))}
      </div>
      <form onSubmit={(event) => { event.preventDefault(); execute(input); setInput('') }} className="flex items-center gap-2 border-t border-neutral-200 px-3 py-2 dark:border-neutral-700">
        <label htmlFor="terminal-input" className="sr-only">
          {t('terminal.commandLabel')}
        </label>
        <span aria-hidden="true" className="text-brand dark:text-brand-light">
          $
        </span>
        <input
          id="terminal-input"
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 rounded-sm bg-transparent text-neutral-900 outline-none placeholder:text-neutral-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-neutral-100 dark:focus-visible:outline-brand-light"
          placeholder={t('terminal.placeholder')}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </form>
    </div>
  )
}
