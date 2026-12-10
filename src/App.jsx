import { useEffect, useMemo, useState } from 'react'
import FormularioPet from './components/FormularioPet'
import ListaPets from './components/ListaPets'
import './App.css'

const CHAVE = 'petcare_pacientes'

function carregarPets() {
  try {
    const salvos = localStorage.getItem(CHAVE)
    return salvos ? JSON.parse(salvos) : []
  } catch {
    return []
  }
}

function App() {
  const [pets, setPets] = useState(carregarPets)
  const [petEmEdicao, setPetEmEdicao] = useState(null)
  const [pesquisa, setPesquisa] = useState('')
  const [filtro, setFiltro] = useState('todos')

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(pets))
  }, [pets])

  function salvarPet(dados) {
    if (petEmEdicao) {
      setPets((atuais) => atuais.map((pet) =>
        pet.id === petEmEdicao.id ? { ...pet, ...dados, id: pet.id, atendido: pet.atendido } : pet
      ))
      setPetEmEdicao(null)
    } else {
      setPets((atuais) => [...atuais, {
        ...dados,
        id: Date.now(),
        atendido: false,
      }])
    }
  }

  function excluirPet(id) {
    const pet = pets.find((item) => item.id === id)
    if (window.confirm(`Tem certeza que deseja excluir o cadastro de ${pet?.nomePet || 'este paciente'}?`)) {
      setPets((atuais) => atuais.filter((item) => item.id !== id))
      if (petEmEdicao?.id === id) setPetEmEdicao(null)
    }
  }

  function alternarAtendimento(id) {
    setPets((atuais) => atuais.map((pet) =>
      pet.id === id ? { ...pet, atendido: !pet.atendido } : pet
    ))
  }

  function editarPet(pet) {
    setPetEmEdicao(pet)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const petsFiltrados = useMemo(() => {
    const termo = pesquisa.trim().toLocaleLowerCase('pt-BR')
    return pets.filter((pet) => {
      const correspondePesquisa = [
        pet.nomePet, pet.tutor, pet.telefone, pet.especie, pet.raca
      ].some((valor) => String(valor || '').toLocaleLowerCase('pt-BR').includes(termo))
      const correspondeFiltro =
        filtro === 'todos' ||
        (filtro === 'atendidos' && pet.atendido) ||
        (filtro === 'pendentes' && !pet.atendido)
      return correspondePesquisa && correspondeFiltro
    })
  }, [pets, pesquisa, filtro])

  const totalAtendidos = pets.filter((pet) => pet.atendido).length

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="PetCare início">
          <span className="brand-icon">✚</span>
          <span>Pet<span className="brand-highlight">Care</span></span>
        </a>
        <span className="topbar-note">Gestão simples de pacientes</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">CLÍNICA VETERINÁRIA</p>
          <h1>Cuidado organizado,<br /><span>em cada atendimento.</span></h1>
          <p className="hero-description">Cadastre tutores e pacientes, acompanhe consultas e mantenha tudo em um só lugar.</p>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <span className="hero-paw">🐾</span>
          <span className="hero-circle circle-one" />
          <span className="hero-circle circle-two" />
        </div>
      </section>

      <section className="stats" aria-label="Resumo dos pacientes">
        <article className="stat-card">
          <span className="stat-icon">🐾</span>
          <div><p>Total de pacientes</p><strong>{pets.length}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon attended-icon">✓</span>
          <div><p>Atendimentos realizados</p><strong>{totalAtendidos}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon pending-icon">◷</span>
          <div><p>Pendentes</p><strong>{pets.length - totalAtendidos}</strong></div>
        </article>
      </section>

      <section className="content-grid">
        <div className="form-column">
          <FormularioPet
            onSalvar={salvarPet}
            petEmEdicao={petEmEdicao}
            onCancelar={() => setPetEmEdicao(null)}
          />
          <div className="storage-note"><span>●</span> Seus dados são salvos automaticamente neste navegador.</div>
        </div>

        <section className="patients-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PRONTUÁRIOS</p>
              <h2>Pacientes cadastrados</h2>
            </div>
            <span className="count-pill">{pets.length} {pets.length === 1 ? 'paciente' : 'pacientes'}</span>
          </div>

          <div className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Buscar por pet, tutor ou telefone..."
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
              aria-label="Pesquisar pacientes"
            />
            {pesquisa && <button className="clear-search" onClick={() => setPesquisa('')} aria-label="Limpar pesquisa">×</button>}
          </div>

          <div className="filter-tabs" role="group" aria-label="Filtrar pacientes">
            <button className={filtro === 'todos' ? 'active' : ''} onClick={() => setFiltro('todos')}>Todos</button>
            <button className={filtro === 'pendentes' ? 'active' : ''} onClick={() => setFiltro('pendentes')}>Pendentes</button>
            <button className={filtro === 'atendidos' ? 'active' : ''} onClick={() => setFiltro('atendidos')}>Atendidos</button>
          </div>

          <ListaPets
            pets={petsFiltrados}
            totalPets={pets.length}
            onEditar={editarPet}
            onExcluir={excluirPet}
            onAlternarAtendimento={alternarAtendimento}
          />
        </section>
      </section>

      <footer className="footer">
        <span>PetCare</span><span>Projeto acadêmico • React + Vite + LocalStorage</span>
      </footer>
    </main>
  )
}

export default App
