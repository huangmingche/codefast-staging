/** Local Loader contract around the pinned official browser implementation. */
import { z } from 'zod'
export * from './index.ts'
export const name = '@codefast/client-sidebar-right'
export const Config = z.object({}).default({})
