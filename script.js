import entradaDeDados from 'readline-sync';

let encerar = 1;
let valorDivida = 0;
let diasEmAtraso = 0;
let valorDividaComJuros = 0;

// loop para realizar a operação pelo menos uma vez
do {
    console.log('\n');    
    console.log('---------------------------------')
    console.log('-------Aplicação de Juros--------')
    console.log('---------------------------------' + '\n')
    encerar = false;

    // Pegando os valores do usuario
    valorDivida = Number(entradaDeDados.question('Informe o valor devido: R$ '));
    
    // Verificando o valor da divida
    if (valorDivida > 0) {
        diasEmAtraso = Number(entradaDeDados.question('Informe quantos dias a divida esta em atraso: '));

        // Verificando os dias em atraso
        if(diasEmAtraso > 0) {

            if (diasEmAtraso <=15) { // Calculando o valor da divida se for menor ou igual a 15 dias de atraso
                valorDividaComJuros = valorDivida + Number(valorDivida * 0.05);

                console.log('\n' + 'Valor original da divida: R$ ' + valorDivida);
                console.log('Dias atrasados: '+ diasEmAtraso);
                console.log('Taxa de jutos: 5%');
                console.log('\n');
                console.log('Valor total com juros: R$ ' + valorDividaComJuros + '\n');
            

            } else { //Calculando o valor da divida se for mais que 15 dias
                valorDividaComJuros = valorDivida + Number(valorDivida * 0.1);

                console.log('\n' + 'Valor original da divida: R$ ' + valorDivida);
                console.log('Dias atrasados: '+ diasEmAtraso);
                console.log('Taxa de jutos: 10%');
                console.log('\n');
                console.log('Valor total com juros: R$ ' + valorDividaComJuros + '\n');
            }
        }   else { // Retorno caso não a dias em atraso
            console.log('\n');
            console.log('Sua divida não está atrasada.')
            console.log('\n');
        }
    } else { // Retorno caso o valor informado for menor ou igual a zero
        console.log('\n');
        console.log('O valor digitado foi igual o menor que zero.')
        console.log('\n');
    }
    
    // entrada que define se vai ou não encerrar o loop
    encerar = Number(entradaDeDados.question("Digite 1 para reiniciar ou 2 para sair: "));
    
    
} while(encerar == 1)
    
    // mensagem de fim
    console.log('\n');
    console.log('---------------------------------')
    console.log('-------Aplicação Encerrada-------')
    console.log('---------------------------------')



