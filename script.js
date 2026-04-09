document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('bmi-form');
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const resultado = document.getElementById('resultado');
    const imcValor = document.getElementById('imc-valor');
    const imcClassificacao = document.getElementById('imc-classificacao');
    const imcMensagem = document.getElementById('imc-mensagem');
    const meterPointer = document.getElementById('meter-pointer');
    const pointerValue = document.getElementById('pointer-value');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        calcularIMC();
    });

    function calcularIMC() {
        const peso = parseFloat(pesoInput.value);
        const altura = parseFloat(alturaInput.value);

        if (!peso || !altura || peso <= 0 || altura <= 0) {
            return;
        }

        const alturaMetros = altura / 100;
        const imc = peso / (alturaMetros * alturaMetros);
        const imcArredondado = imc.toFixed(1);

        const classificacao = obterClassificacao(imc);

        imcValor.textContent = imcArredondado;
        imcClassificacao.textContent = classificacao.nome;
        imcClassificacao.className = 'result-classification ' + classificacao.classe;
        imcMensagem.textContent = classificacao.mensagem;

        atualizarMedidor(imc);

        resultado.classList.remove('hidden');
        resultado.style.animation = 'none';
        resultado.offsetHeight;
        resultado.style.animation = 'slideIn 0.5s ease forwards';

        resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function obterClassificacao(imc) {
        if (imc < 16) {
            return {
                nome: 'Magreza Grave',
                classe: 'classification-underweight',
                mensagem: 'O seu IMC indica magreza grave. É importante consultar um médico para avaliar o seu estado de saúde e receber orientação nutricional adequada.'
            };
        } else if (imc < 17) {
            return {
                nome: 'Magreza Moderada',
                classe: 'classification-underweight',
                mensagem: 'O seu IMC indica magreza moderada. Recomenda-se consultar um profissional de saúde para um acompanhamento nutricional.'
            };
        } else if (imc < 18.5) {
            return {
                nome: 'Abaixo do Peso',
                classe: 'classification-underweight',
                mensagem: 'O seu IMC indica que está ligeiramente abaixo do peso ideal. Uma alimentação equilibrada pode ajudar a alcançar um peso saudável.'
            };
        } else if (imc < 25) {
            return {
                nome: 'Peso Normal',
                classe: 'classification-normal',
                mensagem: 'Parabéns! O seu IMC está dentro da faixa considerada saudável. Continue a manter hábitos de vida equilibrados.'
            };
        } else if (imc < 30) {
            return {
                nome: 'Sobrepeso',
                classe: 'classification-overweight',
                mensagem: 'O seu IMC indica sobrepeso. Considere adotar hábitos alimentares mais saudáveis e aumentar a atividade física regular.'
            };
        } else if (imc < 35) {
            return {
                nome: 'Obesidade Grau I',
                classe: 'classification-obese-1',
                mensagem: 'O seu IMC indica obesidade grau I. É aconselhável procurar orientação médica para definir um plano de emagrecimento seguro.'
            };
        } else if (imc < 40) {
            return {
                nome: 'Obesidade Grau II',
                classe: 'classification-obese-2',
                mensagem: 'O seu IMC indica obesidade grau II (severa). Procure acompanhamento médico para avaliar riscos e iniciar um tratamento adequado.'
            };
        } else {
            return {
                nome: 'Obesidade Grau III',
                classe: 'classification-obese-3',
                mensagem: 'O seu IMC indica obesidade grau III (mórbida). É fundamental procurar ajuda médica especializada o mais brevemente possível.'
            };
        }
    }

    function atualizarMedidor(imc) {
        const min = 14;
        const max = 42;
        const clamped = Math.max(min, Math.min(max, imc));
        const percentage = ((clamped - min) / (max - min)) * 100;

        meterPointer.style.left = percentage + '%';
        pointerValue.textContent = imc.toFixed(1);
    }
});
