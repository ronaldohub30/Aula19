using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProdutosController : ControllerBase
{
    private static List<Produto> produtos = new();

    [HttpGet]
    public ActionResult<IEnumerable<Produto>> Get()
    {
        return Ok(produtos);
    }

    [HttpPost]
    public ActionResult<Produto> Post(Produto produto)
    {
        produto.Id = produtos.Count + 1;

        produtos.Add(produto);

        return Ok(produto);
    }

    [HttpDelete("{id}")]
    public ActionResult Delete(int id)
    {
        var produto = produtos.FirstOrDefault(p => p.Id == id);

        if (produto == null)
        {
            return NotFound();
        }

        produtos.Remove(produto);

        return Ok();
    }

    [HttpPut("{id}")]
    public ActionResult Put(int id, Produto produtoAtualizado)
    {
        var produto = produtos.FirstOrDefault(p => p.Id == id);

        if (produto == null)
        {
            return NotFound();
        }

        produto.Nome = produtoAtualizado.Nome;

        produto.Preco = produtoAtualizado.Preco;

        return Ok(produto);
    }
}

public class Produto
{
    public int Id { get; set; }

    public string Nome { get; set; }

    public decimal Preco { get; set; }
}