import React, {useState} from 'react';
import "./Cadastro.css";

function Cadastro({contacts, setContacts}){
    const [name, setName] = useState("");
    //CPF tem que ter mascara
    const [CPF, setCPF] = useState("");
    const [matricula, setMatricula] = useState("");
    const [formacao, setFormacao] = useState("");

    const [email, setEmail] = useState("");
    //Phone tem que ter mascara
    const [phone, setPhone] = useState("");

    const [logradouro, setLogradouro] = useState("");
    const [numero, setNumero] = useState("");
    //Complemento é opcional
    const [complemento, setComplemento] = useState("");
    const [cidade, setCidade] = useState("");
    //CEP tem que ter mascara
    const [CEP, setCEP] = useState("");
    const [uf, setUf] = useState("");

    const estados = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
    "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
    "RS", "RO", "RR", "SC", "SP", "SE", "TO"
  ];    

    const formatarCPF = (value) => {
        if (!value) return ""; // evita erro caso seja undefined
        const digits = value.toString().replace(/\D/g, "").slice(0, 11);
        let v = digits;
        v = v.replace(/^(\d{3})(\d)/, "$1.$2");
        v = v.replace(/^(\d{3}\.\d{3})(\d)/, "$1.$2");
        v = v.replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, "$1-$2");
        return v;
  };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newContact = {id: Date.now(), name, CPF, matricula, formacao, email, phone, logradouro, numero, complemento, numero, cidade, CEP, uf};
        setContacts({...contacts, newContact});
        setName("");
        setPhone("");
    };

    return(
        <div className='cadastro-container'>
            <h2>Cadastrar Contato</h2>
            <form onSubmit={handleSubmit}>
                <h2>Insira os Dados Pessoais do Professor</h2>

                <label>Nome completo do professor:</label>
                <input type="text" placeholder='Insira o Nome Completo' value={name} onChange={(e) => setName(e.target.value)} required/>

                <label>CPF do professor:</label>
                <input type="text" inputMode='numeric' placeholder='Insira o CPF' maxLength={14} value={CPF} onChange={(e) => setCPF(formatarCPF(e.target.value))} required/>

                <label>Numero de Matricula do professor:</label>
                <input type="text" inputMode='numeric' placeholder='Insira a Matricula do Professor' maxLength={10} value={matricula} onChange={(e)=> setMatricula(e.target.value)} required/>

                <label>Escolha a formação do Professor</label>
                <select value={formacao} onChange={(e) => setFormacao(e.target.value)} required>
                    <option value="">Selecione</option>
                    <option value="Licenciatura">Licenciatura</option>
                    <option value="Bacharelado">Bacharelado</option>
                    <option value="Pós-graduação">Pós-graduação</option>
                    <option value="Mestrado">Mestrado</option>
                    <option value="Doutorado">Doutorado</option>
                    <option value="Outra">Outra</option>
                </select>

                <h2>Insira os Dados para Contato do Professor</h2>

                <label>Email Instituicional do professor:</label>
                <input type='email' placeholder='Insira o Email Instituicional' value={email} onChange={(e)=> setEmail(e.target.value)} required/>
                
                <label>Numero de telefone do professor:</label>
                <input type="tel" placeholder="(00) 00000-0000" value={phone} onChange={(e) => {
                    let valor = e.target.value.replace(/\D/g, "");
                    if (valor.length > 10) {
                        valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
                    } else {
                        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
                    }
                    setPhone(valor);
                    }}
                maxLength="15"
                required
                />

                <h2>Insira Dados de Endereço Pessoal do Professor</h2>
                
                <label>Logradouro do Professor:</label>
                <input type='text' placeholder='Insira o Logradouro' value={logradouro} onChange={(e) => setLogradouro(e.target.value)} required/>
                
                <label>Numero:</label>
                <input type='number' placeholder='Numero' value={numero} onChange={(e) => setNumero(e.target.value)} required/>
 
                <label>Complemento (Opcional):</label>
                <input type='text' placeholder='Complemento' value={complemento} onChange={(e) => setComplemento(e.target.value)}/>

                <label>Cidade:</label>
                <input type='text' placeholder='Cidade' value={cidade} onChange={(e) => setCidade(e.target.value)} required/>

                <label>CEP:</label>
                <input type='text' placeholder='00000-000' value={CEP} onChange={(e) => {
                    let valor = e.target.value.replace(/\D/g, "");
                    valor = valor.replace(/^(\d{5})(\d{0,3}).*/, "$1-$2");
                    setCEP(valor);
                    }} 
                maxLength={9} required/>

                <label>Selecione a UF:</label>
                <select
                value={uf}
                onChange={(e) => setUf(e.target.value)}
                required
                >
                    <option value="">Selecione o estado</option>
                    {estados.map((sigla) => (
                        <option key={sigla} value={sigla}>
                        {sigla}
                    </option>
                ))}
                </select>

                <button type='submit'>Salvar Contato</button>
            </form>
        </div>
    )
}
export default Cadastro;
