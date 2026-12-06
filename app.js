/* desafio 1
let numeroDeVendas = 50;
let saldoDisponivel = 1000;

let mensagemDeErro = "Erro! Preencha todos os campos";
alert(mensagemDeErro);

let nome = prompt('Qual seu nome?');
let idade = prompt("Digite sua idade");
if (idade>=18){
    alert('Pode tirar habilitação!')
}
*/

/*
//Desafio 2 
let diaDaSemana = prompt('Qual é o dia da semana?');
if (diaDaSemana == 'Sabado'){
    alert('Bom fim de Semana!');

} else if (diaDaSemana == 'Domingo'){
    alert('Bom fim de Semana!');

} else {
    alert('Boa Semana!');

}
//Verificar se é negativo ou positivo
let numero = prompt('Digite um numero... ');
if (numero >=0){
    alert('É POSITIVO!');
}else{
    alert('É NEGATIVO!!')
}

// Pontuação de Jogo
let pontuacao = prompt('qual sua pontuação?');
if (pontuacao>=100){
    alert('PARABEN VC VENCEU!');

}else{
    alert('TENTE NOVAMENTE!');
}

//Mostrar Saldo com template String
let saldo = prompt("Qual seu saldo??");
alert(`Seu saldo é... ${saldo}`);

//Boas Vindas
let nome= prompt("Qual seu nome???");
alert('Bem vindooo ' + nome);
*/

//DESAFIO 3
/*
//1. Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

let contador = 1;
while (contador<=10){
    console.log(contador);
    contador++;
}

//2. Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.
let contador2 = 10;
while(contador2>=0){
    console.log(contador2);
    contador2--;
}
// 3. Crie um programa de contagem regressiva. Peça um número e conte deste 
// número até 0, usando um loop while no console do navegador.
let numeroUsuario = prompt('Digite um Numero! Que eu vou fazer a contagem Regressiva no Console :D');
while(numeroUsuario>=0){
    console.log(numeroUsuario);
    numeroUsuario--;
}
//4. Crie um programa de contagem progressiva. 
// Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.
let numeroUsuario2 = prompt('Digite um numero! Eu vou contar de 0 até ele :)');
let contador3=0;
while(numeroUsuario2>=contador3){
    console.log(contador3);
    contador3++;
}
*/


/*
//DESAFIO 4
// 1 . Utilize o console.log para exibir uma mensagem de boas-vindas.
console.log('Boas Vindas!!!');
//2. Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o 
// console.log para exibir a mensagem "Olá, [seu nome]!" no console do navegador.
let nome = "Henrique";
console.log(`Boas vindas ${nome}!`);

//3. Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, 
// utilize o alert para exibir a mensagem "Olá, [seu nome]!" .
alert(`Bem vindo, ${nome}.`);

//4. Utilize o prompt e faça a seguinte pergunta: Qual a linguagem de 
// programação que você mais gosta?. Em seguida, armazene a resposta 
// em uma variável e mostre no console do navegador.
let linguagem = prompt("Qual sua linguagem de programação favorita?");
console.log(`A linguagem favorita é ${linguagem}`);

//5. Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo 
// a elas valores numéricos de sua escolha. Em seguida, realize a soma desses 
// dois valores e armazene o resultado em uma terceira variável chamada "resultado". 
// Utilize o console.log para mostrar a mensagem "A soma de [valor1] e [valor2] é 
// igual a [resultado]." no console.
let valor1 = 1;
let valor2 = 2;
let resultado = valor1 + valor2;
console.log(`resultado da soma é ${resultado}`);

//6.Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas 
// valores numéricos de sua escolha. Em seguida, realize a subtração desses dois valores 
// e armazene o resultado em uma terceira variável chamada "resultado". Utilize o 
// console.log para mostrar a mensagem "A diferença entre [valor1] e [valor2] é igual 
// a [resultado]." no console.
let resultado2 = valor1 - valor2;
console.log(`A diferença entre ${valor1} e ${valor2} é igual a ${resultado2}`);

//7.Peça ao usuário para inserir sua idade com prompt. Com base na idade inserida, 
// utilize um if para verificar se a pessoa é maior ou menor de idade, exibindo uma 
// mensagem apropriada no console.
let idade = prompt("Insira sua idade :D");
let palavra = idade>=18 ? 'maior':'menor';
console.log(`Vc é ${palavra} de idade`);

//8.Crie uma variável "numero" e peça um valor com prompt verifique se é positivo, 
// negativo ou zero. Use if-else para imprimir a respectiva mensagem.

let numero =  prompt('Me dê um número :D');

if (numero>0){
    console.log('É positivo');
}else if(numero<0){
    console.log('É negativo');
} else{
    console.log('è zero');
}

//9.Use um loop while para imprimir os números de 1 a 10 no console.
let num=1;
while(num<=10){
    console.log(num);
    num++;
}

//10. Crie uma variável "nota" e atribua um valor numérico a ela. Use if-else para 
// determinar se a nota é maior ou igual a 7 e exiba "Aprovado" ou "Reprovado" no console.
let nota =5;
let situacao = nota>=7 ? 'Aprovado':'Reprovado';
console.log(`Vc está ${situacao}`)

//11.Use o Math.random para gerar qualquer número aleatório e exiba esse número no console.
console.log(`numero aleatorio ${Math.random()}`);

//12.Use o Math.random para gerar um número inteiro entre 1 e 10 e exiba esse número no console.
console.log(`numero aleatorio inteiro entre 1 e 10: ${parseInt(Math.random()*10)+1}`);

//13.Use o Math.random para gerar um número inteiro entre 1 e 1000 e exiba esse número no console.
console.log(`numero aleatorio inteiro entre 1 e 1000: ${parseInt(Math.random()*1000)+1}`);
*/
//Comentário

alert('Boas Vindas ao meu primeiro Jogo! O Número Secreto!');

let numeroMaximo = prompt('Vc quer adivinhar com um numero de até quanto??');

let numeroSecreto = parseInt(Math.random()*numeroMaximo+1);
console.log(numeroSecreto);  //Mensagem no Console

let chute;
//contador
let tentativas = 1;

console.log('estou aprendendo sobre alteração');

// formas de msg no console:
console.log('Valor do chute: ', chute);
console.log('Valor do chute:' + chute);
console.log('Resultado da comparação:', chute == numeroSecreto);

//Enquanto chute nao for igual ao numero secreto
while (chute != numeroSecreto){
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);

    if  (numeroSecreto == chute) {
        break;

    } else {
        //alert('Errouuu! O NÚMERO SECRETO É: ' + numeroSecreto + ', VOÇÊ ESCOLHEU: ' + chute);
        if(numeroSecreto < chute){
            alert(`O numero secreto é menor que ${chute}`);

        } else {
            alert(`O numero secreto é maior que ${chute}`);
        }

        tentativas++; // tentativas = tentativas+1
    }   
}

let palavraTentativa = tentativas >1 ? 'tentativas' : 'tentativa' // OPERADOR TERNÁRIO
alert(`ACERTOUUU!!!! O NÚMERO SECRETO É ${numeroSecreto} com ${tentativas} ${palavraTentativa}`);

