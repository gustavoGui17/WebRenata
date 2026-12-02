import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import Social from '../social/Social.jsx'
import { Icon } from '../symbols/Symbols.jsx'
import { Label, PrimaryButton, Wrap } from '../shared/Shared.js'

const ContactSection = styled.section`
  border-top: 1px solid #d9e3d2;
  background: var(--cream);
  color: var(--ink);

  ${Label} {
    color: var(--violet);
  }
`

const ContactGrid = styled(Wrap)`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 30rem);
  gap: clamp(2rem, 6vw, 7rem);
  align-items: center;
  padding-block: clamp(3rem, 6vw, 6rem) clamp(2rem, 4vw, 4rem);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
`

const ContactIntro = styled.div`
  h2 {
    max-width: 17ch;
    line-height: 1.23;
  }

  h2 span {
    position: relative;
    display: inline-block;
  }

  h2 svg {
    position: absolute;
    left: 0;
    bottom: -.07em;
    width: 100%;
    height: .22em;
    fill: var(--peach);
  }
`

const IntroText = styled.p`
  max-width: 50ch;
  margin-top: 1.25rem;
  color: var(--muted);
`

const ContactOptions = styled.div`
  border: 1px solid #dee6da;
  border-radius: 1.15rem;
  background: var(--paper);
  color: var(--ink);
  padding: clamp(1.1rem, 2.6vw, 2.25rem);

  h3 {
    margin-bottom: .9rem;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  li {
    border-top: 1px solid #d9ddcd;
  }

  button {
    display: grid;
    grid-template-columns: 1.9rem minmax(0, 1fr);
    align-items: center;
    gap: .9rem;
    width: 100%;
    padding: .8rem .35rem;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-align: left;
    cursor: pointer;

    &:hover {
      background: #fffdf6;

      strong {
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }
  }

  svg {
    width: 1.65rem;
    height: 1.65rem;
    color: var(--violet);
  }

  strong,
  small {
    display: block;
  }

  small {
    font-size: .9rem;
    color: var(--muted);
  }
`

const ContactFooter = styled(Wrap)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: .75rem 2rem;
  border-top: 1px solid #d9dfd3;
  padding-block: 1.2rem;
`

const EmailLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;

  svg {
    flex: none;
    width: 1.25rem;
    height: 1.25rem;
    color: #28576a;
  }
`

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: #18384599;
`

const Modal = styled.div`
  width: min(100%, 34rem);
  max-height: calc(100vh - 2rem);
  overflow-y: auto;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: 1rem;
  background: var(--paper);
  box-shadow: 0 24px 60px #102c3840;
`

const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;

  h3 {
    margin: 0;
  }

  p {
    margin-top: .5rem;
    color: var(--muted);
  }
`

const CloseButton = styled.button`
  flex: none;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
`

const EmailForm = styled.form`
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;

  label {
    display: grid;
    gap: .35rem;
    font-weight: 600;
  }

  input,
  textarea {
    width: 100%;
    padding: .7rem .8rem;
    border: 1px solid var(--line);
    border-radius: .5rem;
    background: #fffdf8;
    color: var(--ink);
    font: inherit;
  }

  textarea {
    min-height: 7rem;
    resize: vertical;
  }
`

const ModalActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .75rem 1rem;
  margin-top: .25rem;
`

const StatusMessage = styled.p`
  margin: 0;
  font-weight: 600;
  color: ${({ $tone }) => ($tone === 'error' ? '#a1273b' : '#1f6b45')};
`

const options = [
  {
    icon: 'lotus',
    title: 'Atendimento individual',
    text: 'Converse sobre seu momento e o que você quer trabalhar.',
    subject: 'Atendimento individual',
  },
  {
    icon: 'calendar',
    title: 'Workshops',
    text: 'Consulte as próximas datas e vivências.',
    subject: 'Workshops',
  },
  {
    icon: 'people',
    title: 'Para equipes',
    text: 'Conte o que você gostaria de desenvolver com sua equipe.',
    subject: 'Para equipes',
  },
]

const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || 'https://formsubmit.co/ajax/contato@renatalis.com.br'

export default function StyledContato() {
  const [activeOption, setActiveOption] = useState(null)
  const [status, setStatus] = useState('idle')
  const nameInputRef = useRef(null)

  useEffect(() => {
    if (!activeOption) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setStatus('idle')
        setActiveOption(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    nameInputRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeOption])

  const openOption = (option) => {
    setStatus('idle')
    setActiveOption(option)
  }

  const closeModal = () => {
    setStatus('idle')
    setActiveOption(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = (data.get('name') ?? '').toString().trim()
    const email = (data.get('email') ?? '').toString().trim()
    const message = (data.get('message') ?? '').toString().trim()
    const subject = activeOption.subject
    const body = `Nome: ${name}\nE-mail: ${email}\n\n${message}`

    if (!contactEndpoint) {
      window.location.href = `mailto:contato@renatalis.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      closeModal()
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          subject,
          _subject: subject,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      if (!response.ok) throw new Error('Falha ao enviar')

      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <ContactSection id="contato" aria-labelledby="contact-title">
      <ContactGrid>
        <ContactIntro>
          <Label>Contato</Label>
          <h2 id="contact-title">
            <span>Vamos conversar<svg viewBox="0 0 370 31" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12c70 49 255-41 370 5C251-16 73 70 0 12Z" /></svg></span> sobre o que você está buscando?
          </h2>
          <IntroText>
            Se você está repensando uma escolha ou quer criar uma experiência para sua equipe, me conte um pouco do seu momento. A partir daí, podemos conversar sobre o próximo passo.
          </IntroText>
        </ContactIntro>
        <ContactOptions>
          <h3>Como posso ajudar?</h3>
          <ul>
            {options.map((option) => (
              <li key={option.title}>
                <button type="button" onClick={() => openOption(option)}>
                  <Icon name={option.icon} />
                  <span><strong>{option.title}</strong><small>{option.text}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </ContactOptions>
      </ContactGrid>
      <ContactFooter>
        <EmailLink href="mailto:contato@renatalis.com.br">
          <Icon name="mail" /> contato@renatalis.com.br
        </EmailLink>
        <Social compact />
      </ContactFooter>
      {activeOption && (
        <ModalOverlay onClick={(event) => {
          if (event.target === event.currentTarget) closeModal()
        }}>
          <Modal role="dialog" aria-modal="true" aria-labelledby="email-modal-title">
            <ModalHeader>
              <div>
                <h3 id="email-modal-title">{activeOption.title}</h3>
                <p>Assunto: {activeOption.subject}</p>
              </div>
              <CloseButton type="button" aria-label="Fechar" onClick={closeModal}>×</CloseButton>
            </ModalHeader>
            <EmailForm onSubmit={handleSubmit}>
              <label>
                Nome
                <input ref={nameInputRef} name="name" type="text" required disabled={status === 'sending'} />
              </label>
              <label>
                E-mail
                <input name="email" type="email" required disabled={status === 'sending'} />
              </label>
              <label>
                Mensagem
                <textarea name="message" required disabled={status === 'sending'} />
              </label>
              {status === 'sent' && (
                <StatusMessage role="status">Mensagem enviada! Em breve entrarei em contato.</StatusMessage>
              )}
              {status === 'error' && (
                <StatusMessage $tone="error" role="alert">
                  Não foi possível enviar agora. Escreva para contato@renatalis.com.br.
                </StatusMessage>
              )}
              <ModalActions>
                <PrimaryButton as="button" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : 'Enviar e-mail'}
                </PrimaryButton>
              </ModalActions>
            </EmailForm>
          </Modal>
        </ModalOverlay>
      )}
    </ContactSection>
  )
}
