import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { PAGES, NOT_FOUND, structuredData } from './data/seo'
export { AUDIENCE, SITE_URL } from './data/site'
export { FORMATS } from './data/ads'

export const render = (path: string) =>
  renderToString(<StaticRouter location={path}><App /></StaticRouter>)
