import React, { useState } from 'react';
import { FixedSizeList as List } from 'react-window';

// 1. Criamos um componente específico para a linha da lista
// Ele recebe automaticamente as propriedades 'index' e 'style' da biblioteca
const Row = React.memo(({ index, style, data }) => {
  return (
    <div style={style}>
      <div>{data[index]}</div>
    </div>
  );
});

class AddUserButton extends React.PureComponent {
  render() {
    return <button onClick={this.props.onClick}>Adicionar</button>;
  }
}

function App() {
  const [users, setUsers] = useState([
    'Alice',
    'Bob',
    'Charlie',
    'Daniel',
    'Eduarda',
    'Fernanda',
    'Gabriel',
    'Helena',
    'Igor',
    'Julia'
  ]);
  const [newUser, setNewUser] = useState('');

  const addUser = () => {
    if (newUser.trim() !== '') {
      setUsers([...users, newUser]);
      setNewUser('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Usuários</h1>
      <input
        type="text"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
        placeholder="Adicionar usuário"
      />
      <AddUserButton onClick={addUser} />
      
      {/* 2. Passamos os dados em 'itemData' e o componente 'Row' diretamente como filho */}
      <div style={{ marginTop: '20px', border: '1px solid #ccc', width: '300px' }}>
        <List
          height={150}
          itemCount={users.length}
          itemSize={35}
          width={300}
          itemData={users}
        >
          {Row}
        </List>
      </div>
    </div>
  );
}

export default App;
