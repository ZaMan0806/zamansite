import type { Metadata } from 'next'
import { Editor } from './Editor'

export const metadata: Metadata = {
  title: '글쓰기',
  robots: { index: false, follow: false },
}

export default function WritePage() {
  return <Editor />
}
