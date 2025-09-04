export class Empresa{
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco){
        this.endereco = endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()

        this.detalhe = () => {
            console.log('Razão Social: ' + this.razaoSocial + '')
            console.log('Nome Fantasia: ' + this.nomeFantasia)
            console.log('-----------------')

            this.clientes.forEach(cliente => {
                console.log(`Nome: ${cliente.nome}`)
                console.log(`Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numero}`)

                cliente.telefones.forEach(telefone => {
                console.log(`DDD: ${telefone.DDD} Número: ${telefone.numero}`)
            });
            });
    }
    }

    get pegarCNPJ(){
        return this.#cnpj
    }

    set novoNome(novoNome){
        this.nomeFantasia = novoNome
    }

    set novaRazaoSocial(novaRazaoSocial) {
        this.razaoSocial = novaRazaoSocial
    }

    get pegarNome(){
        return this.nomeFantasia
    }

    get pegarRazaoSocial(){
        return this.razaoSocial
    }

    get pegarEndereco(){
        return this.endereco
    }

    get nomeUpper(){
        return this.nomeFantasia.toUpperCase()
    }

    get nomeLower(){
        return this.nomeFantasia.toLowerCase()
    }

    get razaoSocialUpper(){
        return this.razaoSocial.toUpperCase()
    }

    get razaoSocialLower(){
        return this.razaoSocial.toLowerCase()
    }

    get enderecoUpper(){
        return this.endereco.toUpperCase()
    }

    get enderecoLower(){
        return this.endereco.toLowerCase()
    }

    
}


export class Cliente{
    #cpf
    constructor(nome, cpf, endereco){
        this.nome = nome
        this.#cpf = cpf
        this.endereco = endereco
        this.telefones = new Set()
    }

    get pegarCPF(){
        return this.#cpf
    }

    get pegarNome(){
        return this.nome
    }

    get pegarEndereco(){
        return this.endereco
    }

    set novoNome(novoNome){
        this.nome = novoNome
    }

    set novoEndereco(novoEndereco){
        this.endereco = novoEndereco
    }

    get nomeUpper(){
        return this.nome.toUpperCase()
    }

    get nomeLower(){
        return this.nome.toLowerCase()
    }

    get enderecoUpper(){
        return this.endereco.toUpperCase()
    }

    get enderecoLower(){
        return this.endereco.toLowerCase()
    }
}

export class Telefone{
    constructor(DDD, numero){
        this.DDD = DDD
        this.numero = numero
    }

    get pegarDDD(){
        return this.DDD
    }

    get pegarNumero(){
        return this.numero
    }

    set novoDDD(novoDDD){
        this.DDD = novoDDD
    }

    set novoNumero(novoNumero){
        this.numero = novoNumero
    }
}

export class Endereco{
    constructor(estado, cidade, rua, numero){
        this.estado = estado
        this.cidade = cidade,
        this.rua = rua
        this.numero = numero
    }

    get pegarEstado(){
        return this.estado
    }

    get pegarCidade(){
        return this.cidade
    }

    get pegarRua(){
        return this.rua
    }

    get pegarNumero(){
        return this.numero
    }

    set novoEstado(novoEstado){
        this.estado = novoEstado
    }

    set novaCidade(novaCidade){
        this.cidade = novaCidade
    }

    set novaRua(novaRua){
        this.rua = novaRua
    }

    set novoNumero(novoNumero){
        this.numero = novoNumero
    }

    get estadoUpper(){
        return this.estado.toUpperCase()
    }

    get estadoLower(){
        return this.estado.toLowerCase()
    }

    get cidadeUpper(){
        return this.cidade.toUpperCase()
    }

    get cidadeLower(){
        return this.cidade.toLowerCase()
    }

    get ruaUpper(){
        return this.rua.toUpperCase()
    }

    get ruaLower(){
        return this.rua.toLowerCase()
    }
}