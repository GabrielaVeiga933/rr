import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import { Container, Form, Button, Alert } from "react-bootstrap";

function Produto() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [message, setMessage] = useState(null);

  async function cadastrar(e) {
    e.preventDefault(); // Previne o recarregamento da página
    setMessage(null);

    try {
      const produtoData = {
        nome,
        preco: Number(preco),
        descricao,
        quantidade: Number(quantidade)
      };

      const docRef = await addDoc(collection(db, "produtos"), produtoData);
      console.log("Produto cadastrado com sucesso! ID:", docRef.id);
      setMessage({ type: 'success', text: `Produto cadastrado com sucesso! ID: ${docRef.id}` });

      // Resetar os campos
      setNome('');
      setPreco('');
      setDescricao('');
      setQuantidade('');
    } catch (error) {
      console.error("Erro ao cadastrar produto: ", error);
      setMessage({ type: 'danger', text: `Erro ao cadastrar produto: ${error.message}` });
    }
  }

  return (
    <Container className="my-5">
      <h1>Cadastro de Produto</h1>
      
      {message && <Alert variant={message.type}>{message.text}</Alert>}

      <Form onSubmit={cadastrar}>
        <Form.Group className="mb-3" controlId="formNome">
          <Form.Label>Nome do produto</Form.Label>
          <Form.Control
            type="text"
            placeholder="Digite o nome do produto"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formQuantidade">
          <Form.Label>Quantidade em estoque</Form.Label>
          <Form.Control
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            min="0"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPreco">
          <Form.Label>Preço do produto (R$)</Form.Label>
          <Form.Control
            type="number"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            step="0.01"
            min="0"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescricao">
          <Form.Label>Descrição</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Cadastrar
        </Button>
      </Form>
    </Container>
  );
}

export default Produto;
