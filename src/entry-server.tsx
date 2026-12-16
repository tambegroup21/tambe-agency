import { renderToString } from 'react-dom/server';
import App from './App';
import type { AgencyRoutePath } from './config/servicePages';

export function renderAppToString(routePath: AgencyRoutePath): string {
  return renderToString(<App initialPath={routePath} />);
}
