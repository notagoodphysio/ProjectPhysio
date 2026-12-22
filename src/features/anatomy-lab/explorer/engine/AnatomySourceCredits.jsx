import { useId, useRef } from 'react'
import { Info, X } from 'lucide-react'

const dialogStyles = {
  width: 'min(480px, calc(100% - 32px))',
  maxWidth: 'calc(100% - 32px)',
  maxHeight: 'min(80dvh, 680px)',
  boxSizing: 'border-box',
  margin: 'auto',
  padding: '0',
  border: '1px solid #DCCBE9',
  borderRadius: '16px',
  background: '#FAF8F4',
  color: '#49345F',
  boxShadow: '0 20px 65px rgba(36, 26, 48, .35)',
  overflow: 'auto',
  fontFamily: 'inherit',
  fontSize: '14px',
  textAlign: 'left',
  lineHeight: 1.65,
}

const linkStyle = {
  color: '#49345F',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  overflowWrap: 'anywhere',
}

function SourceLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  )
}

/**
 * Shared attribution interface for a model asset. Pass explicit model metadata
 * per system; do not assume all anatomical models use the same licence.
 */
export default function AnatomySourceCredits({ model }) {
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const titleId = useId()

  function openSources() {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={openSources}
        disabled={true}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          minHeight: '44px',
          padding: '4px 9px',
          border: 'none',
          background: 'transparent',
          color: '#E8DDCA',
          font: 'inherit',
          fontWeight: 600,
          textDecoration: 'underline',
          textUnderlineOffset: '3px',
          cursor: 'pointer',
        }}
      >
        <Info size={14} aria-hidden="true" />
        Sources &amp; licences
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => triggerRef.current?.focus()}
        style={dialogStyles}
      >
        <header style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: '12px',
          padding: '12px 16px',
          borderBottom: '1px solid #E5DDEA',
        }}>
          <h2 id={titleId} style={{ fontSize: '18px', margin: 0 }}>
            Sources &amp; licences
          </h2>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close sources and licences"
              style={{
                width: '44px', height: '44px',
                display: 'grid', placeItems: 'center',
                background: '#F4EFF8', border: '1px solid #DCCBE9',
                borderRadius: '10px', color: '#49345F',
                cursor: 'pointer',
              }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </header>
        <div style={{ padding: '16px', display: 'grid', gap: '12px' }}>
          <section aria-label="Model attribution">
            <h3 style={{ margin: '0 0 8px', fontSize: '15px' }}>{model.title}</h3>
            <p style={{ margin: '0 0 12px' }}>{model.attribution}</p>
            <ul style={{ margin: 0, paddingInlineStart: '20px' }}>
              {model.sources.map(source => (
                <li key={source.url}>
                  <SourceLink href={source.url}>{source.label}</SourceLink>
                  {source.licence && (
                    <> — <SourceLink href={source.licence.url}>{source.licence.label}</SourceLink></>
                  )}
                </li>
              ))}
            </ul>
          </section>
          <section aria-label="Asset licence" style={{
            background: '#F4EFF8', border: '1px solid #DCCBE9',
            borderRadius: '10px', padding: '12px',
          }}>
            <h3 style={{ margin: '0 0 6px', fontSize: '14px' }}>Model licence</h3>
            <p style={{ margin: '0 0 8px' }}>
              <SourceLink href={model.licence.url}>{model.licence.label}</SourceLink>
              {' · '}{model.reuseNotice}
            </p>
            <SourceLink href={model.licenceFile}>Full model licence and attribution</SourceLink>
          </section>
          <section>
            <h3 style={{ margin: '0 0 6px', fontSize: '14px' }}>Modifications and review</h3>
            <p style={{ margin: '0 0 8px' }}>{model.modificationNotice}</p>
            <p style={{ margin: 0 }}>{model.reviewNotice}</p>
          </section>
          <p style={{ margin: 0, fontSize: '12px' }}>
            The NOTAGOODPHYSIO viewer and academic workspace are separate from the
            underlying model. Individual imaging references retain their own source
            and licence information.
          </p>
        </div>
      </dialog>
    </>
  )
}
