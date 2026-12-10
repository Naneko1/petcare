import { useEffect, useState } from 'react'

const formularioVazio = {
  nomePet: '',
  especie: '',
  raca: '',
  idade: '',
  tutor: '',
  telefone: '',
  dataConsulta: '',
}

function FormularioPet({ onSalvar, petEmEdicao, onCancelar }) {
  const [dados, setDados] = useState(formularioVazio)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (petEmEdicao) {
      setDados({
        nomePet: petEmEdicao.nomePet || '',
        especie: petEmEdicao.especie || '',
        raca: petEmEdicao.raca || '',
        idade: String(petEmEdicao.idade ?? ''),
        tutor: petEmEdicao.tutor || '',
        telefone: petEmEdicao.telefone || '',
        dataConsulta: petEmEdicao.dataConsulta || '',
      })
      setErro('')
    } else {
      setDados(formularioVazio)
    }
  }, [petEmEdicao])

  function handleChange(evento) {
    const { name, value } = evento.target
    setDados((atuais) => ({ ...atuais, [name]: value }))
  }

  function validar() {
    if (!dados.nomePet.trim()) return 'Informe o nome do pet.'
    if (!dados.especie) return 'Selecione a espécie.'
    if (dados.idade === '' || Number(dados.idade) < 0 || !Number.isFinite(Number(dados.idade))) return 'Informe uma idade válida.'
    if (!dados.tutor.trim()) return 'Informe o nome do tutor.'
    const somenteNumeros = dados.telefone.replace(/\D/g, '')
    if (somenteNumeros.length < 10) return 'O telefone deve ter pelo menos 10 dígitos.'
    if (!dados.dataConsulta) return 'Informe a data da consulta.'
    return ''
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    const mensagem = validar()
    if (mensagem) {
      setErro(mensagem)
      return
    }
    onSalvar({
      ...dados,
      nomePet: dados.nomePet.trim(),
      raca: dados.raca.trim(),
      idade: Number(dados.idade),
      tutor: dados.tutor.trim(),
      telefone: dados.telefone.trim(),
    })
    setDados(formularioVazio)
    setErro('')
  }

  function cancelarEdicao() {
    setDados(formularioVazio)
    setErro('')
    onCancelar()
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-title-row">
        <div>
          <p className="eyebrow">{petEmEdicao ? 'ATUALIZAÇÃO' : 'NOVO REGISTRO'}</p>
          <h2>{petEmEdicao ? 'Editar paciente' : 'Cadastrar paciente'}</h2>
        </div>
        <span className="form-paw">🐶</span>
      </div>

      <div className="field">
        <label htmlFor="nomePet">Nome do pet <span>*</span></label>
        <input id="nomePet" name="nomePet" type="text" placeholder="Ex.: Mel" value={dados.nomePet} onChange={handleChange} />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="especie">Espécie <span>*</span></label>
          <select id="especie" name="especie" value={dados.especie} onChange={handleChange}>
            <option value="">Selecione</option>
            <option value="Cão">Cão</option>
            <option value="Gato">Gato</option>
            <option value="Outro">Outro</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="idade">Idade (anos) <span>*</span></label>
          <input id="idade" name="idade" type="number" min="0" step="1" placeholder="Ex.: 3" value={dados.idade} onChange={handleChange} />
        </div>
      </div>

      <div className="field">
        <label htmlFor="raca">Raça <small>opcional</small></label>
        <input id="raca" name="raca" type="text" placeholder="Ex.: Golden Retriever" value={dados.raca} onChange={handleChange} />
      </div>

      <div className="field">
        <label htmlFor="tutor">Nome do tutor <span>*</span></label>
        <input id="tutor" name="tutor" type="text" placeholder="Nome completo" value={dados.tutor} onChange={handleChange} />
      </div>

      <div className="field">
        <label htmlFor="telefone">Telefone do tutor <span>*</span></label>
        <input id="telefone" name="telefone" type="tel" placeholder="(21) 99999-9999" value={dados.telefone} onChange={handleChange} />
      </div>

      <div className="field">
        <label htmlFor="dataConsulta">Data da consulta <span>*</span></label>
        <input id="dataConsulta" name="dataConsulta" type="date" value={dados.dataConsulta} onChange={handleChange} />
      </div>

      {erro && <p className="error-message" role="alert">{erro}</p>}

      <div className="form-actions">
        <button className="primary-button" type="submit">{petEmEdicao ? 'Salvar alterações' : 'Cadastrar paciente'} <span>→</span></button>
        {petEmEdicao && <button className="secondary-button" type="button" onClick={cancelarEdicao}>Cancelar</button>}
      </div>
      <p className="required-note">* Campos obrigatórios</p>
    </form>
  )
}

export default FormularioPet
