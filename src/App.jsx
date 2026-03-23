import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Vendas from './pages/Vendas'; 
import Clientes from './pages/Clientes'
import Produtos from './pages/Produtos';
import Dashboard from './pages/Dashboard';


// Adicione este import
// ... os outros imports

// 1. O COMPONENTE DE LAYOUT (Onde a mágica do design acontece)
const Layout = ({ children }) => {
  const { user, loading } = useAuth();

  // Enquanto o Supabase verifica se você está logado, mostra esta tela:
  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-600 font-medium">
      Carregando sistema...
    </div>
  );

  // Se NÃO estiver logado, manda de volta para a tela de Login
  if (!user) return <Navigate to="/login" />;

  // Se ESTIVER logado, monta a estrutura do protótipo:
  return (
    <div className="flex min-h-screen bg-slate-50"> {/* Fundo cinza claro */}
      <Sidebar /> {/* A nova Sidebar branca que criamos */}
      
      {/* O conteúdo da página fica à direita, com margem para não bater na sidebar (ml-64) */}
      <main className="flex-1 ml-64 p-8 xl:p-12">
        {children}
      </main>
    </div>
  );
};

// ... (mantenha os imports e o componente Layout)

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Rotas Protegidas - Onde o design acontece */}
          
          {/* MUDANÇA AQUI: Trocamos o <h1> pela página Vendas.jsx */}
          <Route path="/" element={<Layout> <Vendas /> </Layout>} />

          <Route path="/clientes" element={<Layout> <Clientes /> </Layout>} />
          <Route path="/vendas" element={<Layout> <Vendas /> </Layout>} />
          <Route path="/produtos" element={<Layout> <Produtos /> </Layout>} />
         <Route path="/" element={<Layout> <Dashboard /> </Layout>} />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;