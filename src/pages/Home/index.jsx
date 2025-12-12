import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'
import Lixo from '../../assets/fotolixo.png'
import api from '../../service/api'

function Home() {
  const [users, setUsers] = useState([])
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()
  const navigate = useNavigate()

  async function getUsers() {
    const usersFromApi = await api.get('/usuarios')
    setUsers(usersFromApi.data)
  }

  async function createUsers() {
    try {
      await api.post('/usuarios', {
        name: inputName.current.value,
        age: inputAge.current.value,
        email: inputEmail.current.value
      });
      getUsers();
      inputName.current.value = ''
      inputAge.current.value = ''
      inputEmail.current.value = ''
      alert ('Usuário Cadastrado com sucesso!')

    } catch (error) {
      if (error.response && error.response.status === 409) {
        alert("❌ Nome ou email já estão cadastrados!");
      } else {
        alert("Erro ao criar usuário!");
      }
    }
  }

  async function deleteUsers(id) {
  const confirmDelete = window.confirm("⚠️ Tem certeza que deseja excluir este usuário?");
  if (!confirmDelete) return; // Sai da função se o usuário clicar em "Cancelar"
  
  await api.delete(`/usuarios/${id}`);
  getUsers();
}


  useEffect(() => {
    getUsers()
  }, [])

  function goToLogin() {
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <div className='container'>
      {/* FORMULÁRIO */}
      <form className='formulario'>
        <h1>Cadastro de Usuários</h1>
        <input placeholder='Nome' type='text' ref={inputName} required />
        <input placeholder='Idade' type='number' ref={inputAge} required />
        <input placeholder='Email' type='email' ref={inputEmail} required />
        <button type='button' onClick={createUsers}>Cadastrar</button>

        <div id='tela'>
          <button type="button" onClick={goToLogin} className="link-button">
            <h3>Já é cadastrado em nosso site?</h3>
          </button>
        </div>
      </form>

      {/* LISTA DE USUÁRIOS COM SCROLL */}
      <div className='lista-usuarios'>
        {users.map((user) => (
          <div key={user.id} className='card'>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
            <button onClick={() => deleteUsers(user.id)}>
              <img src={Lixo} className="Lixeira" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
