import React, {useState} from "react";
import "./Lista.css"

function Lista({contacts, setContacts}){
    const [editingId, setEditingId] = useState("");
    const [newName, setNewName] = useState("");
    const [newCPF, setNewCPF] = useState("");
    const [newMatricula, setNewMatricula] = useState("");
    const [newFormacao, setNewFormacao] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [newPhone, setNewPhone] = useState("");
    const [newLogradouro, setNewLogradouro] = useState("");
    const [newNumero, setNewNumero] = useState("");
    const [newComplemento, setNewComplemento] = useState("");
    const [newCidade, setNewCidade] = useState("");
    const [newCEP, setNewCEP] = useState("");
    const [newUF, setNewUF] = useState("");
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


    const handleSave = (id) => {
        setContacts(
            Object.values(contacts).map((c) => 
                (c.id === id) ? {...c, name: newName, CPF: newCPF, matricula: newMatricula, formacao: newFormacao, email: newEmail, phone: newPhone, logradouro: newLogradouro, numero: newNumero, complemento: newComplemento, cidade: newCidade, CEP: newCEP, UF: newUF} : c
            )
        );
        setEditingId(null);
    }

    const handleEdit = (contact) => {
        setEditingId(contact.id);
        setNewName(contact.name);
        setNewCPF(contact.CPF);
        setNewMatricula(contact.matricula);
        setNewFormacao(contact.formacao);
        setNewEmail(contact.email);
        setNewPhone(contact.phone);
        setNewLogradouro(contact.logradouro);
        setNewComplemento(contact.complemento);
        setNewCidade(contact.cidade);
        setNewNumero(contact.numero);
        setNewCEP(contact.CEP);
        setNewUF(contact.UF);
    };

    const handleDelete = (id) => {
        setContacts(contacts.filter((c) => c.id !== id ));
    };

    return(
        <div className="lista-container">
            <h2>Lista de Professores</h2>
            {contacts.lenght === 0 ?
            <p>Nenhum Professor registrado</p> :
            (
                <ul>
                    {
                        Object.values(contacts).map((contact) => (
                            <li key={contact.id}>
                                {editingId === contact.id ?
                                (
                                    <li className="edit-card">
                                    <span>Nome Completo:</span>
                                    <input
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    />
                                    <span>CPF:</span>
                                    <input
                                    type="text"
                                    inputMode="numeric"
                                    value={newCPF}
                                    onChange={(e) => setNewCPF(formatarCPF(e.target.value))}
                                    />
                                    <br></br>
                                    <span>Numero de Matricula:</span>
                                    <input
                                    type="text"
                                    inputMode="numeric"
                                    value={newMatricula}
                                    onChange={(e) => setNewMatricula(e.target.value)}
                                    />
                                    <span>Formação:</span>
                                    <select value={newFormacao} onChange={(e) => setNewFormacao(e.target.value)}>
                                        <option value="">Selecione</option>
                                        <option value="Licenciatura">Licenciatura</option>
                                        <option value="Bacharelado">Bacharelado</option>
                                        <option value="Pós-graduação">Pós-graduação</option>
                                        <option value="Mestrado">Mestrado</option>
                                        <option value="Doutorado">Doutorado</option>
                                        <option value="Outra">Outra</option>
                                    </select>
                                    <br></br>
                                    <span>Numero de Telefone:</span>
                                    <input type="tel" placeholder="(00) 00000-0000" value={newPhone} onChange={(e) => {
                                        let valor = e.target.value.replace(/\D/g, "");
                                        if (valor.length > 10) {
                                            valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
                                        } else {
                                            valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
                                        }
                                        setNewPhone(valor);
                                    }}
                                    maxLength="15"
                                    />
                                    <input
                                    type="email"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                    />
                                    <br></br>
                                    <span>Cidade:</span>
                                    <input
                                    type="text"
                                    value={newCidade}
                                    onChange={(e) => setNewCidade(e.target.value)}
                                    />
                                    <span>UF:</span>
                                    <select
                                    value={newUF}
                                    onChange={(e) => setNewUF(e.target.value)}>
                                        <option value="">Selecione o estado</option>
                                            {estados.map((sigla) => (
                                                <option key={sigla} value={sigla}>
                                                {sigla}
                                        </option>
                                        ))}
                                    </select>
                                    <span>CEP</span>
                                    <input type='text' placeholder='00000-000' value={newCEP} onChange={(e) => {
                                        let valor = e.target.value.replace(/\D/g, "");
                                        valor = valor.replace(/^(\d{5})(\d{0,3}).*/, "$1-$2");
                                        setNewCEP(valor);
                                    }} 
                                    maxLength={9} />
                                    <br></br>
                                    <span>Logradouro: </span>
                                    <input
                                    type="text"
                                    inputMode="numeric"
                                    value={newLogradouro}
                                    onChange={(e) => setNewLogradouro(e.target.value)}
                                    />
                                    <span>Numero:</span>
                                    <input
                                    type="text"
                                    inputMode="numeric"
                                    value={newNumero}
                                    onChange={(e) => setNewNumero(e.target.value)}
                                    />
                                    <span>Complemento:</span>
                                    <input
                                    type="text"
                                    inputMode="numeric"
                                    value={newComplemento}
                                    onChange={(e) => setNewComplemento(e.target.value)}
                                    />
                                    <button onClick={() => handleSave(contact.id)}>Salvar</button>
                                    </li>) : (
                                        <>
                                        <p>Nome Completo: {contact.name}</p>
                                        <p>CPF: {contact.CPF}</p>
                                        <p>Matricula: {contact.matricula} | Formação: {contact.formacao}</p>
                                        <p>Numero de Telefone: {contact.phone} |  Email: {contact.email}</p>
                                        <p>Cidade: {contact.cidade} | UF: {contact.uf} | CEP: {contact.CEP}</p>
                                        <p>Logradouro: {contact.logradouro} | Numero: {contact.numero} | Complemento: {contact.complemento === "" ? <span>Nenhum Complemento</span> : <span>{contact.complemento}</span>}</p>
                                        <button onClick={() => handleEdit(contact)}>Editar</button>
                                        <button onClick={() => handleDelete(contact.id)}>Deletar</button>
                                        </>
                                    )
                                }
                            </li>
                        ))
                    }
                </ul>
            )
        }
        </div>
    );
}

export default Lista;