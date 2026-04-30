/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { User, UserRole } from './types';
import LandingPage from './components/LandingPage';
import Layout from './components/Layout';
import VendedorDashboard from './components/VendedorDashboard';
import EstafetaDashboard from './components/EstafetaDashboard';
import AdminDashboard from './components/AdminDashboard';

const MOCK_USERS: Record<Exclude<UserRole, null>, User> = {
  VENDEDOR: {
    id: 'V-1024',
    name: 'Loja do Futuro Lda',
    email: 'vendedor@exemplo.ao',
    role: 'VENDEDOR',
    balance: 850000,
  },
  ESTAFETA: {
    id: 'E-42',
    name: 'Mauro Estafeta',
    email: 'mauro@exemplo.ao',
    role: 'ESTAFETA',
    balance: 14200,
  },
  ADMIN: {
    id: 'ADM-01',
    name: 'Admin Central',
    email: 'admin@logilocal.ao',
    role: 'ADMIN',
    balance: 0,
  }
};

export default function App() {
  const [user, setUser] = React.useState<User | null>(null);

  const handleLogin = (role: UserRole) => {
    if (role) {
      setUser(MOCK_USERS[role]);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <Layout user={user} onLogout={handleLogout}>
      {user.role === 'VENDEDOR' && <VendedorDashboard user={user} />}
      {user.role === 'ESTAFETA' && <EstafetaDashboard user={user} />}
      {user.role === 'ADMIN' && <AdminDashboard />}
    </Layout>
  );
}
