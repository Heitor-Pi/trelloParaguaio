import { useState } from "react";
import './QuadroTarefas.css';

export default function QuadroTarefas() {
  const [tarefas, setTarefas] = useState([
  { id: '1', texto: 'Prototipar componente - login', status: 'a fazer' },
  { id: '2', texto: 'Criar repositório no GitHub', status: 'a fazer' },
  { id: '3', texto: 'Modelar o Banco de Dados', status: 'concluido' },
  { id: '4', texto: 'Diagramar classes da API', status: 'fazendo' },
  { id: '5', texto: 'Implementar autenticação com JWT', status: 'a fazer' },
  { id: '6', texto: 'Configurar rotas no React Router', status: 'fazendo' },
  { id: '7', texto: 'Criar endpoints de cadastro de usuários', status: 'a fazer' },
  { id: '8', texto: 'Validar formulários de entrada', status: 'a fazer' },
  { id: '9', texto: 'Configurar variáveis de ambiente (.env)', status: 'concluido' },
  { id: '10', texto: 'Escrever testes unitários dos serviços', status: 'fazendo' },
]);

    // 2. Quando o usuário COMEÇA a arrastar o cartão.
  // É o ponto de partida de toda a interação de arrastar e soltar (Drag and Drop)
  // nativa do navegador.
  const handleDragStart = (e, idTarefa) => {
    // Armazena o ID da tarefa que está sendo arrastada
    // e - É o objeto de evento sintético do React,
    // que envolve o evento nativo DragEvent do navegador.
    // dataTransfer - É uma propriedade nativa da API de Drag and Drop do HTML5
    // Pense nele como uma área de transferência temporária
    // (clipboard) exclusiva daquela operação de arraste.
    e.dataTransfer.setData('idTarefa', idTarefa);
  };


  // 3. Permite que a área receba o item (Sem isso o drop não finciona)
  const handleDragOver = (e) => {
    e.preventDefault();
  }

  // 4. Quando o usuário SOLTA o cartão na nova coluna
  const handleDrop = (e, novoStatus) => {
    const idTarefa = e.dataTransfer.getData('idTarefa');

    //Atualiza o status da tarefa arrastada para a coluna onde foi solta
    setTarefas((tarefasAtuais) => {
      return tarefasAtuais.map(tarefa => {
        if (tarefa.id === idTarefa) {
          return { ...tarefa, status: novoStatus };
        }
        return tarefa;
      });
    });
};

 // Função auxiliar para renderizar as tarefas por status
 // a fazer, fazendo, concluido
  const renderizarTarefasPorStatus = (statusColuna) => {
    return tarefas
      .filter(tarefa => tarefa.status === statusColuna)
      .map(tarefa => (
        <div
          key={tarefa.id}
          className="cartao"
          draggable='true'
          onDragStart={(e) => handleDragStart(e, tarefa.id)}
        >
          {tarefa.texto}
        </div>
      ));
  };

  return (
    <div className="quadro-container">
        <div className="coluna" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, 'a fazer')}>
          <h3>A Fazer</h3>
          {renderizarTarefasPorStatus('a fazer')}
        </div>
        <div className="coluna" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, 'fazendo')}>
          <h3>Fazendo</h3>
          {renderizarTarefasPorStatus('fazendo')}
        </div>
        <div className="coluna" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, 'concluido')}>
          <h3>Concluído</h3>
          {renderizarTarefasPorStatus('concluido')}
        </div>
    </div>
  );

}