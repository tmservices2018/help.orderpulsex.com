'use client'

import { useCallback, useRef, useState } from 'react'
import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react'
import { Node, mergeAttributes } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import { TableKit } from '@tiptap/extension-table'
import { Icon } from '../Icon'

const I = (name: string) => <Icon name={name} size={17} />

/** Placeholders filled by lib/prices.ts when the article is shown. */
const PLAN_PLACEHOLDERS: [string, [string, string][]][] = (
  [['pro', 'Pro, 1 website'], ['pro3', 'Pro, 3 websites'], ['agency', 'Agency']] as const
).map(([code, name]) => [
  name,
  [
    [`{{${code}.yearly}}`, 'Price per year'],
    [`{{${code}.monthly}}`, 'Price per month'],
    [`{{${code}.first_year}}`, 'First-year price for new customers'],
    [`{{${code}.sites}}`, 'Number of websites'],
    [`{{${code}.trial}}`, 'Free trial days'],
  ],
])

/** A coloured tip / note / warning box, stored as <aside data-callout="...">. */
const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',
  defining: true,
  addAttributes() {
    return {
      type: {
        default: 'note',
        parseHTML: (el) => el.getAttribute('data-callout') || 'note',
        renderHTML: (attrs) => ({ 'data-callout': attrs.type }),
      },
    }
  },
  parseHTML() {
    return [{ tag: 'aside[data-callout]' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['aside', mergeAttributes(HTMLAttributes), 0]
  },
})

async function uploadImage(file: File): Promise<string> {
  const body = new FormData()
  body.append('file', file)
  const res = await fetch('/api/admin/upload', { method: 'POST', body })
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string }
  if (!res.ok || !data.url) throw new Error(data.error || 'Upload failed')
  return data.url
}

export function RichEditor({ initial, onChange }: { initial: string; onChange: (html: string) => void }) {
  const [uploading, setUploading] = useState(0)
  const [uploadError, setUploadError] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  const editorRef = useRef<Editor | null>(null)

  const insertFiles = useCallback(async (files: File[], pos?: number) => {
    const images = files.filter((f) => f.type.startsWith('image/'))
    if (!images.length) return false
    setUploadError('')
    for (const file of images) {
      setUploading((n) => n + 1)
      try {
        const src = await uploadImage(file)
        const alt = file.name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ')
        const chain = editorRef.current?.chain().focus()
        if (pos !== undefined) chain?.insertContentAt(pos, { type: 'image', attrs: { src, alt } }).run()
        else chain?.setImage({ src, alt }).run()
      } catch (e) {
        setUploadError((e as Error).message)
      } finally {
        setUploading((n) => n - 1)
      }
    }
    return true
  }, [])

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
      }),
      Image.configure({ inline: false }),
      Placeholder.configure({ placeholder: 'Start writing the article… Paste or drop screenshots straight in.' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      TableKit.configure({ table: { resizable: true } }),
      Callout,
    ],
    content: initial,
    onCreate: ({ editor }) => {
      editorRef.current = editor
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      handlePaste: (_view, event) => {
        const files = Array.from(event.clipboardData?.files || [])
        if (files.some((f) => f.type.startsWith('image/'))) {
          void insertFiles(files)
          return true
        }
        return false
      },
      handleDrop: (view, event) => {
        const files = Array.from((event as DragEvent).dataTransfer?.files || [])
        if (!files.some((f) => f.type.startsWith('image/'))) return false
        event.preventDefault()
        const pos = view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos
        void insertFiles(files, pos)
        return true
      },
    },
  })

  if (!editor) return <div className="rte"><div className="rte-content" style={{ minHeight: 520 }} /></div>
  return (
    <div className="rte">
      <Toolbar editor={editor} onImage={() => fileInput.current?.click()} />
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        multiple
        hidden
        onChange={(e) => {
          void insertFiles(Array.from(e.target.files || []))
          e.target.value = ''
        }}
      />
      <LinkBar editor={editor} />
      <ImageBar editor={editor} />
      <div className="rte-content prose">
        <EditorContent editor={editor} />
      </div>
      {(uploading > 0 || uploadError) && (
        <div className="rte-uploading" role="status">
          {uploading > 0 ? `Uploading ${uploading} image${uploading > 1 ? 's' : ''}…` : <span style={{ color: 'var(--alarm)' }}>{uploadError}</span>}
        </div>
      )}
    </div>
  )
}

function Btn({ on, disabled, title, onClick, children }: { on?: boolean; disabled?: boolean; title: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className={on ? 'on' : ''} disabled={disabled} title={title} aria-label={title} aria-pressed={on} onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      {children}
    </button>
  )
}

function Toolbar({ editor, onImage }: { editor: Editor; onImage: () => void }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      block: e.isActive('heading', { level: 2 }) ? 'h2' : e.isActive('heading', { level: 3 }) ? 'h3' : e.isActive('heading', { level: 4 }) ? 'h4' : 'p',
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      underline: e.isActive('underline'),
      strike: e.isActive('strike'),
      code: e.isActive('code'),
      link: e.isActive('link'),
      bullet: e.isActive('bulletList'),
      ordered: e.isActive('orderedList'),
      quote: e.isActive('blockquote'),
      codeBlock: e.isActive('codeBlock'),
      callout: e.isActive('callout'),
      table: e.isActive('table'),
      center: e.isActive({ textAlign: 'center' }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  })
  const c = () => editor.chain().focus()

  return (
    <div className="rte-toolbar" role="toolbar" aria-label="Formatting">
      <select
        aria-label="Text style"
        value={s.block}
        onChange={(e) => {
          const v = e.target.value
          if (v === 'p') c().setParagraph().run()
          else c().toggleHeading({ level: Number(v.slice(1)) as 2 | 3 | 4 }).run()
        }}
      >
        <option value="p">Paragraph</option>
        <option value="h2">Heading</option>
        <option value="h3">Subheading</option>
        <option value="h4">Small heading</option>
      </select>
      <span className="rte-sep" />
      <Btn title="Bold (Ctrl+B)" on={s.bold} onClick={() => c().toggleBold().run()}><b>B</b></Btn>
      <Btn title="Italic (Ctrl+I)" on={s.italic} onClick={() => c().toggleItalic().run()}><i>I</i></Btn>
      <Btn title="Underline (Ctrl+U)" on={s.underline} onClick={() => c().toggleUnderline().run()}><u>U</u></Btn>
      <Btn title="Strikethrough" on={s.strike} onClick={() => c().toggleStrike().run()}><s>S</s></Btn>
      <Btn title="Inline code" on={s.code} onClick={() => c().toggleCode().run()}>{I('code')}</Btn>
      <Btn
        title="Link (Ctrl+K)"
        on={s.link}
        onClick={() => (s.link ? c().unsetLink().run() : c().setLink({ href: '' }).run())}
      >
        {I('link')}
      </Btn>
      <span className="rte-sep" />
      <Btn title="Bulleted list" on={s.bullet} onClick={() => c().toggleBulletList().run()}>{I('list')}</Btn>
      <Btn title="Numbered list (steps)" on={s.ordered} onClick={() => c().toggleOrderedList().run()}>{I('listOrdered')}</Btn>
      <Btn title="Quote / example" on={s.quote} onClick={() => c().toggleBlockquote().run()}>{I('quote')}</Btn>
      <Btn title="Code block" on={s.codeBlock} onClick={() => c().toggleCodeBlock().run()}>{I('codeBlock')}</Btn>
      <Btn title="Centre text" on={s.center} onClick={() => (s.center ? c().unsetTextAlign().run() : c().setTextAlign('center').run())}>{I('alignCenter')}</Btn>
      <span className="rte-sep" />
      <select
        aria-label="Insert callout"
        value=""
        onChange={(e) => {
          const type = e.target.value
          if (!type) return
          if (s.callout) c().updateAttributes('callout', { type }).run()
          else c().wrapIn('callout', { type }).run()
        }}
      >
        <option value="">{s.callout ? 'Callout type…' : 'Callout…'}</option>
        <option value="tip">Tip (green)</option>
        <option value="note">Note (blue)</option>
        <option value="warning">Warning (amber)</option>
      </select>
      {s.callout && <Btn title="Remove callout" onClick={() => c().lift('callout').run()}>✕ box</Btn>}
      <Btn title="Insert image" onClick={onImage}>{I('image')}</Btn>
      <select
        aria-label="Insert a plan price"
        title="Inserts a placeholder that always shows the current price from Plans and prices, in rupees for readers in India and US dollars elsewhere. Use Preview to see it."
        value=""
        onChange={(e) => {
          if (e.target.value) c().insertContent(e.target.value).run()
        }}
      >
        <option value="">Plan price…</option>
        {PLAN_PLACEHOLDERS.map(([group, items]) => (
          <optgroup key={group} label={group}>
            {items.map(([token, label]) => <option key={token} value={token}>{label}</option>)}
          </optgroup>
        ))}
      </select>
      <Btn title="Insert table" onClick={() => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}>{I('table')}</Btn>
      {s.table && (
        <>
          <Btn title="Add row" onClick={() => c().addRowAfter().run()}>+row</Btn>
          <Btn title="Add column" onClick={() => c().addColumnAfter().run()}>+col</Btn>
          <Btn title="Delete row" onClick={() => c().deleteRow().run()}>−row</Btn>
          <Btn title="Delete column" onClick={() => c().deleteColumn().run()}>−col</Btn>
          <Btn title="Delete table" onClick={() => c().deleteTable().run()}>✕ table</Btn>
        </>
      )}
      <Btn title="Divider" onClick={() => c().setHorizontalRule().run()}>{I('minus')}</Btn>
      <span className="rte-sep" />
      <Btn title="Undo (Ctrl+Z)" disabled={!s.canUndo} onClick={() => c().undo().run()}>{I('undo')}</Btn>
      <Btn title="Redo (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => c().redo().run()}>{I('redo')}</Btn>
    </div>
  )
}

function LinkBar({ editor }: { editor: Editor }) {
  const href = useEditorState({ editor, selector: ({ editor: e }) => (e.isActive('link') ? (e.getAttributes('link').href as string) ?? '' : null) })
  if (href === null) return null
  return (
    <div className="rte-bubble">
      <span className="small muted">Link to</span>
      <input
        key={href}
        className="input"
        defaultValue={href}
        placeholder="https://… or /orderpulsex/article-slug"
        autoFocus={!href}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            const v = (e.target as HTMLInputElement).value.trim()
            if (v) editor.chain().focus().extendMarkRange('link').setLink({ href: v }).run()
          }
        }}
        onBlur={(e) => {
          const v = e.target.value.trim()
          if (v && v !== href) editor.chain().extendMarkRange('link').setLink({ href: v }).run()
          if (!v) editor.chain().extendMarkRange('link').unsetLink().run()
        }}
      />
      <button type="button" className="btn btn-sm" onClick={() => editor.chain().focus().extendMarkRange('link').unsetLink().run()}>Remove link</button>
    </div>
  )
}

function ImageBar({ editor }: { editor: Editor }) {
  const alt = useEditorState({ editor, selector: ({ editor: e }) => (e.isActive('image') ? (e.getAttributes('image').alt as string) ?? '' : null) })
  if (alt === null) return null
  return (
    <div className="rte-bubble">
      <span className="small muted">Image description (alt text)</span>
      <input
        key={alt}
        className="input"
        defaultValue={alt}
        placeholder="Describe what the screenshot shows"
        onBlur={(e) => editor.chain().updateAttributes('image', { alt: e.target.value.trim() }).run()}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            editor.chain().focus().updateAttributes('image', { alt: (e.target as HTMLInputElement).value.trim() }).run()
          }
        }}
      />
      <button type="button" className="btn btn-sm btn-danger" onClick={() => editor.chain().focus().deleteSelection().run()}>Remove image</button>
    </div>
  )
}
