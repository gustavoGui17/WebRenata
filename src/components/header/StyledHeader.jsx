import { useState } from 'react'
import styled from 'styled-components'
import Brand from '../brand/Brand.jsx'
import { Link, useRoute } from '../../router.jsx'

const navItems = [
  { to: '/', label: 'Início' },
  { to: '/#sobre', label: 'Sobre' },
  { to: '/antroposofia', label: 'Antroposofia' },
  { to: '/journal', label: 'Journal' },
  { to: '/oraculo', label: 'Oráculo' },
  { to: '/#caminhos', label: 'Trabalhos', match: ['/#caminhos', '/coaching'] },
  { to: '/ebooks', label: 'E-books' },
  { to: '/blog', label: 'Blog' },
  { to: '/#contato', label: 'Contato' },
]

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 6px 22px #18384512;
`

const HeaderBar = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-left: 7.35%;
  padding-right: 4%;
  min-height: clamp(94px, 8.14vw, 132px);
  background: #fffcf7;
  gap: 2rem;

  @media (max-width: 1050px) {
    gap: 1.1rem;
  }

  @media (max-width: 760px) {
    min-height: auto;
    gap: 1rem;
    padding-inline: 5%;
    padding-block: 1rem;
  }
`

const MenuButton = styled.button`
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  padding: .55rem;
  border: 1px solid var(--line);
  border-radius: .4rem;
  background: transparent;
  cursor: pointer;

  span {
    display: block;
    width: 100%;
    height: 2px;
    background: var(--ink);
    transition: transform .2s ease, opacity .2s ease;
  }

  span + span {
    margin-top: 5px;
  }

  &[aria-expanded='true'] span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }

  &[aria-expanded='true'] span:nth-child(2) {
    opacity: 0;
  }

  &[aria-expanded='true'] span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  @media (max-width: 760px) {
    display: flex;
    flex: none;
    flex-direction: column;
    justify-content: center;
  }
`

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: clamp(.7rem, 2vw, 2rem);
  width: 68%;
  padding-left: 4.25%;
  border-left: 1px solid var(--ink);
  font-size: clamp(.9rem, 1.44vw, 1.38rem);
  font-weight: 600;

  a {
    text-decoration: none;
    white-space: nowrap;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    &[aria-current='page'] {
      color: var(--petrol);
      box-shadow: inset 0 -3px 0 var(--magenta);
    }
  }

  @media (max-width: 1050px) {
    width: auto;
    flex: 1;
    gap: .8rem;
    padding-left: 2%;
  }

  @media (max-width: 900px) {
    flex-wrap: wrap;
    gap: .35rem .8rem;
    font-size: .95rem;
  }

  @media (max-width: 760px) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    width: auto;
    flex: none;
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0;
    padding: .5rem 5% 1rem;
    border-left: 0;
    border-top: 1px solid var(--line);
    background: #fffcf7;
    box-shadow: 0 12px 22px #18384512;
    font-size: 1rem;

    a {
      padding-block: .65rem;
      border-bottom: 1px solid var(--line);
    }

    a[aria-current='page'] {
      background: var(--mist);
      box-shadow: inset 3px 0 0 var(--magenta);
    }

    a:last-child {
      border-bottom: 0;
    }
  }
`

export default function StyledHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useRoute()
  const current = pathname === '/' && hash ? `${pathname}${hash}` : pathname
  const isActive = (item) => (item.match ?? [item.to]).some((target) =>
    target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`)
  )

  return (
    <HeaderWrapper id="inicio">
      <HeaderBar>
        <Brand />
        <MenuButton
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="navegacao-principal"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </MenuButton>
        <Nav id="navegacao-principal" $open={menuOpen} aria-label="Navegação principal" onClick={() => setMenuOpen(false)}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </Nav>
      </HeaderBar>
    </HeaderWrapper>
  )
}
