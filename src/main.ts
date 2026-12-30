#!/usr/bin/env node

import { program } from 'commander';
import fs from 'fs/promises';

async function lerDB(): Promise<string> {
    try {
        await fs.access("db.json");
    } catch {
        await fs.writeFile("db.json", JSON.stringify([]), "utf-8");
    } finally {
        return await fs.readFile("db.json", "utf-8");
    }
}

async function escreverDB(conteudo: string): Promise<void> {
    await fs.writeFile("db.json", conteudo, "utf-8");
}

program
    .name("tarefas")
    .description("CLI para criar, listar, concluir e filtrar tarefas, guardadas em ficheiro JSON.")
    .version('1.0.0');

program.command('listar')
    .description('Listar tarefas guardadas')
    .action(async () => {
        const db = JSON.parse(await lerDB());
        console.log(db);
    });

program.command('concluidas')
    .description('Ver tarefas concluidas')
    .action(async () => {
        const db = JSON.parse(await lerDB());
        const tarefas = db.filter((tarefa: { estado: string}) => tarefa.estado === "TERMINADO");
        if (tarefas.length > 0) {
            console.log(tarefas);
        } else{
            console.log(`Não existe tarefas concluidas`);
        }
    });

program.command('nao-concluidas')
    .description('Ver tarefas não concluidas')
    .action(async () => {
        const db = JSON.parse(await lerDB());
        const tarefas = db.filter((tarefa: { estado: string}) => tarefa.estado !== "TERMINADO");
        if (tarefas.length > 0) {
            console.log(tarefas);
        } else{
            console.log(`Não existe tarefas não concluidas`);
        }
    });

program.command('adicionar')
    .description('Adicionar nova tarefa')
    .argument('<nome>')
    .action(async (nome: string) => {
        const db = JSON.parse(await lerDB());
        const id = Math.max(0, ...db.map((tarefa:{id:number}) => tarefa.id)) + 1;
        db.push({ id, nome, estado: "EM_ANDAMENTO" });
        await escreverDB(JSON.stringify(db));
        console.log(`Tarefa [${id}] adicionada com sucesso`);
    });

program.command('ver')
    .description('Ver tarefa')
    .argument('<id>', 'id da tarefa',(v) => parseInt(v, 10))
    .action(async (id: number) => {
        const db = JSON.parse(await lerDB());
        const tarefa = db.filter((tarefa:{id: number}) => tarefa.id === id);
        if(tarefa.length > 0){
            console.log(tarefa)
        } else{
            console.log(`Tarefa não encontrada`);
        }
    });


program.command('concluir')
    .description('Concluir tarefa')
    .argument('<id>', 'id da tarefa', (v) => parseInt(v, 10))
    .action(async (id: number) => {
        const db = JSON.parse(await lerDB());
        const tarefa = db.find((tarefa: { id: number}) => tarefa.id === id);
        if (tarefa) {
            tarefa.estado = "TERMINADO";
            await escreverDB(JSON.stringify(db));
            console.log(`Tarefa [${id}], Concluída com sucesso`);
        } else{
            console.log(`Não existe tarefa com o id ${id}`);
        }
    });


program.command('remover')
    .description('Remover tarefa')
    .argument('<id>', 'id da tarefa', (v) => parseInt(v, 10))
    .action(async (id: number) => {
        const db = JSON.parse(await lerDB());
        const tarefa = db.findIndex((tarefa: { id: number}) => tarefa.id === id);
        if (tarefa === -1) {
            console.log(`Não existe tarefa com o id ${id}`);
        } else{
            db.splice(tarefa, 1)
            await escreverDB(JSON.stringify(db));
            console.log(`Tarefa [${id}], removida com sucesso`);
        }
    });

program.parse();