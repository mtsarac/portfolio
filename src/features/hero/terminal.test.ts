import { describe, expect, it } from 'vitest'
import { completeInput, runCommand } from './terminal'

const context = {
  translate: (key: string) => key,
  projectNames: ['Backup Platform', 'Kaydetmail'],
  cvHref: '/cv/example.pdf',
}

describe('completeInput', () => {
  it('completes a unique command prefix', () => {
    expect(completeInput('who')).toBe('whoami')
  })

  it('adds a space after a command that takes an argument', () => {
    expect(completeInput('ls')).toBe('ls ')
  })

  it('completes the arguments of ls and cat', () => {
    expect(completeInput('ls pro')).toBe('ls projects')
    expect(completeInput('cat c')).toBe('cat cv')
  })

  it('keeps an unknown prefix unchanged', () => {
    expect(completeInput('rm')).toBe('rm')
    expect(completeInput('ls nothing')).toBe('ls nothing')
  })
})

describe('runCommand', () => {
  it('lists project names', () => {
    expect(runCommand('ls projects', context).output).toEqual(['Backup Platform', 'Kaydetmail'])
  })

  it('prints the CV path', () => {
    expect(runCommand('cat cv', context).output).toEqual(['hero.cv: /cv/example.pdf'])
  })

  it('reports an unknown command', () => {
    expect(runCommand('nope', context).output[0]).toBe('nope: terminal.error.notFound')
  })

  it('clears the terminal', () => {
    expect(runCommand('clear', context)).toEqual({ output: [], clear: true })
  })
})
