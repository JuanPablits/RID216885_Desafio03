document.addEventListener('DOMContentLoaded', () => {
    // CRITÉRIO 4: Uso de const para elementos do DOM e nomes claros
    const formAdicionar = document.getElementById('formAdicionar');
    const nomeTarefaInput = document.getElementById('nomeTarefa');
    const etiquetaTarefaInput = document.getElementById('etiquetaTarefa');
    const listaDeTarefas = document.getElementById('listaDeTarefas');
    const contadorConcluidas = document.getElementById('contadorConcluidas');

    let tarefas = [];

    // CRITÉRIO 4: Função com Responsabilidade Única: Obter data formatada
    const obterDataAtual = () => {
        const data = new Date();
        const dia = String(data.getDate()).padStart(2, '0');
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const ano = data.getFullYear();
        return `${dia}/${mes}/${ano}`;
    };

    // CRITÉRIO 4: Função com Responsabilidade Única: Desenhar a lista e gerenciar eventos
    const renderizarTarefas = () => {
        listaDeTarefas.innerHTML = ''; 
        let concluidasCount = 0;

        tarefas.forEach((tarefa, index) => {
            if (tarefa.concluida) {
                concluidasCount++;
            }

            const classeTarefa = tarefa.concluida ? 'tarefa concluida' : 'tarefa';
            const etiquetaFormatada = tarefa.etiqueta.toLowerCase().trim() || 'geral';
            const classeEtiqueta = `etiqueta etiqueta-${etiquetaFormatada}`;
            const textoBotao = tarefa.concluida ? '✓' : 'Concluir';
            const classeBotao = tarefa.concluida ? 'btn-concluir concluido' : 'btn-concluir';

            // Cria o elemento <li>
            const tarefaElemento = document.createElement('li');
            tarefaElemento.className = classeTarefa;
            tarefaElemento.setAttribute('data-index', index);

            // Estrutura interna da tarefa (li)
            tarefaElemento.innerHTML = `
                <div class="tarefa-info">
                    <p>${tarefa.nome}</p>
                    <div>
                        <span class="${classeEtiqueta}">${tarefa.etiqueta}</span>
                        <span class="data">Criado em: ${tarefa.dataCriacao}</span>
                    </div>
                </div>
                <button class="${classeBotao}">${textoBotao}</button>
            `;

            // CRITÉRIO 3: É possível atualizar o estado de cada tarefa
            const botaoConcluir = tarefaElemento.querySelector('.btn-concluir');
            botaoConcluir.addEventListener('click', () => {
                // Toggla (inverte) o status de conclusão (CRITÉRIO 3: marcar tarefas como concluídas)
                tarefas[index].concluida = !tarefas[index].concluida;
                renderizarTarefas(); 
            });

            listaDeTarefas.appendChild(tarefaElemento);
        });

        // Atualiza o contador de tarefas concluídas
        contadorConcluidas.textContent = `${concluidasCount} tarefa${concluidasCount !== 1 ? 's' : ''} concluída${concluidasCount !== 1 ? 's' : ''}`;
    };

    // CRITÉRIO 4: Função com Responsabilidade Única: Lógica de Adição de Tarefa
    const adicionarNovaTarefa = (event) => {
        // Previne o comportamento padrão do <form> (recarregamento da página)
        event.preventDefault(); 

        const nome = nomeTarefaInput.value.trim();
        let etiqueta = etiquetaTarefaInput.value.trim() || 'Geral'; 

        if (nome === '') {
            nomeTarefaInput.focus();
            return;
        }

        const novaTarefa = {
            nome: nome,
            etiqueta: etiqueta,
            dataCriacao: obterDataAtual(),
            concluida: false
        };

        // CRITÉRIO 3: É possível adicionar novas tarefas
        tarefas.unshift(novaTarefa);
        renderizarTarefas();

        // Limpa os campos
        nomeTarefaInput.value = '';
        etiquetaTarefaInput.value = '';
    };
    
    // Associa a função ao evento de 'submit' do formulário
    formAdicionar.addEventListener('submit', adicionarNovaTarefa);

    // CRITÉRIO 3: A lista de tarefas é carregada ao abrir a tela (Dados iniciais)
    tarefas = [
        { nome: "Implementar tela de listagem de tarefas", etiqueta: "Frontend", dataCriacao: "21/08/2024", concluida: false },
        { nome: "Criar endpoint para cadastro de tarefas", etiqueta: "Backend", dataCriacao: "21/08/2024", concluida: false },
        { nome: "Apresentar protótipo da listagem de tarefas", etiqueta: "UX", dataCriacao: "21/08/2024", concluida: true }
    ];
    
    renderizarTarefas();
});