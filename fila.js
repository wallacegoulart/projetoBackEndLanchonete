class Fila{

    constructor(){
        this.itens = []
    }

    enfileirar(item){
        this.itens.push(item);
    }

    desenfileirar(){
        if(this.estaVazia()){
            return "A fila esta vazia";
        }
        return this.itens.shift();
    }

    frente(){
        if(this.estaVazia()){
            return "A fila esta vazia";
        }
        return this.itens[0];
    }

    estaVazia(){
        return this.itens.length === 0;
    }

    tamanho(){
        return this.itens.length;
    }
}

export default Fila;