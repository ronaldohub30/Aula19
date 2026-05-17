import { useEffect, useState } from "react";
import api from "./services/api";

function App() {

  const [produtos, setProdutos] = useState([]);

  const [nome, setNome] = useState("");

  const [preco, setPreco] = useState("");

  async function carregarProdutos() {

    const response = await api.get("/Produtos");

    setProdutos(response.data);
  }

  async function adicionarProduto(e) {

    e.preventDefault();

    const novoProduto = {
      id: 0,
      nome,
      preco: Number(preco)
    };

    await api.post("/Produtos", novoProduto);

    setNome("");

    setPreco("");

    carregarProdutos();
  }

  async function excluirProduto(id) {

    await api.delete(`/Produtos/${id}`);

    carregarProdutos();
  }

  async function editarProduto(produto) {

    const novoNome = prompt("Novo nome:", produto.nome);

    const novoPreco = prompt("Novo preço:", produto.preco);

    if (!novoNome || !novoPreco) return;

    await api.put(`/Produtos/${produto.id}`, {
      id: produto.id,
      nome: novoNome,
      preco: Number(novoPreco)
    });

    carregarProdutos();
  }

  useEffect(() => {

    carregarProdutos();

  }, []);

  return (

      <div
          style={{
            minHeight: "100vh",
            background: "linear-gradient(to bottom, #7fa6c7, #dce8f2)",
            padding: "40px"
          }}
      >

        <div
            className="container"
            style={{
              backgroundColor: "rgba(255,255,255,0.88)",
              borderRadius: "25px",
              padding: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
        >

          <h1
              style={{
                textAlign: "center",
                fontSize: "52px",
                fontWeight: "bold",
                color: "#1b2a38",
                marginBottom: "40px"
              }}
          >
            Produtos da API
          </h1>

          <form
              onSubmit={adicionarProduto}
              className="row g-3 mb-5"
          >

            <div className="col-md-5">

              <input
                  type="text"
                  className="form-control"
                  placeholder="Nome do produto"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  style={{
                    padding: "15px",
                    borderRadius: "15px",
                    border: "2px solid #5f7f99"
                  }}
              />

            </div>

            <div className="col-md-5">

              <input
                  type="number"
                  className="form-control"
                  placeholder="Preço"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  style={{
                    padding: "15px",
                    borderRadius: "15px",
                    border: "2px solid #5f7f99"
                  }}
              />

            </div>

            <div className="col-md-2 d-grid">

              <button
                  type="submit"
                  className="btn"
                  style={{
                    backgroundColor: "#1b2a38",
                    color: "white",
                    borderRadius: "15px",
                    fontWeight: "bold",
                    padding: "15px"
                  }}
              >
                Adicionar
              </button>

            </div>

          </form>

          <div className="row">

            {produtos.map((produto) => (

                <div
                    key={produto.id}
                    className="col-md-6 mb-4"
                >

                  <div
                      style={{
                        background: "linear-gradient(to bottom, #ffffff, #edf3f8)",
                        borderRadius: "25px",
                        padding: "30px",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                        border: "1px solid #d5e2ec",
                        transition: "0.3s"
                      }}
                  >

                    <h2
                        style={{
                          color: "#1b2a38",
                          fontWeight: "bold",
                          marginBottom: "15px"
                        }}
                    >
                      {produto.nome}
                    </h2>

                    <p
                        style={{
                          fontSize: "18px",
                          color: "#4c657a",
                          marginBottom: "25px"
                        }}
                    >
                      Preço: R$ {produto.preco}
                    </p>

                    <button
                        onClick={() => editarProduto(produto)}
                        className="btn me-2"
                        style={{
                          backgroundColor: "#406882",
                          color: "white",
                          borderRadius: "12px",
                          padding: "10px 20px",
                          border: "none",
                          fontWeight: "bold"
                        }}
                    >
                      Editar
                    </button>

                    <button
                        onClick={() => excluirProduto(produto.id)}
                        className="btn"
                        style={{
                          backgroundColor: "#1b2a38",
                          color: "white",
                          borderRadius: "12px",
                          padding: "10px 20px",
                          border: "none",
                          fontWeight: "bold"
                        }}
                    >
                      Excluir
                    </button>

                  </div>

                </div>

            ))}

          </div>

        </div>

      </div>
  );
}

export default App;