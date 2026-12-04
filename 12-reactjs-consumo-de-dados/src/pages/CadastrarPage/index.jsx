import { useState } from 'react';
import api from '../../services/api'; // ⚠️ Ajuste o caminho conforme a sua pasta do arquivo api
import './styles.css';

export default function Cadastrar() {
    const [nome, SetNome] = useState('')
    const [email, Setemail] = useState('')
    const [telefone, Settelefone] = useState('')
    const [mensagem, SetNmensagem] = useState('')
    const [erro, SetErro] = useState('')


    async function cadastarCliente(event) {
        //Evita que a página seja recarregada quando mudar os dados.
        event.preventDefault()
        SetNmensagem('')
        SetErro('')

        //o código abaixa para dar erro.
        // o try é para tentar
        //catch é para capturar o erro e mostar uma mensagem
        //mais organizada para o usuário.

        try {
            await api.post('/usuarios', { nome, email, telefone });
            SetNome('');
            Setemail('');
            Settelefone('');
            SetNmensagem('Usuário cadastrado com sucesso!');
        } catch (error) {
            console.log('Erro ao cadastrar usuário: ', error);
            SetErro('Não foi possível cadastrar no momento.');
        }
    }


    // Formula´rio HTML
    return (
        <>
            <h1>Cadastrar clientes</h1>
            <p>Preencha os campos abaixo:</p>

            <form onSubmit={cadastarCliente}>
                <label htmlFor="nome">Nome completo</label>
                <input
                    type="text"
                    id="nome"
                    value={nome}
                    onChange={(event) => SetNome(event.target.value)}
                    placeholder="Ex: Ana Silva"
                />

                <label htmlFor="email">E-mail</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(event) => Setemail(event.target.value)}
                    placeholder="Ex: ana@email.com"
                />

                <label htmlFor="telefone">Telefone</label>
                <input
                    type="tel"
                    id="telefone"
                    value={telefone}
                    onChange={(event) => Settelefone(event.target.value)}
                    placeholder="Ex: 71 98946-4547"
                />

                <button type="submit">Cadastrar</button>
            </form>
        </>
    )
}
