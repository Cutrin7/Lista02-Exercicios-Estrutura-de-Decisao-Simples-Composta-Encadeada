const btnEx01 = document.querySelector("#ex01")
const btnEx02 = document.querySelector("#ex02")
const btnEx03 = document.querySelector("#ex03")
const btnEx04 = document.querySelector("#ex04")
const btnEx05 = document.querySelector("#ex05")
const btnEx06 = document.querySelector("#ex06")
const btnEx07 = document.querySelector("#ex07")
const btnEx08= document.querySelector("#ex08")
const btnEx09= document.querySelector("#ex09")
const btnEx10= document.querySelector("#ex10")
const btnEx11= document.querySelector("#ex11")
const btnEx12= document.querySelector("#ex12")
const btnEx13= document.querySelector("#ex13")
const btnEx14= document.querySelector("#ex14")
const btnEx15= document.querySelector("#ex15")
const btnEx16= document.querySelector("#ex16")
const btnEx17= document.querySelector("#ex17")
const btnEx18= document.querySelector("#ex18")
const btnEx19= document.querySelector("#ex19")
const btnEx20= document.querySelector("#ex20")


function ex01() {

    alert("Digite sua idade para verificar a maioridade")

    let idade = parseInt(prompt("Digite sua idade"))

    if (idade > 17) {
        alert("Você é maior de idade")
    } else {
        alert("Você é menor de idade")
    }

}

btnEx01.addEventListener('click', ex01)


function ex02() {

    let nome01 = prompt("Digite seu nome: ")
    let idade01 = parseInt(prompt("Digite sua idade: "))

    let nome02 = prompt("Digite seu nome: ")
    let idade02 = parseInt(prompt("Digite sua idade: "))

    if (idade01 > idade02) {
        alert(nome01 + " é mais velho que " + nome02)
    } else {
        alert(nome02 + " é mais velho que " + nome01)
    }

}

btnEx02.addEventListener('click', ex02)


function ex03() {

    let numero = prompt("Digite um número")

    if (numero > 0) {
        alert("O número é positivo")
    } else if (numero == 0) {
        alert("O número é 0")
    } else {
        alert("O numero é negativo")
    }

}

btnEx03.addEventListener('click', ex03)


function ex04() {

    let idade = prompt("Digite sua idade: ")

    if (idade < 13) {
        alert("Você é criança")
    } else if (idade < 18) {
        alert("Você é adolescente")
    } else if (idade < 60) {
        alert("Você é adulto")
    } else {
        alert("Você é idoso")
    }

}

btnEx04.addEventListener('click', ex04)


function ex05() {
    let numero01 = parseInt(prompt("Digite um número: "))
    let numero02 = parseInt(prompt("Digite outro número: "))

    if (numero01 > numero02) {
        alert(numero01 + " é maior que " + numero02)
    } else {
        alert(numero02 + " é maior que " + numero01)
    }
}

btnEx05.addEventListener('click', ex05)


function ex06() {

    let nota01 = parseInt(prompt("Digite a primeira nota: "))
    let nota02 = parseInt(prompt("Digite a segunda nota: "))
    let nota03 = parseInt(prompt("Digite a terceira nota: "))

    let mediaFinal = (nota01 + nota02 + nota03) / 3

    if(mediaFinal > 6){
        alert("Sua nota foi de " + mediaFinal + " você foi aprovado")
    }else{
        alert("Sua nota foi de " + mediaFinal + " você foi reprovado")
    }

}

btnEx06.addEventListener('click', ex06)


function ex07() {

    let numero = parseInt(prompt("Digite um número para verificar se é ímpar ou par: "))

    if(numero % 2 == 0){
        alert("Seu número é par")
    }else{
        alert("Seu número é ímpar")
    }

}

btnEx07.addEventListener('click', ex07)


function ex08(){

    let salario = parseFloat(prompt("Digite seu sálario: "))

    let salario5 = salario * 0.05
    let salario10 = salario * 0.10

    let salarioFinal5 = salario + salario5
    let salarioFinal10 = salario + salario10

    if(salario >= 2000.00){
        alert("O seu sálario com o bônus de 10% é de " + salarioFinal10)
    }else{
        alert("O seu sálario com o bônus de 5% é de " + salarioFinal5)
    }

}

btnEx08.addEventListener('click', ex08)


function ex09(){

    let mes = prompt("Digite um mês")

    if(mes == "janeiro"){
        alert("Janeiro tem 31 dias")
    }else 
        if(mes == "fevereiro"){
            alert("Fevereiro tem 28 dias")
    }else 
        if(mes == "marco"){
            alert("Marco tem 31 dias")
    }else 
        if(mes == "abril"){
            alert("Abril tem 30 dias")
    }else 
        if(mes == "maio"){
            alert("Maio tem 31 dias")
    }else 
        if(mes == "junho"){
            alert("Junho tem 30 dias")
    }else 
        if(mes == "julho"){
            alert("Julho tem 31 dias")
    }else 
        if(mes == "agosto"){
            alert("Agosto tem 30 dias")
    }else 
        if(mes == "setembro"){
            alert("Setembro tem 31 dias")
    }else 
        if(mes == "outubro"){
            alert("Outubro tem 31 dias")
    }else 
        if(mes == "novembro"){
            alert("Novembro tem 30 dias")
    }else 
        if(mes == "dezembro"){
            alert("Dezembro tem 31 dias")
    }else{
        alert("Digite um mês válido!")
    }

}

btnEx09.addEventListener('click', ex09)


function ex10() {

    let num01 = parseInt(prompt("Digite o primeiro número: "));
    let num02 = parseInt(prompt("Digite o segundo número: "));
    let num03 = parseInt(prompt("Digite o terceiro número: "));

    if (num01 <= num02 && num02 <= num03) {
    alert("A ordem dos números é: " + num01 + ", " + num02 + ", " + num03);
    }else 
        if (num01 <= num03 && num03 <= num02) {
        alert("A ordem dos números é: " + num01 + ", " + num03 + ", " + num02);
    } else
        if (num02 <= num01 && num01 <= num03) {
        alert("A ordem dos números é: " + num02 + ", " + num01 + ", " + num03);
    } else 
        if (num02 <= num03 && num03 <= num01) {
        alert("A ordem dos números é: " + num02 + ", " + num03 + ", " + num01);
    } else 
        if (num03 <= num01 && num01 <= num02) {
        alert("A ordem dos números é: " + num03 + ", " + num01 + ", " + num02);
    } else {
    alert("A ordem dos números é: " + num03 + ", " + num02 + ", " + num01);
}


}

btnEx10.addEventListener('click', ex10)


function ex11() {
    
    let faltas = parseInt(prompt("Digite seu número de faltas em Java "))
    
    if(faltas > 15){
        alert("Você foi reprovado por faltas")
    }else 
        if(faltas >= 10){
        alert("Você ainda pode faltar, mas cuidado")
    }else{
        alert("Você ainda pode faltar")
    }

}

btnEx11.addEventListener('click', ex11)


function ex12() {

let codigo = parseInt(prompt("Digite o código do produto (1 a 5):"));
let quantidade = parseInt(prompt("Digite a quantidade comprada:"));
let preco;
let nomeProduto;

// Definindo os preços de acordo com o código
if (codigo === 1) {
    nomeProduto = "Camiseta";
    preco = 30.00;
} 
else if (codigo === 2) {
    nomeProduto = "Calça";
    preco = 80.00;
} 
else if (codigo === 3) {
    nomeProduto = "Tênis";
    preco = 150.00;
} 
else if (codigo === 4) {
    nomeProduto = "Boné";
    preco = 25.00;
} 
else if (codigo === 5) {
    nomeProduto = "Jaqueta";
    preco = 120.00;
} 
else {
    alert("Código inválido!");
    throw "Erro: código inexistente.";
}

// Calcula o valor total
let total = preco * quantidade;

// Exibe o resultado
alert("Produto: " + nomeProduto + 
      "\nQuantidade: " + quantidade + 
      "\nPreço unitário: R$ " + preco.toFixed(2) + 
      "\nValor total: R$ " + total.toFixed(2));

}

btnEx12.addEventListener('click', ex12)


function ex13(){
    
    let idade = parseInt(prompt("Digite sua idade: "))
    let sexo = prompt("Digite seu sexo")

    if(idade >= 65 & sexo == "homem"){
        alert("Você pode se aposentar")
    }else if(idade >= 60 & sexo == "mulher"){
        alert("Você pode se aposentar")
    }else{
        alert("Você não pode se aposentar")
    }
    
}
btnEx13.addEventListener('click', ex13)


function ex14(){
    
    let peso = parseFloat(prompt("Digite seu peso: "))
    let altura = parseFloat(prompt("Digite sua altura: "))

    let imc = peso / (altura * altura)

    if (imc < 18.5){
        alert(imc + "Abaixo do peso normal")
    }else if (imc < 25){
        alert(imc + "Peso normal")
    }else if (imc < 30){
        alert(imc + "Exesso de peso")
    }else if (imc < 35){
        alert(imc + "Obesidade calsse 1")
    }else if (imc < 40){
        alert(imc + "Obesidade calsse 2")
    }else{
        alert(imc + "Obesidade classe 3")
    }   
}
btnEx14.addEventListener('click', ex14)


function ex15(){
   
let nome = prompt("Digite seu nome: ")
let nota = parseInt(prompt("Digite sua nota: "))

if(nota >= 7){
    alert(nome + " sua nota foi " + nota +", você está aprovado")
}else{
    alert(nome + " sua nota foi " + nota + ", você reprovou")
}
    
}
btnEx15.addEventListener('click', ex15)


function ex16(){
    
const macas = 0.50
const macasDesconto = 0.40

let quantidade =parseInt(prompt("Digite a quantidade de maças compradas: "))

let macasComDesconto = macasDesconto * quantidade
let macasCheio = macas * quantidade

if(quantidade >= 12){
    alert("O preço das maças foi: R$" + macasComDesconto)
}else{
    alert("O preço das maças foi: R$" + macasCheio)
}

}
btnEx16.addEventListener('click', ex16)


function ex17(){
    
    const salarioMinimo = 1518.00

    let salarioFuncionario = parseFloat(prompt("Digite seu salario: "))

    if(salarioFuncionario > 0){
        let quantidade = salarioFuncionario / salarioMinimo
        alert(`Você recebe ${quantidade.toFixed(2)} salarios mínimos`)
    }else{
        alert("Digite um valor de sálario válido")
    }
    
}
btnEx17.addEventListener('click', ex17)


function ex18(){
    
let nome = prompt("Digite seu nome: ")
let turno = prompt("Digite seu turno M ou V ")

if(turno == "M" || turno == "m"){
    alert("Bom dia, " + nome )
}else 
    if(turno == "V" || turno == "v"){
    alert("Boa tarde, " + nome )
}else{
    alert("Digite um turno válido")
}

}
btnEx18.addEventListener('click', ex18)


function ex19(){

let idade = parseInt(prompt("Digite sua idade"))

if (idade < 16){
        alert("Você não pode votar")
}else
    if(idade < 18){
        alert("Seu voto é opicional")
}else 
    if(idade > 70){
        alert("Seu voto é opicional")
}else{
    alert("Seu voto é obrigatorio")
}

}
btnEx19.addEventListener('click', ex19)


function ex20(){

let num01 = parseInt(prompt("Digite o primeiro número"))
let num02 = parseInt(prompt("Digite o segundo número"))
let num03 = parseInt(prompt("Digite o terceiro número"))

let resultado = (num01 + num02 + num03) / 3

if (resultado >= 7){
    alert("Você foi aprovado")
}else{
    alert("Você reprovou")
}

}
btnEx20.addEventListener('click', ex20)

