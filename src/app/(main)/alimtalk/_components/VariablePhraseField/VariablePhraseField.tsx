'use client'

import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'
import { phraseNeedsTrailSpace } from '@/lib/fillMessagePhrase'
import * as styles from './VariablePhraseField.css'

const TOKEN_LABEL: Record<string, string> = {
  '{학원명}': '학원명',
  '{강사명}': '선생님 이름',
  '{학생이름}': '학생 이름',
  '{날짜}': '수업 날짜',
  '{반이름}': '반 이름',
  '{수업일}': '수업 날짜',
}

const TOKEN_RE = /(\{[^}]+\})/g

export const VARIABLE_INSERTS: { label: string; token: string }[] = [
  { label: '학원명', token: '{학원명}' },
  { label: '선생님 이름', token: '{강사명}' },
  { label: '학생 이름', token: '{학생이름}' },
  { label: '수업 날짜', token: '{날짜}' },
  { label: '반 이름', token: '{반이름}' },
]

function labelFor(token: string) {
  return TOKEN_LABEL[token] ?? token.slice(1, -1)
}

function createChip(token: string) {
  const chip = document.createElement('span')
  chip.dataset.token = token
  chip.contentEditable = 'false'
  chip.className = styles.chip
  chip.textContent = labelFor(token)
  return chip
}

function serialize(root: HTMLElement) {
  const hasToken = Boolean(root.querySelector('[data-token]'))
  const plain = (root.textContent ?? '').replace(/\u200b/g, '')
  if (!hasToken && plain === '') return ''

  let out = ''
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      out += (node.textContent ?? '').replace(/\u200b/g, '').replace(/\u00a0/g, ' ')
      return
    }
    if (!(node instanceof HTMLElement)) return
    if (node.dataset.token) {
      out += node.dataset.token
      return
    }
    if (node.tagName === 'BR') {
      out += '\n'
      return
    }
    const block = node.tagName === 'DIV' || node.tagName === 'P'
    if (block && out.length > 0 && !out.endsWith('\n')) out += '\n'
    node.childNodes.forEach(walk)
  }
  root.childNodes.forEach(walk)
  return out
}

function appendLine(root: HTMLElement, line: string, lineIndex: number) {
  if (lineIndex > 0) root.appendChild(document.createElement('br'))
  const parts = line.split(TOKEN_RE)
  parts.forEach((part) => {
    if (!part) return
    if (part.startsWith('{') && part.endsWith('}')) {
      root.appendChild(createChip(part))
      return
    }
    root.appendChild(document.createTextNode(part))
  })
}

function renderInto(root: HTMLElement, value: string) {
  root.replaceChildren()
  value.split('\n').forEach((line, index) => appendLine(root, line, index))
}

function selectionInside(root: HTMLElement) {
  const sel = window.getSelection()
  if (!sel || sel.rangeCount === 0) return false
  const node = sel.anchorNode
  return Boolean(node && root.contains(node))
}

function placeCaretAtEnd(root: HTMLElement) {
  const sel = window.getSelection()
  if (!sel) return
  const range = document.createRange()
  range.selectNodeContents(root)
  range.collapse(false)
  sel.removeAllRanges()
  sel.addRange(range)
}

function edgeChar(node: Node | null, edge: 'start' | 'end'): string {
  let current = node
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) {
      const text = (current.textContent ?? '').replace(/\u200b/g, '')
      if (text) return edge === 'end' ? text[text.length - 1] : text[0]
    } else if (current instanceof HTMLElement) {
      if (current.dataset.token) return '}'
      if (current.tagName === 'BR') return '\n'
    }
    current = edge === 'end' ? current.previousSibling : current.nextSibling
  }
  return ''
}

function textFromNode(node: Node, limit: number): string {
  if (limit <= 0) return ''
  if (node.nodeType === Node.TEXT_NODE) {
    return (node.textContent ?? '').replace(/\u200b/g, '').slice(0, limit)
  }
  if (!(node instanceof HTMLElement)) return ''
  if (node.dataset.token) return '{'
  if (node.tagName === 'BR') return '\n'
  let out = ''
  for (const child of Array.from(node.childNodes)) {
    out += textFromNode(child, limit - out.length)
    if (out.length >= limit) break
  }
  return out.slice(0, limit)
}

function textAfter(range: Range, limit: number): string {
  const { startContainer, startOffset } = range
  if (startContainer.nodeType === Node.TEXT_NODE) {
    const raw = (startContainer.textContent ?? '').slice(startOffset).replace(/\u200b/g, '')
    let out = raw.slice(0, limit)
    let sibling = startContainer.nextSibling
    while (sibling && out.length < limit) {
      out += textFromNode(sibling, limit - out.length)
      sibling = sibling.nextSibling
    }
    return out.slice(0, limit)
  }
  let out = ''
  for (let index = startOffset; index < startContainer.childNodes.length && out.length < limit; index += 1) {
    out += textFromNode(startContainer.childNodes[index], limit - out.length)
  }
  return out.slice(0, limit)
}

function neighborChar(range: Range, side: 'before' | 'after'): string {
  const { startContainer, startOffset } = range
  if (startContainer.nodeType === Node.TEXT_NODE) {
    const raw = startContainer.textContent ?? ''
    const slice = side === 'before' ? raw.slice(0, startOffset) : raw.slice(startOffset)
    const text = slice.replace(/\u200b/g, '')
    if (text) return side === 'before' ? text[text.length - 1] : text[0]
    return edgeChar(
      side === 'before' ? startContainer.previousSibling : startContainer.nextSibling,
      side === 'before' ? 'end' : 'start',
    )
  }
  const child =
    side === 'before'
      ? startContainer.childNodes[startOffset - 1] ?? null
      : startContainer.childNodes[startOffset] ?? null
  return edgeChar(child, side === 'before' ? 'end' : 'start')
}

function insertNodesAtCaret(nodes: Node[]) {
  const sel = window.getSelection()
  if (!sel || sel.rangeCount === 0) return
  const range = sel.getRangeAt(0)
  range.deleteContents()
  const frag = document.createDocumentFragment()
  nodes.forEach((node) => frag.appendChild(node))
  const spacer = document.createTextNode('\u200b')
  frag.appendChild(spacer)
  range.insertNode(frag)
  range.setStart(spacer, spacer.textContent?.length ?? 0)
  range.collapse(true)
  sel.removeAllRanges()
  sel.addRange(range)
}

function nodesFromText(text: string) {
  const nodes: Node[] = []
  text.replace(/\r\n/g, '\n').split('\n').forEach((line, index) => {
    if (index > 0) nodes.push(document.createElement('br'))
    line.split(TOKEN_RE).forEach((part) => {
      if (!part) return
      if (part.startsWith('{') && part.endsWith('}')) {
        nodes.push(createChip(part))
        return
      }
      nodes.push(document.createTextNode(part))
    })
  })
  return nodes
}

export type VariablePhraseFieldHandle = {
  insertToken: (token: string) => void
}

interface VariablePhraseFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  ariaLabel: string
  /** 터치로 커서가 풀려도 마지막 자리에 넣고, 커서를 둔 적이 없으면 맨 끝에 넣는다. */
  rememberCaret?: boolean
}

const VariablePhraseField = forwardRef<VariablePhraseFieldHandle, VariablePhraseFieldProps>(
  function VariablePhraseField({ value, onChange, placeholder, ariaLabel, rememberCaret = false }, ref) {
    const editorRef = useRef<HTMLDivElement>(null)
    const lastValue = useRef<string | null>(null)
    const caretRef = useRef<Range | null>(null)

    useEffect(() => {
      if (!rememberCaret) return
      const remember = () => {
        const root = editorRef.current
        const sel = window.getSelection()
        if (!root || !sel || document.activeElement !== root || !selectionInside(root)) return
        caretRef.current = sel.getRangeAt(0).cloneRange()
      }
      document.addEventListener('selectionchange', remember)
      return () => document.removeEventListener('selectionchange', remember)
    }, [rememberCaret])

    const emit = () => {
      const root = editorRef.current
      if (!root) return
      const next = serialize(root)
      lastValue.current = next
      onChange(next)
    }

    useLayoutEffect(() => {
      const root = editorRef.current
      if (!root) return
      if (lastValue.current === value) return
      renderInto(root, value)
      lastValue.current = value
    }, [value])

    useImperativeHandle(ref, () => ({
      insertToken(token: string) {
        const root = editorRef.current
        if (!root) return
        const kept = rememberCaret && !selectionInside(root) ? caretRef.current : null
        const fresh = rememberCaret && !caretRef.current && document.activeElement !== root
        root.focus({ preventScroll: rememberCaret })
        if (fresh) placeCaretAtEnd(root)
        else if (kept && root.contains(kept.startContainer)) {
          const restored = window.getSelection()
          restored?.removeAllRanges()
          restored?.addRange(kept)
        }
        if (!selectionInside(root)) placeCaretAtEnd(root)
        const sel = window.getSelection()
        const range = sel && sel.rangeCount > 0 ? sel.getRangeAt(0) : null
        const nodes: Node[] = []
        if (range) {
          const beforeRange = range.cloneRange()
          beforeRange.collapse(true)
          const afterRange = range.cloneRange()
          afterRange.collapse(false)
          if (neighborChar(beforeRange, 'before') && !/\s/.test(neighborChar(beforeRange, 'before'))) {
            nodes.push(document.createTextNode(' '))
          }
          nodes.push(createChip(token))
          if (phraseNeedsTrailSpace(textAfter(afterRange, 8))) {
            nodes.push(document.createTextNode(' '))
          }
        } else {
          nodes.push(createChip(token))
        }
        insertNodesAtCaret(nodes)
        emit()
      },
    }))

    return (
      <div className={styles.fieldWrap}>
        <div
          ref={editorRef}
          className={styles.field}
          contentEditable
          role="textbox"
          aria-multiline="true"
          aria-label={ariaLabel}
          spellCheck={false}
          onInput={emit}
          onPaste={(event) => {
            event.preventDefault()
            const root = editorRef.current
            if (!root) return
            if (!selectionInside(root)) placeCaretAtEnd(root)
            const text = event.clipboardData.getData('text/plain')
            if (!text) return
            insertNodesAtCaret(nodesFromText(text))
            emit()
          }}
        />
        {value.length === 0 ? <span className={styles.placeholder}>{placeholder}</span> : null}
      </div>
    )
  },
)

export default VariablePhraseField
