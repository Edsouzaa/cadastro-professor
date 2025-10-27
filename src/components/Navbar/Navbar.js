import React, {useState} from 'react';
import {Link} from 'react-router-dom';
//import './Navbar.css'

function Navbar ({onLogout}){
    return(
        <nav className='navbar'>
            <h2>Agenda</h2>
            <ul>
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/Cadastro'>Cadastrar</Link></li>
                <li><Link to='/Lista'>Listar Contatos</Link></li>
                <button onClick={onLogout}>Sair</button>
            </ul>
        </nav>
    )
}
export default Navbar;