import { useEffect, useRef, type ReactNode } from 'react'

const paths = {
  home: 'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2 M7 3v4m10-4v4M3 11h18m-13 5h3',
  file: 'M14 3H5v18h14V8z M14 3v5h5M8 12h8m-8 4h6',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2',
  heart: 'M20 5c-3-3-7-1-8 1-1-2-5-4-8-1s-1 7 8 14c9-7 11-11 8-14Z',
  help: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3h.01',
  shield: 'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6'
}
export type IconName = keyof typeof paths
export function Icon({ name }: { name: IconName }) {
  return <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={paths[name]} /></svg></span>
}
export function Heading({ title, subtitle }: { title: string; subtitle: string }) {
  return <><h2 tabIndex={-1} id="screen-heading">{title}</h2><p className="sub">{subtitle}</p></>
}
export function Shortcut({ icon, title, description, onClick }: { icon: IconName; title: string; description: string; onClick: () => void }) {
  return <button className="shortcut" onClick={onClick}><Icon name={icon} /><strong>{title}</strong><small>{description}</small></button>
}
export function Tip({ children }: { children: ReactNode }) { return <div className="tip">{children}</div> }
export type ModalContent = { title: string; text: string }
export function Modal({ content, onClose }: { content: ModalContent | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (content && dialog && !dialog.open) dialog.showModal()
    if (!content && dialog?.open) dialog.close()
  }, [content])
  return <dialog ref={ref} aria-labelledby="modal-title" aria-describedby="modal-text" onCancel={onClose} onClose={onClose}>
    <h3 id="modal-title">{content?.title}</h3><p id="modal-text">{content?.text}</p>
    <button autoFocus className="primary full" onClick={onClose}>Entendi</button>
  </dialog>
}
