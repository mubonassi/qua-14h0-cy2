document.getElementById('cadastro').addEventListener('submit', function(event){
  event.preventDefault();

  nome = document.getElementById('nome').value;
  idade = document.getElementById('idade').value;
  email = document.getElementById('email').value;
  senha = document.getElementById('senha').value;

  txtNome = document.getElementById('txtNome');
  txtIdade = document.getElementById('txtIdade');
  txtEmail = document.getElementById('txtEmail');
  txtSenha = document.getElementById('txtSenha');

  txtNome.textContent = nome;
  txtIdade.textContent = idade;
  txtEmail.textContent = email;
  txtSenha.textConent = senha;

  informacoes =  document.getElementById('informacoes');
  informacoes.style.display = 'block';
});

function enviarForm(comando){
  formulario = document.getElementById('cadastro');
  informacoes =  document.getElementById('informacoes');
  informacoes.style.display = 'none';
  formulario.reset();

  if (comando == 'cadastrar'){
    alert('Cadastro realizado com sucesso!');
  }
  else if (comando == 'cancelar'){
    alert('Cadastro cancelado!')
  }
}