import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

// Use um projeto Supabase de teste.
const db = createClient('https://SEU-PROJETO.supabase.co', 'SUA_CHAVE_PUBLICAVEL');
const byId = id => document.getElementById(id);
const mensagem = texto => { byId('msg').textContent = texto; };

function bind(id, enviar) {
  byId(id).addEventListener('submit', async evento => {
    evento.preventDefault();
    try {
      mensagem('');
      await enviar(new FormData(evento.currentTarget));
    } catch (erro) {
      mensagem(erro.message);
    }
  });
}

bind('loginform', async dados => {
  const { error } = await db.auth.signInWithPassword({
    email: dados.get('email').trim(),
    password: dados.get('password')
  });
  if (error) throw error;
  mensagem('Sessão iniciada no projeto de teste.');
});

byId('forgot').onclick = () => {
  const form = byId('resetform');
  form.hidden = false;
  form.elements.email.value = byId('loginform').elements.email.value.trim();
  form.elements.email.focus();
};

bind('resetform', async dados => {
  const { error } = await db.auth.resetPasswordForEmail(dados.get('email').trim(), {
    redirectTo: location.origin + location.pathname
  });
  if (error) throw error;
  mensagem('Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.');
});
