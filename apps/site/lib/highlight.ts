import 'server-only';
import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki';

// Token colors come from CSS variables (set in app/site.css from the Bezel tokens), so code
// blocks follow the theme switcher without rendering twice.
const theme = createCssVariablesTheme({ name: 'tritium', variablePrefix: '--shiki-', fontStyle: true });

let highlighter: Promise<Highlighter> | undefined;

export async function highlight(code: string, lang: 'tsx' | 'bash' | 'css' | 'json' = 'tsx') {
  highlighter ??= createHighlighter({ themes: [theme], langs: ['tsx', 'bash', 'css', 'json'] });
  return (await highlighter).codeToHtml(code, { lang, theme: 'tritium' });
}
