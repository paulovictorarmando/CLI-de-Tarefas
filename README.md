# CLI de Tarefas

Aplicação de terminal para criar, listar, concluir e filtrar tarefas, guardadas num ficheiro JSON.

![demo](docs/demo.gif)

## Requisitos
- Node.js 18 ou superior

## Instalação
```bash
git clone https://github.com/paulovictorarmando/CLI-de-Tarefas.git
cd CLI-de-Tarefas
npm install
npm run build
npm link
```

## Uso
```bash
tarefas adicionar ler
tarefas listar
tarefas ver 1
tarefas concluir 1
tarefas remover 1
tarefas concluidas
tarefas nao-concluidas
tarefas -h
```

| Comando | Descrição |
|---|---|
| `adicionar <nome>` | Cria uma tarefa |
| `listar` | Lista todas |
| `ver <id>` | Mostra uma tarefa |
| `concluir <id>` | Marca como concluída |
| `remover <id>` | Apaga a tarefa |
| `concluidas` | Só as concluídas |
| `nao-concluidas` | Só as pendentes |

## Dados
As tarefas ficam em `CLI-de-Tarefas/db.json`.

## Stack
TypeScript, Node.js e [Commander](https://github.com/tj/commander.js).

## Melhorias futuras
- Migrar para SQLite