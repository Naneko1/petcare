function formatarData(dataISO) {
  if (!dataISO) return '—'
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}

function ItemPet({ pet, onEditar, onExcluir, onAlternarAtendimento }) {
  return (
    <li className={`patient-card ${pet.atendido ? 'is-attended' : ''}`}>
      <div className="patient-main">
        <div className={`pet-avatar ${pet.especie === 'Gato' ? 'cat-avatar' : ''}`}>
          {pet.especie === 'Gato' ? '🐱' : pet.especie === 'Cão' ? '🐶' : '🐾'}
        </div>
        <div className="patient-info">
          <div className="patient-name-row">
            <h3>{pet.nomePet}</h3>
            <span className={`status ${pet.atendido ? 'status-done' : 'status-pending'}`}>
              {pet.atendido ? 'Atendido' : 'Pendente'}
            </span>
          </div>
          <p className="patient-subtitle">{pet.especie} <span>•</span> {pet.raca || 'SRD'} <span>•</span> {pet.idade} {pet.idade === 1 ? 'ano' : 'anos'}</p>
          <div className="patient-details">
            <span><b>Tutor</b> {pet.tutor}</span>
            <span><b>Telefone</b> {pet.telefone}</span>
            <span><b>Consulta</b> {formatarData(pet.dataConsulta)}</span>
          </div>
        </div>
      </div>
      <div className="patient-actions">
        <button className="action-button attend-action" onClick={() => onAlternarAtendimento(pet.id)}>
          {pet.atendido ? '↶ Desfazer' : '✓ Marcar atendido'}
        </button>
        <button className="action-button edit-action" onClick={() => onEditar(pet)} aria-label={`Editar ${pet.nomePet}`}>Editar</button>
        <button className="action-button delete-action" onClick={() => onExcluir(pet.id)} aria-label={`Excluir ${pet.nomePet}`}>Excluir</button>
      </div>
    </li>
  )
}

export default ItemPet
