export interface TerminalContext {
  translate: (key: string) => string
  projectNames: string[]
  cvHref: string
}

export interface CommandResult {
  output: string[]
  clear: boolean
}

const COMMANDS = ['help', 'whoami', 'ls', 'cat', 'clear']

const ARGUMENTS: Record<string, string> = {
  ls: 'projects',
  cat: 'cv',
}

function commonPrefix(a: string, b: string): string {
  let index = 0
  while (index < a.length && index < b.length && a[index] === b[index]) index += 1
  return a.slice(0, index)
}

export function completeInput(input: string): string {
  const [command, ...rest] = input.split(' ')

  if (rest.length === 0) {
    const matches = COMMANDS.filter((candidate) => candidate.startsWith(command))
    if (matches.length === 0) return input
    const completed = matches.reduce(commonPrefix)
    return ARGUMENTS[completed] ? `${completed} ` : completed
  }

  const argument = rest.join(' ')
  const expected = ARGUMENTS[command]
  if (!expected || !expected.startsWith(argument)) return input
  return `${command} ${expected}`
}

export function runCommand(input: string, context: TerminalContext): CommandResult {
  const { translate } = context
  const [command, ...rest] = input.trim().split(/\s+/)
  const argument = rest.join(' ')

  if (command === 'help') {
    return {
      clear: false,
      output: [
        `help          ${translate('terminal.help.help')}`,
        `whoami        ${translate('terminal.help.whoami')}`,
        `ls projects   ${translate('terminal.help.ls')}`,
        `cat cv        ${translate('terminal.help.cat')}`,
        `clear         ${translate('terminal.help.clear')}`,
      ],
    }
  }

  if (command === 'whoami') {
    return {
      clear: false,
      output: [
        context.translate('hero.title'),
        context.translate('hero.subtitle'),
        context.translate('hero.description'),
        context.translate('hero.status'),
      ],
    }
  }

  if (command === 'ls') {
    if (argument === '' || argument === 'projects') {
      return { clear: false, output: context.projectNames }
    }
    return { clear: false, output: [`ls: ${argument}: ${translate('terminal.error.noAccess')}`] }
  }

  if (command === 'cat') {
    if (argument === 'cv') {
      return { clear: false, output: [`${context.translate('hero.cv')}: ${context.cvHref}`] }
    }
    if (argument === '') {
      return { clear: false, output: [`cat: ${translate('terminal.error.missingOperand')}`] }
    }
    return { clear: false, output: [`cat: ${argument}: ${translate('terminal.error.noFile')}`] }
  }

  if (command === 'clear') return { clear: true, output: [] }

  return {
    clear: false,
    output: [`${command}: ${translate('terminal.error.notFound')}`, translate('terminal.error.hint')],
  }
}
