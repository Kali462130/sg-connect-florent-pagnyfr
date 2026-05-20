// Mock Users
export const MOCK_USERS = [
  {
    identifierClient: '5418759624',
    secretCode: '461247'
  }
];

// Mock Dashboard
export const MOCK_DASHBOARD = {
  client: {
    identifierClient: '5418759624',
    name: 'Florent Pagny'
  },
  balance: {
    available: '2 000 000,00 £',
    performance: '+2,4%',
    since: 'depuis 2022'
  },
  blockedAccount: {
    title: 'Compte Bloqué',
    amount: '30 000,00 £',
    subtitle: 'Frais de déblocage',
    balance: '30 000,00 £'
  },
  savings: [
    {
      label: 'Livret A',
      amount: '3 200,00 €',
      target: '22 950 €',
      ratio: '13.9%',
      progress: 0.139
    },
    {
      label: 'PEL',
      amount: '15 800,00 €',
      target: '61 200 €',
      ratio: '25.8%',
      progress: 0.258
    }
  ],
  distribution: {
    total: '2 080 €',
    categories: [
      { label: 'Alimentation', percentage: '22%', color: '#dc1430' },
      { label: 'Transport', percentage: '13%', color: '#ef4444' },
      { label: 'Autres', percentage: '9%', color: '#9ca3af' },
      { label: 'Logement', percentage: '41%', color: '#1f2937' },
      { label: 'Loisirs', percentage: '15%', color: '#4b5563' }
    ]
  },
  quickActions: [
    { id: 'act-1', label: 'Virement', target: 'transfer' },
    { id: 'act-2', label: 'QR Code', target: 'dashboard' },
    { id: 'act-3', label: 'Factures', target: 'dashboard' },
    { id: 'act-4', label: 'Sécurité', target: 'security' }
  ],
  card: {
    brand: 'VISA PREMIER',
    number: '•••• •••• •••• 3674',
    owner: 'FLORENT PAGNY',
    expiry: '02/26'
  },
  transactions: [
    { id: 'txn-1', merchant: 'Cachet de concert - Paris Olympia', date: '12 Mai 2025', amount: '+145 000,00 €', type: 'credit', category: 'salary' },
    { id: 'txn-2', merchant: 'Carrefour Market', date: '10 Mai 2025', amount: '-86,42 €', type: 'debit', category: 'shopping' },
    { id: 'txn-3', merchant: 'Droits SACEM - Avril', date: '30 Avr 2025', amount: '+32 000,00 €', type: 'credit', category: 'salary' },
    { id: 'txn-4', merchant: 'Loyer studio répétition', date: '02 Avr 2025', amount: '-1 200,00 €', type: 'debit', category: 'transfer' },
    { id: 'txn-5', merchant: 'Total Energies', date: '18 Mar 2025', amount: '-74,20 €', type: 'debit', category: 'car' },
    { id: 'txn-6', merchant: 'Virement de Marc Lefevre', date: '09 Jan 2025', amount: '+18 500,00 €', type: 'credit', category: 'transfer' },
    { id: 'txn-7', merchant: 'Virement vers Claire Bonnet', date: '03 Déc 2024', amount: '-4 500,00 €', type: 'debit', category: 'transfer' },
    { id: 'txn-8', merchant: 'Cachet de concert - Bruxelles', date: '22 Nov 2024', amount: '+98 000,00 €', type: 'credit', category: 'salary' },
    { id: 'txn-9', merchant: 'Apple Services', date: '21 Nov 2024', amount: '-9,99 €', type: 'debit', category: 'games' },
    { id: 'txn-10', merchant: 'Assurance tournée', date: '14 Oct 2024', amount: '-6 400,00 €', type: 'debit', category: 'transfer' },
    { id: 'txn-11', merchant: 'Cachet de concert - Genève', date: '30 Août 2024', amount: '+72 000,00 €', type: 'credit', category: 'salary' },
    { id: 'txn-12', merchant: 'Starbucks', date: '15 Juin 2024', amount: '-6,40 €', type: 'debit', category: 'coffee' },
    { id: 'txn-13', merchant: 'Location matériel son', date: '28 Mai 2024', amount: '-1 800,00 €', type: 'debit', category: 'transfer' },
    { id: 'txn-14', merchant: 'Droits voisins - Semestre 1', date: '09 Avr 2024', amount: '+42 500,00 €', type: 'credit', category: 'salary' },
    { id: 'txn-15', merchant: 'Fnac Paris', date: '08 Oct 2023', amount: '-249,90 €', type: 'debit', category: 'shopping' }
  ]
};

// Mock Account
export const MOCK_ACCOUNT = {
  title: 'Compte bloqué',
  description: "Opération impossible. Votre compte est actuellement bloqué. Pour effectuer un virement ou toute autre opération sur ce compte, vous devez d'abord procéder au déblocage de votre compte.",
  fees: '30 000,00 £',
  owner: 'Florent Pagny',
  blockedBalance: '30 000,00 £',
  manager: 'Michel Lemaire',
  managerTitle: 'Conseiller gestionnaire de compte',
  actionLabel: "J'ai compris"
};

// Mock Card
export const MOCK_CARD = {
  brand: 'VISA PREMIER',
  number: '4973 5570 9822 3674',
  maskedNumber: '•••• •••• •••• 3674',
  owner: 'FLORENT PAGNY',
  expiry: '02/26',
  cvv: '292',
  monthlyLimit: '1 850 €',
  monthlyLimitMax: '3 000 €',
  renewalDate: '1er février',
  utilization: '61.7%',
  utilizationValue: 0.617,
  onlinePayments: true,
  contactless: true
};

// Mock Transfer
export const MOCK_TRANSFER = {
  balance: '2 000 000,00 £',
  beneficiaries: [
    { id: 'ben-2', name: 'Claire Bonnet', account: 'FR14 2004 1010 0505 0001 3M02 606' },
    { id: 'ben-3', name: 'Nathalie Roux', account: 'FR76 3000 6000 0112 3456 7890 190' },
    { id: 'ben-4', name: 'Marc Lefevre', account: 'FR76 1027 8006 1200 0203 0450 187' },
    { id: 'ben-5', name: 'Julie Leroy', account: 'FR76 3000 3004 4000 0505 0606 071' },
    { id: 'ben-6', name: 'Michel Bernard', account: 'FR76 1027 9000 1122 3344 5566 789' },
    { id: 'ben-7', name: 'Sylvie Morel', account: 'FR76 3000 4005 5000 0606 0707 082' }
  ],
  recentTransfers: [
    { id: 'prev-1', label: 'Virement vers Claire Bonnet', amount: '-4 500,00 €', date: '03 Déc 2024' },
    { id: 'prev-2', label: 'Virement de Marc Lefevre', amount: '+18 500,00 €', date: '09 Jan 2025' },
    { id: 'prev-3', label: 'Virement vers Jean-Pierre Dupont', amount: '-2 750,00 €', date: '18 Nov 2024' },
    { id: 'prev-4', label: 'Virement de Nathalie Roux', amount: '+8 200,00 €', date: '06 Oct 2024' }
  ]
};

// Mock Security
export const MOCK_SECURITY = {
  title: 'Sécurité',
  subtitle: 'Gérez vos paramètres de sécurité',
  level: 'Compte sécurisé',
  levelDescription: 'Niveau de sécurité élevé',
  options: [
    {
      id: '2fa',
      title: 'Authentification à deux facteurs',
      description: 'Recevez un code par SMS pour chaque connexion',
      enabled: true
    },
    {
      id: 'biometry',
      title: 'Connexion biométrique',
      description: 'Utilisez votre empreinte digitale ou Face ID',
      enabled: true
    },
    {
      id: 'alerts',
      title: 'Alertes de sécurité',
      description: "Notifications en cas d'activité suspecte",
      enabled: true
    },
    {
      id: 'autoLock',
      title: 'Verrouillage automatique',
      description: "Déconnexion après 5 minutes d'inactivité",
      enabled: false
    }
  ],
  controls: [
    {
      id: 'change-code',
      title: 'Modifier le code secret',
      description: "Changez votre code d'accès"
    },
    {
      id: 'devices',
      title: 'Gérer les appareils',
      description: '3 appareils connectés'
    }
  ]
};
