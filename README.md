# PetCare — Cadastro de Pacientes

Aplicação acadêmica desenvolvida com React, Vite e LocalStorage para a situação de aprendizagem do SENAI.

## Requisitos
- Node.js (versão LTS recomendada)
- npm

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `petcare` no VS Code.
3. Abra o terminal nessa pasta.
4. Execute:

```bash
npm install
npm run dev
```

5. Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Funcionalidades
- Cadastro de pacientes com validação dos campos obrigatórios.
- Listagem dos pacientes cadastrados.
- Edição sem duplicar registros.
- Exclusão com confirmação.
- Marcação e desmarcação de atendimento.
- Pesquisa por nome do pet, tutor, telefone, espécie ou raça.
- Filtros: todos, pendentes e atendidos.
- Contadores de pacientes, atendidos e pendentes.
- Persistência automática no LocalStorage usando a chave `petcare_pacientes`.
- Layout responsivo.

## Estrutura
```text
src/
  components/
    FormularioPet.jsx
    ItemPet.jsx
    ListaPets.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

## Persistência
Os registros são armazenados no navegador por meio de `localStorage.setItem` e recuperados na inicialização com `localStorage.getItem`. Os dados são convertidos com `JSON.stringify` e `JSON.parse`.

## Gerar versão de produção
```bash
npm run build
```
