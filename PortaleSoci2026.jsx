import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  UserPlus,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Search,
  Download,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Clock,
  Phone,
  Mail,
  Plus,
  Trash2,
  Link as LinkIcon,
  Info,
  FileText,
  Coins,
  QrCode,
  Lock,
  CreditCard,
  Printer
} from 'lucide-react';

// --- LOGO SVG PERSONALIZZATO "IL DIALOGO BOLZANO" ---
// Cupola dorata (#F5B82E) con mezzaluna crescente sopra un libro aperto azzurro/ciano (#29ABE2 / #0095D9)
function IlDialogoLogo({ compact = false }) {
  return (
    <div className={`inline-flex items-center ${compact ? 'gap-2.5' : 'gap-3.5 sm:gap-4'}`}>
      <svg
        viewBox="0 0 110 100"
        className={compact ? 'w-10 h-10 shrink-0' : 'w-14 h-14 sm:w-16 sm:h-16 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo Il Dialogo Bolzano"
      >
        {/* Mezzaluna crescente dorata */}
        <path
          d="M55 6C49.5 6 45 10.5 45 16C45 21.5 49.5 26 55 26C52.5 24 51 20.3 51 16C51 11.7 52.5 8 55 6Z"
          fill="#F5B82E"
        />
        {/* Pinnacolo */}
        <rect x="53.6" y="24" width="2.8" height="8" rx="1.4" fill="#F5B82E" />
        {/* Cupola dorata */}
        <path
          d="M55 29C42 36 33 47 33 60C33 63.5 34 66.5 35.5 69L55 62L74.5 69C76 66.5 77 63.5 77 60C77 47 68 36 55 29Z"
          fill="url(#domeGold)"
        />
        {/* Libro aperto - pagine esterne azzurro brillante */}
        <path
          d="M12 52C26 52 43 58 55 71C67 58 84 52 98 52V78C83 78 66 84 55 95C44 84 27 78 12 78V52Z"
          fill="#29ABE2"
        />
        {/* Libro aperto - pagine interne ciano intenso */}
        <path
          d="M20 46C32 48 45 55 55 68C65 55 78 48 90 46V67C79 68 65 75 55 88C45 75 31 68 20 67V46Z"
          fill="#0095D9"
          opacity="0.92"
        />
        {/* Piega centrale luminosa */}
        <path
          d="M55 68V95"
          stroke="#7AD7F7"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="domeGold" x1="33" y1="29" x2="77" y2="69" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFD25A" />
            <stop offset="0.55" stopColor="#F5B82E" />
            <stop offset="1" stopColor="#D4A237" />
          </linearGradient>
        </defs>
      </svg>

      <div className="text-left leading-none">
        <div
          className={`font-bold tracking-wide text-[#F5B82E] ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl'
          }`}
          style={{ fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif" }}
        >
          Il Dialogo
        </div>
        <div
          className={`font-extrabold tracking-[0.06em] text-[#29ABE2] mt-0.5 ${
            compact ? 'text-sm sm:text-base' : 'text-lg sm:text-2xl'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
        >
          Bolzano
        </div>
      </div>
    </div>
  );
}

// --- DIVISORE ORNAMENTALE DORATO CON ROSETTA A 8 PUNTE ---
function GoldRosetteDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}>
      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D4A237] to-[#F5B82E]" />
      <svg
        viewBox="0 0 36 36"
        className="w-6 h-6 text-[#F5B82E] shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Stella geometrica a 8 punte (due quadrati sovrapposti) */}
        <rect
          x="10"
          y="10"
          width="16"
          height="16"
          stroke="#F5B82E"
          strokeWidth="1.6"
        />
        <rect
          x="10"
          y="10"
          width="16"
          height="16"
          transform="rotate(45 18 18)"
          stroke="#F5B82E"
          strokeWidth="1.6"
        />
        <circle cx="18" cy="18" r="2.2" fill="#F5B82E" />
      </svg>
      <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D4A237] to-[#F5B82E]" />
    </div>
  );
}

// --- PATTERN GEOMETRICO MASHRABIYA COLOR SABBIA (SVG BACKGROUND) ---
const mashrabiyaPatternStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D9C2A3' stroke-width='1.1' stroke-opacity='0.22'%3E%3Cpath d='M32 0L64 32L32 64L0 32Z'/%3E%3Cpath d='M32 10L54 32L32 54L10 32Z'/%3E%3Crect x='18' y='18' width='28' height='28'/%3E%3Crect x='18' y='18' width='28' height='28' transform='rotate(45 32 32)'/%3E%3Ccircle cx='32' cy='32' r='5'/%3E%3C/g%3E%3C/svg%3E")`,
  backgroundSize: '64px 64px'
};

// Dati iniziali dei Soci Attivi (dimostrativi, senza alcun tracciamento pagamenti)
const INITIAL_MEMBERS = [
  { id: 1, numero: 1, nome: 'Mohamed', cognome: 'Yahya', telefono: '+39 347 1122334', email: '', quota: 10, dataIngresso: '2026-01-05' },
  { id: 2, numero: 2, nome: 'Flavio', cognome: 'Keci', telefono: '+39 328 4455667', email: '', quota: 10, dataIngresso: '2026-01-06' },
  { id: 3, numero: 3, nome: 'Ibrahim', cognome: 'Hamam', telefono: '+39 339 7788990', email: '', quota: 10, dataIngresso: '2026-01-08' },
  { id: 4, numero: 4, nome: 'Abdelkhaleq', cognome: 'Benbouazza', telefono: '+39 351 2233445', email: '', quota: 10, dataIngresso: '2026-01-10' },
  { id: 5, numero: 5, nome: 'Fazlul Kabir', cognome: 'Chowdhury', telefono: '+39 389 5566778', email: '', quota: 10, dataIngresso: '2026-01-12' },
  { id: 6, numero: 6, nome: 'Hsan', cognome: 'Akrimi', telefono: '+39 340 9988776', email: '', quota: 10, dataIngresso: '2026-01-14' },
  { id: 7, numero: 7, nome: 'Redoune', cognome: 'Harakat', telefono: '+39 320 1133557', email: '', quota: 10, dataIngresso: '2026-01-18' },
  { id: 8, numero: 8, nome: 'Hafsa', cognome: 'Boujebha', telefono: '+39 392 7799001', email: '', quota: 10, dataIngresso: '2026-01-22' }
];

// 1 richiesta in attesa per testare subito il flusso di approvazione
const INITIAL_PENDING = [
  {
    id: 'req-101',
    nome: 'Youssef',
    cognome: 'El Amrani',
    telefono: '+39 348 2244668',
    email: 'youssef.elamrani@example.com',
    stato: 'PENDING',
    dataRichiesta: '2026-12-30 14:20'
  }
];

// Template rapidi per il gruppo WhatsApp esistente di Il Dialogo Bolzano
const WHATSAPP_TEMPLATES = {
  mensile: {
    label: 'Promemoria Mensile (10 €)',
    text: `Assalamu Alaikum e un caro saluto a tutti! 🌙\n\nCon la presente ricordiamo gentilmente che per l'associazione *Il Dialogo Bolzano* la quota associativa è fissa e uguale per tutti i soci: *10 €*.\n\nGrazie di cuore per il vostro sostegno e la vostra continua partecipazione! 🙏`
  },
  rinnovo: {
    label: 'Rinnovo Annuale 2026',
    text: `Buongiorno a tutti i soci de *Il Dialogo Bolzano*! 🌟\n\nSiamo lieti di ricordare l'inizio del nuovo periodo associativo 2026. La quota unica per tutti i soci è confermata a *10 €*.\n\nPer qualsiasi informazione o per nuove iscrizioni, scrivetemi pure in privato. Grazie a tutti! 🤝`
  },
  accoglienza: {
    label: 'Benvenuto Nuovi Soci',
    text: `Un caloroso benvenuto a tutti i nuovi iscritti de *Il Dialogo Bolzano*! ✨\n\nVi ricordiamo che la quota associativa unica è di *10 €* per tutti i soci. Grazie per far parte della nostra comunità!`
  }
};

const getFormattedDateTime = () => {
  const now = new Date();
  const date = now.toISOString().split('T')[0];
  const time = now.toTimeString().slice(0, 5);
  return `${date} ${time}`;
};

const getTodayDate = () => new Date().toISOString().split('T')[0];

// Calcola se sono passati almeno 2 mesi (60 giorni) dalla data di ingresso
const getCardAvailability = (dataIngresso) => {
  if (!dataIngresso) return { unlocked: false, daysLeft: 60, unlockDate: '-' };
  const start = new Date(`${dataIngresso}T00:00:00`);
  const unlock = new Date(start);
  unlock.setMonth(unlock.getMonth() + 2);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffMs = unlock.getTime() - today.getTime();
  const daysLeft = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  const unlockDate = unlock.toISOString().split('T')[0];
  return { unlocked: daysLeft === 0, daysLeft, unlockDate };
};

export default function App() {
  // Navigazione tra le 4 viste principali
  const [activeTab, setActiveTab] = useState('iscrizione'); // 'iscrizione' | 'tessera' | 'admin' | 'whatsapp'

  // Stato persistito in localStorage: Elenco soci attivi
  const [members, setMembers] = useState(() => {
    try {
      const saved = localStorage.getItem('ildialogo_soci_2026_members');
      return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
    } catch {
      return INITIAL_MEMBERS;
    }
  });

  // Stato persistito in localStorage: Richieste in attesa di approvazione
  const [pendingRequests, setPendingRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('ildialogo_soci_2026_pending');
      return saved ? JSON.parse(saved) : INITIAL_PENDING;
    } catch {
      return INITIAL_PENDING;
    }
  });

  // Stato persistito in localStorage: Link gruppo WhatsApp
  const [groupLink, setGroupLink] = useState(() => {
    try {
      return localStorage.getItem('ildialogo_soci_2026_wa_link') || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ildialogo_soci_2026_members', JSON.stringify(members));
    } catch (e) {
      console.error('Errore salvataggio soci:', e);
    }
  }, [members]);

  useEffect(() => {
    try {
      localStorage.setItem('ildialogo_soci_2026_pending', JSON.stringify(pendingRequests));
    } catch (e) {
      console.error('Errore salvataggio richieste:', e);
    }
  }, [pendingRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('ildialogo_soci_2026_wa_link', groupLink);
    } catch (e) {
      console.error('Errore salvataggio link WhatsApp:', e);
    }
  }, [groupLink]);

  // --- STATO MODULO ISCRIZIONE ---
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    telefono: '+39 ',
    email: '',
    consenso: false
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // --- STATO PANNELLO ADMIN ---
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCardMember, setSelectedCardMember] = useState(null);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [portalUrl, setPortalUrl] = useState(() => {
    if (typeof window !== 'undefined') return window.location.href;
    return 'https://ildialogobolzano.it/iscrizione';
  });
  const [manualMember, setManualMember] = useState({
    nome: '',
    cognome: '',
    telefono: '+39 ',
    email: ''
  });
  const [toastMessage, setToastMessage] = useState('');

  // --- STATO PROMEMORIA WHATSAPP ---
  const [selectedTemplate, setSelectedTemplate] = useState('mensile');
  const [waMessage, setWaMessage] = useState(WHATSAPP_TEMPLATES.mensile.text);
  const [copied, setCopied] = useState(false);
  const [linkSavedToast, setLinkSavedToast] = useState(false);

  // --- STATO AREA SOCIO: "LA MIA TESSERA" ---
  const [memberLookup, setMemberLookup] = useState('');
  const [lookupResult, setLookupResult] = useState(null); // null | { status: 'unlocked'|'waiting'|'pending'|'not_found', member?, daysLeft?, unlockDate? }

  const handleMemberCardLookup = (e) => {
    e.preventDefault();
    const q = memberLookup.trim().toLowerCase();
    if (!q) return;

    const cleanPhone = (val) => (val || '').replace(/\s+/g, '').toLowerCase();
    const qPhone = cleanPhone(q);

    // 1. Cerca tra i soci attivi approvati
    const foundMember = members.find(
      (m) =>
        (m.email && m.email.toLowerCase() === q) ||
        (cleanPhone(m.telefono) && cleanPhone(m.telefono) === qPhone)
    );

    if (foundMember) {
      const { unlocked, daysLeft, unlockDate } = getCardAvailability(foundMember.dataIngresso);
      setLookupResult({
        status: unlocked ? 'unlocked' : 'waiting',
        member: foundMember,
        daysLeft,
        unlockDate
      });
      return;
    }

    // 2. Cerca tra le richieste ancora in attesa
    const foundPending = pendingRequests.find(
      (r) =>
        (r.email && r.email.toLowerCase() === q) ||
        (cleanPhone(r.telefono) && cleanPhone(r.telefono) === qPhone)
    );

    if (foundPending) {
      setLookupResult({ status: 'pending', member: foundPending });
      return;
    }

    setLookupResult({ status: 'not_found' });
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  // Previsione totale (Soci Attivi × 10 €)
  const totalForecast = members.length * 10;

  // Invio Modulo Iscrizione
  const handleRegistrationSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const nomeClean = formData.nome.trim();
    const cognomeClean = formData.cognome.trim();
    const telClean = formData.telefono.trim();
    const emailClean = formData.email.trim();

    if (!nomeClean || !cognomeClean) {
      setFormError('Inserisci sia il nome che il cognome.');
      return;
    }
    if (telClean.length < 7) {
      setFormError('Inserisci un numero di telefono valido.');
      return;
    }
    if (!emailClean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
      setFormError('Inserisci un indirizzo email valido (campo obbligatorio).');
      return;
    }
    if (!formData.consenso) {
      setFormError('Devi accettare la nota sul consenso privacy per inviare la richiesta.');
      return;
    }

    const newRequest = {
      id: `req-${Date.now()}`,
      nome: nomeClean,
      cognome: cognomeClean,
      telefono: telClean,
      email: emailClean,
      stato: 'PENDING',
      dataRichiesta: getFormattedDateTime()
    };

    setPendingRequests((prev) => [newRequest, ...prev]);
    setFormSuccess(true);
    setFormData({
      nome: '',
      cognome: '',
      telefono: '+39 ',
      email: '',
      consenso: false
    });
  };

  // Approvazione richiesta in attesa
  const handleApproveRequest = (req) => {
    const nextNumber = members.reduce((max, m) => (m.numero > max ? m.numero : max), 0) + 1;
    const newMember = {
      id: Date.now(),
      numero: nextNumber,
      nome: req.nome,
      cognome: req.cognome,
      telefono: req.telefono,
      email: req.email || '',
      quota: 10,
      dataIngresso: getTodayDate()
    };

    setMembers((prev) => [...prev, newMember]);
    setPendingRequests((prev) => prev.filter((item) => item.id !== req.id));
    triggerToast(`${req.nome} ${req.cognome} approvato come socio n° ${nextNumber}!`);
  };

  // Rifiuto richiesta in attesa
  const handleRejectRequest = (req) => {
    setPendingRequests((prev) => prev.filter((item) => item.id !== req.id));
    triggerToast(`Richiesta di ${req.nome} ${req.cognome} rimossa.`);
  };

  // Aggiunta manuale socio
  const handleAddManualMember = (e) => {
    e.preventDefault();
    if (!manualMember.nome.trim() || !manualMember.cognome.trim()) return;

    const nextNumber = members.reduce((max, m) => (m.numero > max ? m.numero : max), 0) + 1;
    const newMember = {
      id: Date.now(),
      numero: nextNumber,
      nome: manualMember.nome.trim(),
      cognome: manualMember.cognome.trim(),
      telefono: manualMember.telefono.trim() || '+39',
      email: manualMember.email.trim(),
      quota: 10,
      dataIngresso: getTodayDate()
    };

    setMembers((prev) => [...prev, newMember]);
    setManualMember({ nome: '', cognome: '', telefono: '+39 ', email: '' });
    setShowAddModal(false);
    triggerToast(`Socio ${newMember.nome} ${newMember.cognome} aggiunto (n° ${nextNumber}).`);
  };

  // Rimozione socio attivo
  const handleDeleteMember = (member) => {
    setMembers((prev) => prev.filter((m) => m.id !== member.id));
    triggerToast(`${member.nome} ${member.cognome} rimosso dall'elenco.`);
  };

  // Filtraggio ricerca soci
  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.nome.toLowerCase().includes(q) ||
        m.cognome.toLowerCase().includes(q) ||
        m.telefono.toLowerCase().includes(q) ||
        String(m.numero).includes(q)
    );
  }, [members, searchQuery]);

  // Esportazione CSV
  const handleExportCSV = () => {
    const headers = ['N°', 'Nome', 'Cognome', 'Telefono', 'Email', 'Quota (€)', 'Data Ingresso'];
    const rows = members.map((m) => [
      m.numero,
      `"${m.nome.replace(/"/g, '""')}"`,
      `"${m.cognome.replace(/"/g, '""')}"`,
      `"${m.telefono}"`,
      `"${m.email || ''}"`,
      10,
      m.dataIngresso
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `IL_DIALOGO_BOLZANO_SOCI_2026_${getTodayDate()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerToast('Elenco soci esportato in CSV!');
  };

  // Cambio template WhatsApp
  const handleTemplateSelect = (key) => {
    setSelectedTemplate(key);
    setWaMessage(WHATSAPP_TEMPLATES[key].text);
    setCopied(false);
  };

  // Copia negli appunti
  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = waMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Apri WhatsApp
  const handleOpenWhatsApp = () => {
    const encoded = encodeURIComponent(waMessage);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-screen flex flex-col relative text-[#FAF7F2]"
      style={{
        background: 'linear-gradient(160deg, #081E2B 0%, #0E2F44 50%, #081E2B 100%)',
        fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif"
      }}
    >
      {/* Font Google eleganti (Playfair Display + Plus Jakarta Sans) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* Sottile texture geometrica arabesco ai lati dello sfondo */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={mashrabiyaPatternStyle}
      />
      {/* Vignettatura scura centrale per dare profondità e contrasto */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(8, 30, 43, 0.2) 0%, rgba(8, 30, 43, 0.85) 75%, rgba(5, 19, 28, 0.96) 100%)'
        }}
      />

      {/* HEADER ISTITUZIONALE CON ARCO DORATO */}
      <header className="relative z-20 border-b border-[#C89D3C]/35 bg-[#081E2B]/85 backdrop-blur-md shadow-xl">
        {/* Fascia superiore sottile dorata */}
        <div className="h-1 w-full bg-gradient-to-r from-[#8E6520] via-[#F5B82E] to-[#8E6520]" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-4">
          {/* Blocco Logo ad Arco */}
          <div className="relative flex flex-col items-center text-center mb-4">
            <div className="relative px-8 sm:px-14 pt-3 pb-2 rounded-t-[999px] border-t-2 border-x-2 border-[#D4A237]/70 bg-gradient-to-b from-[#0E2F44]/95 to-[#081E2B]/80 shadow-[0_0_30px_rgba(212,162,55,0.12)]">
              <IlDialogoLogo />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D9C2A3] mt-2 font-medium">
                Portale Soci 2026
              </p>
            </div>
            <GoldRosetteDivider className="mt-3" />
          </div>

          {/* Barra di navigazione tra le 3 sezioni */}
          <nav className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                setActiveTab('iscrizione');
                setFormSuccess(false);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeTab === 'iscrizione'
                  ? 'bg-gradient-to-r from-[#D4A237] to-[#F5B82E] text-[#081E2B] border-[#F5B82E] shadow-lg shadow-[#F5B82E]/20'
                  : 'bg-[#0D2B3E]/90 text-[#FAF7F2]/90 border-[#C89D3C]/35 hover:border-[#F5B82E]/70 hover:text-[#F5B82E]'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Modulo Iscrizione
            </button>

            <button
              onClick={() => {
                setActiveTab('tessera');
                setLookupResult(null);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeTab === 'tessera'
                  ? 'bg-gradient-to-r from-[#D4A237] to-[#F5B82E] text-[#081E2B] border-[#F5B82E] shadow-lg shadow-[#F5B82E]/20'
                  : 'bg-[#0D2B3E]/90 text-[#FAF7F2]/90 border-[#C89D3C]/35 hover:border-[#F5B82E]/70 hover:text-[#F5B82E]'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              La Mia Tessera
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeTab === 'admin'
                  ? 'bg-gradient-to-r from-[#D4A237] to-[#F5B82E] text-[#081E2B] border-[#F5B82E] shadow-lg shadow-[#F5B82E]/20'
                  : 'bg-[#0D2B3E]/90 text-[#FAF7F2]/90 border-[#C89D3C]/35 hover:border-[#F5B82E]/70 hover:text-[#F5B82E]'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Pannello Admin
              {pendingRequests.length > 0 && (
                <span
                  className={`ml-0.5 px-2 py-0.5 text-[11px] font-bold rounded-full ${
                    activeTab === 'admin'
                      ? 'bg-[#081E2B] text-[#F5B82E]'
                      : 'bg-[#29ABE2] text-[#081E2B]'
                  }`}
                >
                  {pendingRequests.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeTab === 'whatsapp'
                  ? 'bg-gradient-to-r from-[#D4A237] to-[#F5B82E] text-[#081E2B] border-[#F5B82E] shadow-lg shadow-[#F5B82E]/20'
                  : 'bg-[#0D2B3E]/90 text-[#FAF7F2]/90 border-[#C89D3C]/35 hover:border-[#F5B82E]/70 hover:text-[#F5B82E]'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Promemoria WhatsApp
            </button>
          </nav>
        </div>
      </header>

      {/* TOAST DI NOTIFICA */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#0D2B3E] text-[#FAF7F2] px-4 py-3 rounded-xl shadow-2xl border border-[#F5B82E]/70">
          <CheckCircle2 className="w-4 h-4 text-[#F5B82E] shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* CONTENUTO PRINCIPALE */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-9">
        {/* ============================================================
            VISTA 1: MODULO DI ISCRIZIONE SOCIO (PUBBLICO)
        ============================================================ */}
        {activeTab === 'iscrizione' && (
          <div className="max-w-xl mx-auto">
            <div className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl shadow-2xl border-2 border-[#C89D3C]/50 overflow-hidden">
              <div className="bg-gradient-to-r from-[#081E2B] via-[#0E2F44] to-[#081E2B] px-6 py-5 border-b-2 border-[#D4A237]/60 flex items-center gap-3">
                <UserPlus className="w-6 h-6 text-[#F5B82E]" />
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#F5B82E]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Modulo Iscrizione Socio 2026
                  </h2>
                  <p className="text-xs text-[#D9C2A3]">
                    Quota associativa fissa e uguale per tutti: 10 €
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                {formSuccess ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3
                      className="text-2xl font-bold text-[#081E2B]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Richiesta Inviata!
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                      Grazie per aver richiesto l&apos;iscrizione a <strong>Il Dialogo Bolzano</strong>. La tua richiesta è ora in attesa di approvazione da parte dell&apos;amministrazione.
                    </p>
                    <button
                      onClick={() => setFormSuccess(false)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold shadow-sm transition-all"
                    >
                      Invia un&apos;altra richiesta
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                    {formError && (
                      <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2">
                        <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#081E2B] mb-1.5">
                          Nome *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.nome}
                          onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                          placeholder="Es. Ibrahim"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#081E2B] mb-1.5">
                          Cognome *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.cognome}
                          onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                          placeholder="Es. Hamam"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#081E2B] mb-1.5">
                        Telefono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        placeholder="+39 333 1234567"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#081E2B] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nome@esempio.it"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
                      />
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-[#C89D3C]/35 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        Quota Associativa 2026
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-extrabold bg-[#081E2B] text-[#F5B82E]">
                        10 €
                      </span>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={formData.consenso}
                        onChange={(e) => setFormData({ ...formData, consenso: e.target.checked })}
                        className="mt-0.5 w-4 h-4 accent-[#D4A237] rounded"
                      />
                      <span>
                        Acconsento al trattamento dei dati personali forniti per la gestione della richiesta di iscrizione all&apos;associazione <strong>Il Dialogo Bolzano</strong>.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] font-extrabold text-sm shadow-md transition-all"
                    >
                      Invia Richiesta di Iscrizione
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            VISTA 1B: AREA SOCIO - "LA MIA TESSERA" (DOPO 2 MESI)
        ============================================================ */}
        {activeTab === 'tessera' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl shadow-2xl border-2 border-[#C89D3C]/50 overflow-hidden">
              <div className="bg-gradient-to-r from-[#081E2B] via-[#0E2F44] to-[#081E2B] px-6 py-5 border-b-2 border-[#D4A237]/60 flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-[#F5B82E]" />
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-bold text-[#F5B82E]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    La Mia Tessera Socio
                  </h2>
                  <p className="text-xs text-[#D9C2A3]">
                    Disponibile 2 mesi dopo l&apos;approvazione dell&apos;iscrizione
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                <form onSubmit={handleMemberCardLookup} className="space-y-3">
                  <label className="block text-sm font-semibold text-[#081E2B]">
                    Inserisci la tua Email o il tuo Numero di Telefono
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#0E2F44]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Es. nome@esempio.it oppure +39 347 1122334"
                        value={memberLookup}
                        onChange={(e) => setMemberLookup(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-[#081E2B] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold shadow-sm transition-all whitespace-nowrap"
                    >
                      Cerca Tessera
                    </button>
                  </div>
                </form>

                {lookupResult && lookupResult.status === 'not_found' && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Nessun socio trovato</p>
                      <p className="text-xs mt-0.5">
                        Controlla di aver inserito correttamente l&apos;email o il telefono usati al momento dell&apos;iscrizione.
                      </p>
                    </div>
                  </div>
                )}

                {lookupResult && lookupResult.status === 'pending' && (
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-sm flex items-start gap-2.5">
                    <Clock className="w-5 h-5 shrink-0 mt-0.5 text-[#0077B6]" />
                    <div>
                      <p className="font-bold">Richiesta in attesa di approvazione</p>
                      <p className="text-xs mt-0.5">
                        Ciao <strong>{lookupResult.member.nome}</strong>, la tua iscrizione è stata ricevuta ed è in attesa di approvazione da parte dell&apos;amministratore.
                      </p>
                    </div>
                  </div>
                )}

                {lookupResult && lookupResult.status === 'waiting' && (
                  <div className="p-5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-sm flex items-start gap-3">
                    <Clock className="w-6 h-6 shrink-0 mt-0.5 text-[#D4A237]" />
                    <div className="space-y-1">
                      <p className="font-bold text-base">
                        La tua tessera è quasi pronta!
                      </p>
                      <p className="text-sm text-amber-900">
                        Ciao <strong>{lookupResult.member.nome} {lookupResult.member.cognome}</strong> (socio n° <strong>{String(lookupResult.member.numero).padStart(3, '0')}</strong>), come da regolamento la tessera virtuale sarà disponibile <strong>2 mesi dopo la data di iscrizione</strong> ({lookupResult.member.dataIngresso}).
                      </p>
                      <p className="text-xs font-bold pt-1 text-[#081E2B]">
                        Data di sblocco prevista: {lookupResult.unlockDate} (mancano {lookupResult.daysLeft} giorni).
                      </p>
                    </div>
                  </div>
                )}

                {lookupResult && lookupResult.status === 'unlocked' && (
                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                        <CheckCircle2 className="w-5 h-5" />
                        Tessera attiva e disponibile!
                      </div>
                      <button
                        onClick={() => setSelectedCardMember(lookupResult.member)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#081E2B] hover:bg-[#0E2F44] text-[#F5B82E] text-sm font-semibold transition-colors"
                      >
                        <Printer className="w-4 h-4" />
                        Apri / Stampa Tessera Completa
                      </button>
                    </div>

                    {/* Anteprima Fronte rapida */}
                    <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl bg-[#EEF2F5] shadow-lg border border-slate-300 overflow-hidden flex flex-col justify-between">
                      <div className="p-5 sm:p-6 space-y-3 z-10">
                        <div className="flex items-baseline gap-2">
                          <span className="font-black text-[#081E2B] text-base sm:text-lg tracking-wide">
                            ID.
                          </span>
                          <span className="border-b-2 border-[#081E2B] px-2 font-bold text-[#081E2B] text-base sm:text-lg min-w-[110px]">
                            {String(lookupResult.member.numero).padStart(3, '0')}
                          </span>
                        </div>
                        <div className="space-y-1.5 text-[#081E2B]">
                          <div className="text-sm sm:text-base">
                            <span className="text-slate-600 font-medium mr-2">Nome</span>
                            <span className="font-bold">{lookupResult.member.nome}</span>
                          </div>
                          <div className="text-sm sm:text-base">
                            <span className="text-slate-600 font-medium mr-2">Cognome</span>
                            <span className="font-bold">{lookupResult.member.cognome}</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className="relative h-[38%] w-full bg-gradient-to-r from-[#0E3A54] via-[#175173] to-[#21648A] flex items-center justify-center px-6 rounded-tl-[80px] rounded-tr-[24px] overflow-hidden"
                        style={mashrabiyaPatternStyle}
                      >
                        <div className="relative z-10 flex items-center gap-3">
                          <svg
                            viewBox="0 0 110 100"
                            className="w-11 h-11 sm:w-12 sm:h-12 shrink-0"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M55 6C49.5 6 45 10.5 45 16C45 21.5 49.5 26 55 26C52.5 24 51 20.3 51 16C51 11.7 52.5 8 55 6Z"
                              fill="#F5B82E"
                            />
                            <rect x="53.6" y="24" width="2.8" height="8" rx="1.4" fill="#F5B82E" />
                            <path
                              d="M55 29C42 36 33 47 33 60C33 63.5 34 66.5 35.5 69L55 62L74.5 69C76 66.5 77 63.5 77 60C77 47 68 36 55 29Z"
                              fill="#F5B82E"
                            />
                            <path
                              d="M12 52C26 52 43 58 55 71C67 58 84 52 98 52V78C83 78 66 84 55 95C44 84 27 78 12 78V52Z"
                              fill="#29ABE2"
                            />
                            <path
                              d="M20 46C32 48 45 55 55 68C65 55 78 48 90 46V67C79 68 65 75 55 88C45 75 31 68 20 67V46Z"
                              fill="#0095D9"
                            />
                          </svg>
                          <div className="leading-tight">
                            <div
                              className="text-xl sm:text-2xl font-bold text-[#F5B82E] tracking-wide"
                              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            >
                              Il Dialogo
                            </div>
                            <div className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-slate-200 uppercase">
                              Tessera Socio
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            VISTA 2: PANNELLO ADMIN
        ============================================================ */}
        {activeTab === 'admin' && !isAdminUnlocked && (
          <div className="max-w-md mx-auto bg-[#FAF7F2] text-[#081E2B] rounded-2xl border-2 border-[#C89D3C]/50 shadow-2xl p-7 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#081E2B] border-2 border-[#F5B82E] flex items-center justify-center text-[#F5B82E] mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h2
              className="text-2xl font-bold text-[#081E2B]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Area Riservata Admin
            </h2>
            <p className="text-slate-600 text-sm mt-1.5 mb-5">
              I soci vedranno solo il Modulo Iscrizione. Inserisci il PIN dimostrativo (<strong>2026</strong>) per accedere all&apos;elenco soci e approvare le richieste.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (adminPin.trim() === '2026') {
                  setIsAdminUnlocked(true);
                  setPinError('');
                  setAdminPin('');
                } else {
                  setPinError('PIN non corretto. Per questa demo usa: 2026');
                }
              }}
              className="space-y-3"
            >
              <input
                type="password"
                inputMode="numeric"
                placeholder="Inserisci PIN (demo: 2026)"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-center tracking-widest font-bold text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50 focus:border-[#D4A237]"
              />
              {pinError && <p className="text-xs text-rose-700 font-medium">{pinError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] font-bold text-sm shadow-sm transition-all"
              >
                Accedi al Pannello Admin
              </button>
            </form>
          </div>
        )}

        {activeTab === 'admin' && isAdminUnlocked && (
          <div className="space-y-6">
            {/* Contatori rapidi superiori */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#0D2B3E]/90 backdrop-blur-sm rounded-2xl p-5 border border-[#C89D3C]/40 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9C2A3]">
                    Soci Attivi
                  </p>
                  <p
                    className="text-3xl font-bold text-[#FAF7F2] mt-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {members.length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#29ABE2]/15 border border-[#29ABE2]/40 flex items-center justify-center text-[#29ABE2]">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-[#0D2B3E]/90 backdrop-blur-sm rounded-2xl p-5 border border-[#C89D3C]/40 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9C2A3]">
                    Richieste in Attesa
                  </p>
                  <p
                    className="text-3xl font-bold text-[#F5B82E] mt-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {pendingRequests.length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#F5B82E]/15 border border-[#F5B82E]/40 flex items-center justify-center text-[#F5B82E]">
                  <Clock className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0E2F44] to-[#081E2B] rounded-2xl p-5 border border-[#F5B82E]/60 shadow-lg flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9C2A3]">
                    Previsione Totale
                  </p>
                  <p
                    className="text-3xl font-bold text-[#F5B82E] mt-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {totalForecast} €
                  </p>
                  <p className="text-[11px] text-[#29ABE2] mt-0.5 font-medium">
                    {members.length} soci × 10 €
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#F5B82E]/15 border border-[#F5B82E]/40 flex items-center justify-center text-[#F5B82E]">
                  <Coins className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Sezione Richieste in Attesa */}
            <section className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl border-2 border-[#C89D3C]/45 shadow-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#C89D3C]/30 bg-[#081E2B] text-[#FAF7F2] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-[#F5B82E]" />
                  <h3
                    className="font-bold text-lg tracking-wide"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Richieste in Attesa
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#F5B82E] text-[#081E2B]">
                    {pendingRequests.length}
                  </span>
                </div>
              </div>

              {pendingRequests.length === 0 ? (
                <div className="p-8 text-center text-slate-600 text-sm">
                  <CheckCircle2 className="w-8 h-8 text-[#29ABE2] mx-auto mb-2" />
                  Nessuna nuova richiesta in attesa di approvazione.
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {pendingRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[#081E2B] text-base">
                            {req.nome} {req.cognome}
                          </span>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#29ABE2]/15 text-[#0077B6] border border-[#29ABE2]/40">
                            IN ATTESA
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-[#C89D3C]" />
                            {req.telefono}
                          </span>
                          {req.email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="w-3.5 h-3.5 text-[#C89D3C]" />
                              {req.email}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            {req.dataRichiesta}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleApproveRequest(req)}
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold shadow-sm transition-all"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Approva
                        </button>
                        <button
                          onClick={() => handleRejectRequest(req)}
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-semibold transition-colors"
                        >
                          <XCircle className="w-4 h-4" />
                          Rifiuta
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Sezione Elenco Soci Attivi */}
            <section className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl border-2 border-[#C89D3C]/45 shadow-xl overflow-hidden">
              <div className="p-4 sm:px-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-[#D4A237]" />
                  <h3
                    className="font-bold text-lg text-[#081E2B]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Elenco Soci Attivi
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    ({filteredMembers.length} visualizzati)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Cerca nome, cognome o telefono..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-[#FAF7F2] text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/40 focus:border-[#D4A237]"
                    />
                  </div>

                  <button
                    onClick={() => setShowAddModal(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#081E2B] hover:bg-[#0E2F44] text-[#F5B82E] border border-[#C89D3C]/40 text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    Aggiungi Socio
                  </button>

                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold transition-all whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    Esporta CSV
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#081E2B]/[0.05] text-[#081E2B] text-xs uppercase tracking-wider border-b border-slate-200">
                      <th className="py-3 px-4 font-bold w-16">N°</th>
                      <th className="py-3 px-4 font-bold">Nome</th>
                      <th className="py-3 px-4 font-bold">Cognome</th>
                      <th className="py-3 px-4 font-bold">Telefono</th>
                      <th className="py-3 px-4 font-bold">Quota</th>
                      <th className="py-3 px-4 font-bold">Data ingresso</th>
                      <th className="py-3 px-4 font-bold text-right w-28">Azioni</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredMembers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-500">
                          Nessun socio trovato per &quot;{searchQuery}&quot;.
                        </td>
                      </tr>
                    ) : (
                      filteredMembers.map((m) => (
                        <tr key={m.id} className="hover:bg-white transition-colors">
                          <td className="py-3 px-4 font-bold text-[#0E2F44]">
                            {m.numero}
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#081E2B]">
                            {m.nome}
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#081E2B]">
                            {m.cognome}
                          </td>
                          <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                            {m.telefono}
                          </td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#081E2B] text-[#F5B82E] border border-[#D4A237]/50">
                              10 €
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                            {m.dataIngresso}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                onClick={() => setSelectedCardMember(m)}
                                title="Apri Tessera Socio Virtuale"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#081E2B] hover:bg-[#0E2F44] text-[#F5B82E] text-xs font-semibold transition-colors"
                              >
                                <CreditCard className="w-3.5 h-3.5" />
                                Tessera
                              </button>
                              <button
                                onClick={() => handleDeleteMember(m)}
                                title="Rimuovi socio"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Sezione QR Code per il Modulo di Iscrizione */}
            <section className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl border-2 border-[#C89D3C]/45 shadow-xl p-5 sm:p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="bg-white p-3 rounded-2xl border-2 border-[#D4A237]/50 shadow-sm shrink-0">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
                      portalUrl || 'https://moscheaildialogo.it/iscrizione'
                    )}`}
                    alt="QR Code Modulo Iscrizione"
                    className="w-40 h-40 sm:w-44 sm:h-44 rounded-lg"
                  />
                </div>
                <div className="flex-1 text-center md:text-left space-y-3">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <QrCode className="w-5 h-5 text-[#D4A237]" />
                    <h3
                      className="font-bold text-lg text-[#081E2B]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      QR Code Modulo Iscrizione
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Incolla qui il link pubblico del portale quando sarà online su <strong>moscheaildialogo.it</strong>. Il QR Code si aggiornerà automaticamente e potrai stamparlo o condividerlo.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        value={portalUrl}
                        onChange={(e) => setPortalUrl(e.target.value)}
                        placeholder="https://moscheaildialogo.it/iscrizione"
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/40 focus:border-[#D4A237]"
                      />
                    </div>
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#081E2B] hover:bg-[#0E2F44] text-[#F5B82E] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <Printer className="w-4 h-4" />
                      Stampa QR
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================
            VISTA 3: PROMEMORIA WHATSAPP
        ============================================================ */}
        {activeTab === 'whatsapp' && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl border-2 border-[#C89D3C]/45 shadow-xl overflow-hidden">
              <div className="px-6 py-4 bg-[#081E2B] text-[#FAF7F2] border-b border-[#C89D3C]/40 flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5 text-[#F5B82E]" />
                <h2
                  className="font-bold text-lg sm:text-xl text-[#F5B82E]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Generatore Promemoria WhatsApp
                </h2>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <p className="text-sm font-semibold text-[#081E2B] mb-2.5">
                    Scegli un modello rapido:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(WHATSAPP_TEMPLATES).map(([key, tpl]) => (
                      <button
                        key={key}
                        onClick={() => handleTemplateSelect(key)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                          selectedTemplate === key
                            ? 'bg-[#081E2B] text-[#F5B82E] border-[#081E2B]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-[#D4A237]'
                        }`}
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#081E2B] mb-1.5">
                    Testo del messaggio (modificabile)
                  </label>
                  <textarea
                    rows={6}
                    value={waMessage}
                    onChange={(e) => {
                      setWaMessage(e.target.value);
                      setCopied(false);
                    }}
                    className="w-full p-3.5 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/40 focus:border-[#D4A237] leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#081E2B] hover:bg-[#0E2F44] text-[#F5B82E] text-sm font-semibold transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copiato!' : 'Copia Messaggio'}
                  </button>
                  <button
                    onClick={handleOpenWhatsApp}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold shadow-sm transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Apri in WhatsApp
                  </button>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Link Gruppo WhatsApp Esistente (opzionale)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        placeholder="https://chat.whatsapp.com/..."
                        value={groupLink}
                        onChange={(e) => setGroupLink(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-300 text-sm text-[#081E2B] focus:outline-none focus:ring-2 focus:ring-[#D4A237]/40 focus:border-[#D4A237]"
                      />
                    </div>
                    <button
                      onClick={() => {
                        setLinkSavedToast(true);
                        setTimeout(() => setLinkSavedToast(false), 2000);
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold transition-colors"
                    >
                      {linkSavedToast ? 'Salvato!' : 'Salva Link'}
                    </button>
                    {groupLink && (
                      <a
                        href={groupLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Apri Gruppo
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 flex items-start gap-1.5 pt-1">
                    <Info className="w-4 h-4 text-[#D4A237] shrink-0 mt-0.5" />
                    <span>
                      Copia il messaggio e incollalo nel tuo gruppo WhatsApp esistente per ricordare la quota associativa di 10 €.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODALE: TESSERA SOCIO VIRTUALE (FRONTE + RETRO SENZA QR CODE) */}
      {selectedCardMember && (
        <div className="fixed inset-0 z-50 bg-[#081E2B]/85 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border-2 border-[#D4A237]/60 my-4">
            <div className="px-5 py-4 bg-[#081E2B] text-[#FAF7F2] border-b border-[#C89D3C]/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#F5B82E]" />
                <h3
                  className="font-bold text-lg text-[#F5B82E]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Tessera Socio Virtuale — N° {String(selectedCardMember.numero).padStart(3, '0')}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCardMember(null)}
                className="p-1 rounded-lg text-[#D9C2A3] hover:text-white hover:bg-white/10"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* FRONTE TESSERA */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Fronte
                </p>
                <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl bg-[#EEF2F5] shadow-lg border border-slate-300 overflow-hidden flex flex-col justify-between">
                  {/* Dati Socio */}
                  <div className="p-5 sm:p-6 space-y-3 z-10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-black text-[#081E2B] text-base sm:text-lg tracking-wide">
                        ID.
                      </span>
                      <span className="border-b-2 border-[#081E2B] px-2 font-bold text-[#081E2B] text-base sm:text-lg min-w-[110px]">
                        {String(selectedCardMember.numero).padStart(3, '0')}
                      </span>
                    </div>
                    <div className="space-y-1.5 text-[#081E2B]">
                      <div className="text-sm sm:text-base">
                        <span className="text-slate-600 font-medium mr-2">Nome</span>
                        <span className="font-bold">{selectedCardMember.nome}</span>
                      </div>
                      <div className="text-sm sm:text-base">
                        <span className="text-slate-600 font-medium mr-2">Cognome</span>
                        <span className="font-bold">{selectedCardMember.cognome}</span>
                      </div>
                    </div>
                  </div>

                  {/* Fascia curva inferiore blu con logo "Il Dialogo" */}
                  <div
                    className="relative h-[38%] w-full bg-gradient-to-r from-[#0E3A54] via-[#175173] to-[#21648A] flex items-center justify-center px-6 rounded-tl-[80px] rounded-tr-[24px] overflow-hidden"
                    style={mashrabiyaPatternStyle}
                  >
                    <div className="relative z-10 flex items-center gap-3">
                      <svg
                        viewBox="0 0 110 100"
                        className="w-11 h-11 sm:w-12 sm:h-12 shrink-0"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M55 6C49.5 6 45 10.5 45 16C45 21.5 49.5 26 55 26C52.5 24 51 20.3 51 16C51 11.7 52.5 8 55 6Z"
                          fill="#F5B82E"
                        />
                        <rect x="53.6" y="24" width="2.8" height="8" rx="1.4" fill="#F5B82E" />
                        <path
                          d="M55 29C42 36 33 47 33 60C33 63.5 34 66.5 35.5 69L55 62L74.5 69C76 66.5 77 63.5 77 60C77 47 68 36 55 29Z"
                          fill="#F5B82E"
                        />
                        <path
                          d="M12 52C26 52 43 58 55 71C67 58 84 52 98 52V78C83 78 66 84 55 95C44 84 27 78 12 78V52Z"
                          fill="#29ABE2"
                        />
                        <path
                          d="M20 46C32 48 45 55 55 68C65 55 78 48 90 46V67C79 68 65 75 55 88C45 75 31 68 20 67V46Z"
                          fill="#0095D9"
                        />
                      </svg>
                      <div className="leading-tight">
                        <div
                          className="text-xl sm:text-2xl font-bold text-[#F5B82E] tracking-wide"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Il Dialogo
                        </div>
                        <div className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-slate-200 uppercase">
                          Tessera Socio
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RETRO TESSERA (SENZA QR CODE, SITO CORRETTO) */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Retro
                </p>
                <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl bg-[#EEF2F5] shadow-lg border border-slate-300 overflow-hidden flex flex-col items-center justify-between text-center">
                  {/* Pattern laterale delicato */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={mashrabiyaPatternStyle}
                  />

                  {/* Blocco centrale blu con logo */}
                  <div className="relative z-10 w-[44%] bg-gradient-to-b from-[#175173] to-[#286C91] pt-3 pb-2.5 px-2 text-white shadow-sm">
                    <svg
                      viewBox="0 0 110 100"
                      className="w-12 h-12 sm:w-14 sm:h-14 mx-auto"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M55 6C49.5 6 45 10.5 45 16C45 21.5 49.5 26 55 26C52.5 24 51 20.3 51 16C51 11.7 52.5 8 55 6Z"
                        fill="#F5B82E"
                      />
                      <rect x="53.6" y="24" width="2.8" height="8" rx="1.4" fill="#F5B82E" />
                      <path
                        d="M55 29C42 36 33 47 33 60C33 63.5 34 66.5 35.5 69L55 62L74.5 69C76 66.5 77 63.5 77 60C77 47 68 36 55 29Z"
                        fill="#F5B82E"
                      />
                      <path
                        d="M12 52C26 52 43 58 55 71C67 58 84 52 98 52V78C83 78 66 84 55 95C44 84 27 78 12 78V52Z"
                        fill="#29ABE2"
                      />
                      <path
                        d="M20 46C32 48 45 55 55 68C65 55 78 48 90 46V67C79 68 65 75 55 88C45 75 31 68 20 67V46Z"
                        fill="#0095D9"
                      />
                    </svg>
                    <p className="text-[9px] sm:text-[10px] leading-tight text-white/95 font-medium mt-1">
                      Centro Culturale Islamico
                      <br />
                      &apos;Il Dialogo&apos;
                    </p>
                  </div>

                  {/* Indirizzo */}
                  <div className="relative z-10 text-[#081E2B] py-1">
                    <p className="text-sm sm:text-base font-semibold leading-tight">
                      Via L. Negrelli 5
                    </p>
                    <p className="text-sm sm:text-base font-semibold leading-tight">
                      39100 Bolzano
                    </p>
                  </div>

                  {/* Fascia gialla/oro corretta (senza QR code) */}
                  <div className="relative z-10 w-[56%] bg-gradient-to-b from-[#E5B321] to-[#C89715] rounded-t-[36px] px-4 pt-3 pb-3.5 text-[#081E2B] shadow-inner">
                    <p className="text-xs sm:text-sm font-extrabold tracking-tight">
                      moscheaildialogo.it
                    </p>
                    <p className="text-[9px] sm:text-[10px] italic font-medium leading-snug mt-0.5">
                      «Le Persone migliori sono
                      <br />
                      quelle più utili agli altri»
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-1">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold shadow-sm transition-all"
                >
                  <Printer className="w-4 h-4" />
                  Stampa / Salva PDF
                </button>
                <button
                  onClick={() => setSelectedCardMember(null)}
                  className="px-4 py-2 rounded-xl bg-[#081E2B] hover:bg-[#0E2F44] text-[#FAF7F2] text-sm font-semibold"
                >
                  Chiudi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODALE: AGGIUNGI SOCIO MANUALMENTE */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#081E2B]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] text-[#081E2B] rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border-2 border-[#D4A237]/60">
            <div className="px-5 py-4 bg-[#081E2B] text-[#FAF7F2] border-b border-[#C89D3C]/40 flex items-center justify-between">
              <h3
                className="font-bold text-lg text-[#F5B82E]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Aggiungi Socio Manualmente
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-[#D9C2A3] hover:text-white hover:bg-white/10"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddManualMember} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#081E2B] mb-1">
                    Nome *
                  </label>
                  <input
                    type="text"
                    required
                    value={manualMember.nome}
                    onChange={(e) => setManualMember({ ...manualMember, nome: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#081E2B] mb-1">
                    Cognome *
                  </label>
                  <input
                    type="text"
                    required
                    value={manualMember.cognome}
                    onChange={(e) => setManualMember({ ...manualMember, cognome: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#081E2B] mb-1">
                  Telefono
                </label>
                <input
                  type="tel"
                  value={manualMember.telefono}
                  onChange={(e) => setManualMember({ ...manualMember, telefono: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#081E2B] mb-1">
                  Email (opzionale)
                </label>
                <input
                  type="email"
                  value={manualMember.email}
                  onChange={(e) => setManualMember({ ...manualMember, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A237]/50"
                />
              </div>
              <p className="text-xs text-slate-600 bg-white p-2.5 rounded-lg border border-[#C89D3C]/35">
                Al nuovo socio verrà assegnato automaticamente il numero progressivo successivo e la quota fissa di <strong>10 €</strong>.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4A237] to-[#F5B82E] hover:brightness-105 text-[#081E2B] text-sm font-bold"
                >
                  Salva Socio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="relative z-10 py-5 px-4 text-center border-t border-[#C89D3C]/30 bg-[#081E2B]/80">
        <GoldRosetteDivider className="mb-3 max-w-xs" />
        <p className="text-xs text-[#D9C2A3]">
          <strong className="text-[#F5B82E]">Il Dialogo Bolzano</strong> • Portale Soci 2026 • Quota Unica 10 €
        </p>
      </footer>
    </div>
  );
}
