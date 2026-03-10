//                  0        1       2        3        4        5       6        7
const materiais = ["Caderno Universitário", "Caneta Esferográfica", "Lápis de Cor", "Borracha Branca", "Régua de 30 cm", "Caneta Marca-texto", "Apontador com depósito", "Cola Branca"]
const valores = [ 20.00   ,  3.00  ,    12.00    ,  3.00   ,   4.00   ,  5.00   ,  7.00   ,  9.00  ]
function mostrarmateriais(){
    let contador = 0
    console.log("-----Lista de Produtos-----")
    while(contador < materiais.length){
        console.log(materiais[contador] + " - R$ " + valores[contador])
        contador = contador + 1
    }
    console.log("---------------------------")
}


// Adicionar novos elementos na lista
function novoProduto(material, valor){
    materiais.push(material)
    valores.push(valor)
}

// Remover o último
function deletarProduto(indice){
    materiais.splice(indice, 1)
    valores.splice(indice, 1)
}

mostrarmateriais()
novoProduto("Caderneta", 19)
mostrarmateriais()
deletarProduto(2)
mostrarmateriais()