import './App.css';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import React, {useState} from 'react';

import Navbar from "./components/Navbar/Navbar";

import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Cadastro from './pages/Cadastro/Cadastro'
import Lista from './pages/Lista/Lista'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [contacts, setContacts] = useState([]);

  const handleLogin = (username, password)=> {
    if(username === 'admin' && password === "123"){
      setIsAuthenticated(true);
    } else {
      alert("Username ou Senha incorretos")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false);
  }

  return (
    <Router>
      {isAuthenticated && <Navbar onLogout={handleLogout}/>}
      <Routes>
        <Route path = "*" element = {<Navigate to= "/Login"/>}/>
        <Route path="/Login" element = {isAuthenticated ? (<Navigate to="/"/>) : (<Login onLogin={handleLogin}/>)}/>
                <Route path = "/" element = {isAuthenticated ? (<Home/>) : (<Navigate to="/Login"/>)} />
        <Route path = "/Cadastro" element = {isAuthenticated ? (<Cadastro contacts={contacts} setContacts={setContacts}/>) : (<Navigate to="/Login"/>)}/>
        <Route path = "/Lista" element = {isAuthenticated ? (<Lista contacts={contacts} setContacts={setContacts} />) : (<Navigate to="/Login"/>)}/>
      </Routes>
    </Router>
  );
}

export default App;
