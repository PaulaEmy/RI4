import { Empresa, Cliente, Telefone, Endereco } from "./classes/classes.js"

const telefone1 = new Telefone ('11', '123456789')
const telefone2 = new Telefone ('12', '123456789')
const telefone3 = new Telefone ('13', '123456789')
const telefone4 = new Telefone ('14', '123456789')
const telefone5 = new Telefone ('15', '000000000')
const telefone6 = new Telefone ('16', '000000000')
const telefone7 = new Telefone ('17', '000000000')

const endereco1 = new Endereco ('SP', 'SJC', 'R. rua rua rua', '123')
const endereco2 = new Endereco ('SP', 'SJC', 'R. jacaré', '321')
const endereco3 = new Endereco ('SP', 'SJC', 'R. rua', '231')
const endereco4 = new Endereco ('SP', 'SJC', 'R. rua rua', '132')
const endereco5 = new Endereco ('SP', 'SJC', 'R. aaaaa', '213')
const endereco6 = new Endereco ('SP', 'SJC', 'R. abc', '312')

let empresa = new Empresa('ABC LTDA', 'Mercado', '999999999', endereco1)

empresa.telefones.add(telefone1)
empresa.telefones.add(telefone2)

const cliente1 = new Cliente ('Mariana', '12345678900', endereco2)
const cliente2 = new Cliente ('Gerson', '00987654321', endereco3)
const cliente3 = new Cliente ('Julia', '10293847560', endereco4)
const cliente4 = new Cliente ('Roberto', '56473829101', endereco5)
const cliente5 = new Cliente ('Alexandre', '10569247381', endereco6)

cliente1.telefones.add(telefone3)
cliente1.telefones.add(telefone4)
cliente2.telefones.add(telefone5)
cliente3.telefones.add(telefone6)
cliente4.telefones.add(telefone7)
cliente5.telefones.add(telefone3)

empresa.clientes.add(cliente1)
empresa.clientes.add(cliente2)
empresa.clientes.add(cliente3)
empresa.clientes.add(cliente4)
empresa.clientes.add(cliente5)

console.log(empresa.detalhe())