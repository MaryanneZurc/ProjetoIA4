import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { LogIn, UserPlus, Mail, Lock, User } from 'lucide-react';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        // CADASTRO: O 'full_name' vai para o metadata e o Trigger SQL cria o perfil
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } }
        });
        if (error) throw error;
        alert('Cadastro realizado! Verifique seu e-mail (ou faça login se a confirmação estiver desativada).');
      } else {
        // LOGIN
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            {isSignUp ? 'Criar Conta' : 'Bem-vindo'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isSignUp ? 'Preencha os dados abaixo' : 'Entre com suas credenciais'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          {isSignUp && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400 size-5" />
              <input
                type="text"
                placeholder="Nome Completo"
                required
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400 size-5" />
            <input
              type="email"
              placeholder="E-mail"
              required
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400 size-5" />
            <input
              type="password"
              placeholder="Senha"
              required
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors flex justify-center items-center gap-2"
          >
            {loading ? 'Processando...' : isSignUp ? <><UserPlus size={20}/> Cadastrar</> : <><LogIn size={20}/> Entrar</>}
          </button>
        </form>

        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="w-full mt-6 text-sm text-blue-600 hover:underline"
        >
          {isSignUp ? 'Já tem uma conta? Faça login' : 'Não tem conta? Cadastre-se agora'}
        </button>
      </div>
    </div>
  );
}