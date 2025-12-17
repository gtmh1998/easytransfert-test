import React, { useState, useEffect } from 'react';
import { Menu, X, User, ChevronRight, Clock, CheckCircle, XCircle } from 'lucide-react';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  // États pour la gestion de l'API (Test 2)
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // APPEL API RÉEL (Consommation du fichier JSON)
  useEffect(() => {
    setLoading(true);
    
    // On va chercher le fichier dans le dossier public
    fetch('/transactions.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur réseau');
        }
        return response.json();
      })
      .then((data) => {
        // Petit délai artificiel pour que tu voies le chargement (optionnel)
        setTimeout(() => {
          setTransactions(data);
          setLoading(false);
        }, 800);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setError("Impossible de récupérer les transactions. Vérifiez votre connexion.");
        setLoading(false);
      });
  }, []);

  // Configuration des statuts (Couleurs et Icônes)
  const getStatusConfig = (status) => {
    const configs = {
      validated: { label: 'Validée', color: 'bg-green-100 text-green-700', icon: CheckCircle, iconColor: 'text-green-500' },
      pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-700', icon: Clock, iconColor: 'text-yellow-500' },
      failed: { label: 'Échouée', color: 'bg-red-100 text-red-700', icon: XCircle, iconColor: 'text-red-500' }
    };
    return configs[status] || configs.pending;
  };

  // Logique de filtrage
  const filteredTransactions = transactions.filter(t => 
    selectedFilter === 'all' || t.status === selectedFilter
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">ET</span>
              </div>
              <span className="text-xl font-bold text-gray-800 hidden sm:block">EasyTransfert</span>
            </div>

            {/* Menu Desktop */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">Accueil</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition">Transactions</a>
            </nav>

            {/* Profil */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                <User size={20} /> <span>Profil</span>
              </button>
            </div>

            {/* Bouton Mobile */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Contenu Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Mes Transactions</h1>
          <p className="text-gray-600 text-lg">Suivez vos transferts d'argent en temps réel</p>
        </div>

        {/* Boutons de Filtres */}
        <div className="mb-6 flex flex-wrap gap-3">
          {['all', 'validated', 'pending', 'failed'].map((filter) => (
            <button 
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                selectedFilter === filter ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {filter === 'all' ? 'Toutes' : filter === 'validated' ? 'Validées' : filter === 'pending' ? 'En attente' : 'Échouées'}
            </button>
          ))}
        </div>

        {/* GESTION DES ÉTATS (Chargement / Erreur / Liste) */}
        
        {/* 1. Chargement */}
        {loading && (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-500">Chargement des données...</span>
            </div>
        )}

        {/* 2. Erreur */}
        {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Oups ! </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        {/* 3. Liste des transactions */}
        {!loading && !error && (
        <div className="space-y-4">
          {filteredTransactions.map((transaction) => {
            const statusConfig = getStatusConfig(transaction.status);
            const StatusIcon = statusConfig.icon;
            
            return (
              <div key={transaction.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      {/* Icône */}
                      <div className={`p-2 rounded-lg ${statusConfig.color.split(' ')[0]}`}>
                        <StatusIcon className={statusConfig.iconColor} size={24} />
                      </div>
                      {/* Détails */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{transaction.recipient}</h3>
                        <p className="text-sm text-gray-500 mt-1">{transaction.method}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <span className="text-2xl font-bold text-gray-900">{transaction.amount} <span className="text-lg text-gray-600">FCFA</span></span>
                          <span className="text-sm text-gray-500">{transaction.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Statut et Action */}
                  <div className="flex flex-col sm:items-end gap-3">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
                      {statusConfig.label}
                    </span>
                    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition flex items-center gap-1">
                      Détails <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* Cas où la liste est vide */}
        {!loading && !error && filteredTransactions.length === 0 && (
          <div className="text-center py-12"><p className="text-gray-500 text-lg">Aucune transaction trouvée pour ce filtre.</p></div>
        )}
      </main>
    </div>
  );
};

export default App;