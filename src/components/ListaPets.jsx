import ItemPet from './ItemPet'

function ListaPets({ pets, totalPets, onEditar, onExcluir, onAlternarAtendimento }) {
  if (totalPets === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🐾</span>
        <h3>Nenhum paciente cadastrado</h3>
        <p>Preencha o formulário ao lado para adicionar o primeiro paciente.</p>
      </div>
    )
  }

  if (pets.length === 0) {
    return (
      <div className="empty-state compact-empty">
        <span className="empty-icon">⌕</span>
        <h3>Nenhum resultado encontrado</h3>
        <p>Tente alterar a pesquisa ou o filtro selecionado.</p>
      </div>
    )
  }

  return (
    <ul className="patient-list">
      {pets.map((pet) => (
        <ItemPet
          key={pet.id}
          pet={pet}
          onEditar={onEditar}
          onExcluir={onExcluir}
          onAlternarAtendimento={onAlternarAtendimento}
        />
      ))}
    </ul>
  )
}

export default ListaPets
