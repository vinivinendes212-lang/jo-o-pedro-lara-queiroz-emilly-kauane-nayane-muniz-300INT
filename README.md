# Sistema de Gerenciamento de Eletivas Escolares

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `gerenciamento_eletivas` no Visual Studio Code.
3. Abra o arquivo `index.html` com a extensão Live Server ou diretamente no navegador.

## Funcionalidades
### Área do aluno
- Visualizar e pesquisar eletivas disponíveis.
- Consultar descrição, professor responsável e vagas.
- Inscrever-se informando nome completo e turma.
- Conferir as inscrições realizadas.
- Impedir inscrição duplicada do mesmo aluno na mesma eletiva.

### Área do professor
- Cadastrar novas eletivas.
- Editar informações de eletivas.
- Excluir eletivas.
- Consultar a quantidade de inscrições por eletiva.

## Arquivos
- `index.html`: estrutura das páginas.
- `style.css`: aparência e responsividade.
- `script.js`: funcionalidades e armazenamento.

## Observação importante
Este é um protótipo para demonstração escolar. Os dados ficam salvos no `localStorage` do navegador e no dispositivo utilizado. Portanto, não existe sincronização entre computadores ou celulares. A área do professor também não possui login ou controle real de permissões. Para uso oficial, será necessário adicionar autenticação, banco de dados e regras de segurança.
