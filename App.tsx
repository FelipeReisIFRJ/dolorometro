import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { 
  BoardCard, 
  Player, 
  GameState, 
  ViewState, 
  GameHistoryLog,
  GameSettings,
  CharacterType,
  GameCharacter,
  DomainId,
  PlayerHistoryEntry
} from './types';
import { QUESTIONS, DOMAINS, cartasAceitacao, obterCartasDeAceitacao, validarCartasAceitacao, cartasAnsiedade, obterCartasDeAnsiedade, validarCartasAnsiedade, cartasAtitudes, obterCartasDeAtitudes, validarCartasAtitudes, cartasCatastrofismo, obterCartasDeCatastrofismo, validarCartasCatastrofismo, cartasNeurofisiologia, obterCartasDeNeurofisiologia, validarCartasNeurofisiologia } from './constants';
import { 
  Trophy, 
  User, 
  HelpCircle, 
  AlertCircle, 
  Play, 
  RotateCcw, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  Check, 
  X, 
  ArrowLeft,
  Users,
  Layers,
  BookOpen,
  Volume2,
  VolumeX,
  Edit2,
  Save,
  MessageSquare,
  Plus,
  Trash2,
  Smile,
  Meh,
  Frown,
  Heart,
  ChevronLeft,
  Info,
  XCircle,
  Home,
  Printer,
  Eye,
  Zap,
  Type,
  Brain
} from 'lucide-react';

// Cálculo do DolorÔmetro
function calcularNovaIntensidade(
  intensidadeAtual: number,
  valorCarta: number,
  acertou: boolean
): number {
  const variacao = acertou ? -valorCarta : valorCarta;
  const resultado = intensidadeAtual + variacao;

  return Math.max(0, Math.min(10, resultado));
}

// Gentle synthesiser for clinical educational game sound effects
const executeSoundPlayback = (type: 'correct' | 'incorrect' | 'victory' | 'click', enabled: boolean) => {
  if (!enabled) return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (type === 'correct') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'incorrect') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
      osc.frequency.setValueAtTime(165, ctx.currentTime + 0.12); // E3
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'victory') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.3); // C6
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } else if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    }
  } catch (e) {
    console.log('AudioContext not allowed or not supported yet.', e);
  }
};

// Map scientific explanations dynamically to support clinical education based on standard content
const getClinicalExplanation = (text: string, answer: boolean): string => {
  const normalized = text.toLowerCase();
  if (normalized.includes("movimento") || normalized.includes("exercício") || normalized.includes("caminhar") || normalized.includes("sedentarismo") || normalized.includes("força")) {
    return "O movimento estimula a lubrificação das articulações, oxigena os tecidos e ensina segurança ao cérebro, ativando vias inibitórias de dor de forma natural.";
  }
  if (normalized.includes("cérebro") || normalized.includes("sistema nervoso") || normalized.includes("alarme") || normalized.includes("sinais de perigo")) {
    return "Na dor crônica, o sistema nervoso atua como um alarme hipersensível. O cérebro pode produzir dor para nos proteger, mesmo que a lesão original já tenha cicatrizado.";
  }
  if (normalized.includes("ansioso") || normalized.includes("estresse") || normalized.includes("humor") || normalized.includes("depressão") || normalized.includes("triste") || normalized.includes("tranquil") || normalized.includes("futuro")) {
    return "Nossos sentimentos e pensamentos modulam a dor de forma direta. O estresse e a ansiedade amplificam os sinais de alerta, enquanto o bem-estar psicológico ajuda a regular essa reatividade.";
  }
  if (normalized.includes("repouso") || normalized.includes("absoluto") || normalized.includes("parar tudo") || normalized.includes("coluna")) {
    return "O repouso absoluto prolongado enfraquece os músculos e enrijece o corpo, piorando o quadro clínico. A retomada gradual e orientada das atividades é a melhor conduta com respaldo científico.";
  }
  if (normalized.includes("raio-x") || normalized.includes("exame") || normalized.includes("imagem") || normalized.includes("hérnia")) {
    return "Estudos comprovam que muitos achados de exames de imagem são apenas alterações normais do envelhecimento natural (como rugas na pele) e não explicam diretamente a intensidade da dor.";
  }
  if (normalized.includes("remédios") || normalized.includes("médicos") || normalized.includes("automedicação") || normalized.includes("cura mágica")) {
    return "Embora os medicamentos possam auxiliar no controle de crises agudas, o tratamento duradouro da dor crônica baseia-se na reabilitação ativa, educação e no desenvolvimento da autogestão.";
  }
  if (normalized.includes("aceitar") || normalized.includes("aceitação") || normalized.includes("vida boa") || normalized.includes("planejar")) {
    return "Aceitar a dor não é se resignar ou desistir de melhorar, mas sim parar de lutar contra o sintoma para redirecionar energia em ações e objetivos significativos que trazem qualidade de vida.";
  }
  if (normalized.includes("pior cenário") || normalized.includes("ruim") || normalized.includes("fim para mim") || normalized.includes("catástrofe") || normalized.includes("nunca vai melhorar") || normalized.includes("rumina")) {
    return "A catastrofização gera um ciclo de hipervigilância e estresse crônico que sensibiliza ainda mais o sistema nervoso central, amplificando consideravelmente a sensação dolorosa.";
  }
  return answer 
    ? "A neurociência moderna apoia essa afirmação: adotar posturas ativas e compreender os mecanismos de dor reduz a sensibilidade e a reatividade do sistema de alarme corporal."
    : "Essa afirmação é um mito comum. Focar no medo do dano e em proibições gera hipervigilância, mantendo o sistema de dor em constante estado de alerta e proteção excessiva.";
};

const PLAYER_STYLES = [
  { bg: 'bg-rose-500', border: 'border-rose-600', text: 'text-rose-600 bg-rose-50 border-rose-200', hex: '#f43f5e', name: 'Rosa' },
  { bg: 'bg-sky-500', border: 'border-sky-600', text: 'text-sky-600 bg-sky-50 border-sky-200', hex: '#0ea5e9', name: 'Azul' },
  { bg: 'bg-emerald-500', border: 'border-emerald-600', text: 'text-emerald-600 bg-emerald-50 border-emerald-200', hex: '#10b981', name: 'Verde' },
  { bg: 'bg-amber-500', border: 'border-amber-600', text: 'text-amber-600 bg-amber-50 border-amber-200', hex: '#f59e0b', name: 'Amarelo' },
  { bg: 'bg-violet-500', border: 'border-violet-600', text: 'text-violet-600 bg-violet-50 border-violet-200', hex: '#8b5cf6', name: 'Roxo' },
  { bg: 'bg-pink-500', border: 'border-pink-600', text: 'text-pink-600 bg-pink-50 border-pink-200', hex: '#ec4899', name: 'Rosa Choque' },
  { bg: 'bg-teal-500', border: 'border-teal-600', text: 'text-teal-600 bg-teal-50 border-teal-200', hex: '#14b8a6', name: 'Teal' },
  { bg: 'bg-orange-500', border: 'border-orange-600', text: 'text-orange-600 bg-orange-50 border-orange-200', hex: '#f97316', name: 'Laranja' }
];

const DEFAULT_STORIES = {
  alice: "Este é o caso de Dona Alice, 35 anos. Ela está com uma dor muito intensa espalhada pelo corpo, inicialmente representada pelo valor 8. A dor está limitando suas atividades diárias e lazer, e ela apresenta muitas dúvidas sobre como retomar seus movimentos com segurança sem se machucar.",
  oscar: "Este é o caso de Sr. Oscar, 45 anos. Ele sente uma dor lombar crônica e persistente há meses, o que o faz evitar se inclinar ou carregar pesos. Ele tem medo de prejudicar a coluna e quer entender se o movimento é seguro.",
  neutro: "Este é o caso de um personagem neutro, 40 anos. Ele apresenta uma queixa persistente de dor que afeta diretamente seu sono, trabalho e humor diário. O objetivo é compreender as ferramentas científicas para recuperar sua qualidade de vida de forma ativa.",
  personalizado: "Este é o caso de um personagem personalizado estruturado pelo profissional de saúde para atender a um contexto clínico específico."
};

const DEFAULT_NAMES = {
  alice: "Dona Alice",
  oscar: "Sr. Oscar",
  neutro: "Caso Neutro",
  personalizado: "Paciente Clínico"
};

const DEFAULT_CONDITIONS = {
  alice: "Dor Crônica Difusa",
  oscar: "Dor Lombar Crônica",
  neutro: "Dor Crônica Persistente",
  personalizado: "Queixa de Dor Personalizada"
};

const DEFAULT_AVATARS = {
  alice: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&auto=format&fit=crop&q=80",
  oscar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&auto=format&fit=crop&q=80",
  neutro: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&auto=format&fit=crop&q=80",
  personalizado: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop&q=80"
};

interface GeneralPreferences {
  soundEnabled: boolean;
  fontSize: 'normal' | 'large' | 'extra-large';
  highContrast: boolean;
  reducedMotion: boolean;
}

export const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');

  // Accessibility and preferences loaded from localStorage
  const [preferences, setPreferences] = useState<GeneralPreferences>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('dolorometro_preferences');
        if (saved) {
          const parsed = JSON.parse(saved);
          return {
            soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
            fontSize: ['normal', 'large', 'extra-large'].includes(parsed.fontSize) ? parsed.fontSize : 'normal',
            highContrast: typeof parsed.highContrast === 'boolean' ? parsed.highContrast : false,
            reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : false,
          };
        }
      } catch (e) {
        console.error(e);
      }
    }
    return {
      soundEnabled: true,
      fontSize: 'normal',
      highContrast: false,
      reducedMotion: false,
    };
  });

  const [showAccessMenu, setShowAccessMenu] = useState<boolean>(false);
  
  // Game Configuration State
  const [settings, setSettings] = useState<GameSettings>({
    mode: 'individual',
    character: {
      type: 'alice',
      name: DEFAULT_NAMES.alice,
      age: 35,
      condition: DEFAULT_CONDITIONS.alice,
      story: DEFAULT_STORIES.alice,
      initialPain: 8,
      avatar: DEFAULT_AVATARS.alice
    },
    selectedDomains: ['aceitacao', 'ansiedade', 'atitudes', 'catastrofismo', 'cinesiofobia', 'conhecimento'],
    shuffleCards: true,
    textToSpeech: false,
    soundEnabled: true,
    animationsEnabled: true,
    startingPain: 8
  });

  // Participant Names Setup Lists
  const [setupPlayerNames, setSetupPlayerNames] = useState<string[]>(['Participante 1', 'Participante 2']);

  // Vertical Scale Config State (whether to show all markers or only current turn player)
  const [showAllMarkers, setShowAllMarkers] = useState<boolean>(true);

  // Results screen revision log visibility state
  const [showResultsRevision, setShowResultsRevision] = useState<boolean>(false);

  // State to handle confirmation of ending the game without relying on window.confirm
  const [confirmEndGame, setConfirmEndGame] = useState<boolean>(false);

  // Validate Aceitação, Ansiedade, Atitudes and Catastrofismo cards on startup
  const [validationFailed, setValidationFailed] = useState<boolean>(false);
  const [atitudesValidationFailed, setAtitudesValidationFailed] = useState<boolean>(false);
  const [catastrofismoValidationFailed, setCatastrofismoValidationFailed] = useState<boolean>(false);
  const [conhecimentoValidationFailed, setConhecimentoValidationFailed] = useState<boolean>(false);

  useEffect(() => {
    const isAceitacaoValid = validarCartasAceitacao(cartasAceitacao);
    const isAnsiedadeValid = validarCartasAnsiedade(cartasAnsiedade);
    const isAtitudesValid = validarCartasAtitudes(cartasAtitudes);
    const isCatastrofismoValid = validarCartasCatastrofismo(cartasCatastrofismo);
    const isConhecimentoValid = validarCartasNeurofisiologia(cartasNeurofisiologia);
    if (!isAceitacaoValid || !isAnsiedadeValid) {
      setValidationFailed(true);
    }
    if (!isAtitudesValid) {
      setAtitudesValidationFailed(true);
    }
    if (!isCatastrofismoValid) {
      setCatastrofismoValidationFailed(true);
    }
    if (!isConhecimentoValid) {
      setConhecimentoValidationFailed(true);
    }
  }, []);
  
  // Active Game State (Strictly temporary in-memory)
  const [gameState, setGameState] = useState<GameState>({
    players: [],
    currentPlayerIndex: 0,
    currentCard: null,
    answered: false,
    selectedAnswer: null,
    isCorrect: null,
    usedCardIds: [],
    deck: [],
    winner: null,
    history: [],
    isEditingExplanation: false,
    editedExplanation: '',
    collaborativePainLevel: 8
  });

  // Keep a reference to currently speaking synthesis to cancel it safely
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Save preferences to local storage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('dolorometro_preferences', JSON.stringify(preferences));
      } catch (e) {
        console.error(e);
      }
    }
  }, [preferences]);

  // Apply Font Size to HTML element
  useEffect(() => {
    let size = '16px';
    if (preferences.fontSize === 'large') {
      size = '19px';
    } else if (preferences.fontSize === 'extra-large') {
      size = '22px';
    }
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = size;
    }
  }, [preferences.fontSize]);

  // Auto-detect browser reduced motion preference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mediaQuery.matches) {
        setPreferences(prev => ({ ...prev, reducedMotion: true }));
      }
    }
  }, []);

  // Shadowing helper to route all existing playSound calls through accessibility preferences
  const playSound = (type: 'correct' | 'incorrect' | 'victory' | 'click', _ignored?: boolean) => {
    executeSoundPlayback(type, preferences.soundEnabled);
  };

  // Reactive Sound Trigger
  const triggerSound = (type: 'correct' | 'incorrect' | 'victory' | 'click') => {
    playSound(type);
  };

  // Memory state cleanup function as explicitly requested
  const limparPartida = () => {
    setGameState({
      players: [],
      currentPlayerIndex: 0,
      currentCard: null,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
      usedCardIds: [],
      deck: [],
      winner: null,
      history: [],
      isEditingExplanation: false,
      editedExplanation: '',
      collaborativePainLevel: 8
    });
    setSetupPlayerNames(['Participante 1', 'Participante 2']);
    setShowResultsRevision(false);
  };

  const handlePrintEducationalSummary = () => {
    triggerSound('click');
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor, permita pop-ups para imprimir o relatório.');
      return;
    }

    const initialPain = settings.character.initialPain;
    const isCollaborative = settings.mode === 'multiplayer-collaborative';
    
    let painResultsHTML = '';
    if (isCollaborative) {
      const finalPain = gameState.collaborativePainLevel;
      const change = finalPain - initialPain;
      painResultsHTML = `
        <div class="summary-card">
          <span class="section-title">Evolução da Dor (Equipe)</span>
          <p><strong>Dor Inicial:</strong> ${initialPain}/10 | <strong>Dor Final:</strong> ${finalPain}/10</p>
          <p><strong>Resultado:</strong> ${change < 0 ? '🎉 Vitória! Dor reduzida.' : change > 0 ? '⚠️ Alerta! Dor aumentada.' : '🤝 Dor estabilizada.'}</p>
        </div>
      `;
    } else {
      painResultsHTML = `
        <div class="summary-card">
          <span class="section-title">Evolução da Dor por Participante</span>
          <ul>
            ${gameState.players.map(p => {
              const change = p.painLevel - initialPain;
              return `
                <li>
                  <strong>${p.name}:</strong> Dor Inicial: ${initialPain}/10 &rarr; Dor Final: ${p.painLevel}/10 
                  (${change < 0 ? 'Redução de Dor' : change > 0 ? 'Aumento de Dor' : 'Sem alteração de Dor'})
                  [Acertos: ${p.correctCount} | Erros: ${p.incorrectCount}]
                </li>
              `;
            }).join('')}
          </ul>
        </div>
      `;
    }

    const questionsListHTML = gameState.history.map((log, index) => {
      const originalCard = QUESTIONS.find(q => q.afirmativa === log.cardText);
      const domainInfo = DOMAINS.find(d => d.id === (originalCard?.dominio || log.category));
      return `
        <div class="question-item">
          <p class="question-header"><strong>#${index + 1} [${domainInfo?.name || log.category}]</strong> - Respondido por ${log.playerName}</p>
          <p class="question-statement">"${log.cardText}"</p>
          <p><strong>Gabarito:</strong> ${originalCard?.gabarito || 'Verdadeiro'} | <strong>Resultado:</strong> ${log.isCorrect ? 'Correto' : 'Incorreto'}</p>
        </div>
      `;
    }).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Relatório Educativo - DolorÔmetro</title>
          <style>
            body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #333; line-height: 1.5; padding: 40px; max-width: 800px; margin: 0 auto; }
            h1 { text-align: center; color: #4f46e5; font-size: 24px; margin-bottom: 5px; }
            h2 { text-align: center; color: #666; font-size: 14px; margin-top: 0; margin-bottom: 30px; font-weight: normal; }
            h3 { color: #1e1b4b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; margin-top: 25px; font-size: 16px; }
            .section-title { font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; font-size: 11px; color: #6b7280; margin-bottom: 10px; display: block; }
            .summary-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 20px; }
            .summary-card p { margin: 5px 0; font-size: 13px; }
            .summary-card ul { margin: 5px 0; padding-left: 20px; font-size: 13px; }
            .question-item { border-bottom: 1px solid #f1f5f9; padding: 12px 0; font-size: 13px; }
            .question-header { color: #4f46e5; margin: 0 0 5px 0; font-size: 12px; }
            .question-statement { font-style: italic; font-weight: bold; margin: 5px 0; color: #1e293b; }
            .question-explanation { background: #fafafa; border-left: 3px solid #6366f1; padding: 8px 12px; margin-top: 5px; color: #475569; }
            .notes-area { height: 120px; border: 1px dashed #cbd5e1; border-radius: 8px; margin-top: 20px; }
            @media print {
              body { padding: 20px; }
              button { display: none; }
              .no-print-btn { display: none !important; }
            }
            .no-print-btn { display: block; width: 150px; margin: 20px auto; padding: 10px; background: #4f46e5; color: white; text-align: center; font-weight: bold; border-radius: 5px; text-decoration: none; cursor: pointer; border: none; font-size: 12px; }
          </style>
        </head>
        <body>
          <button class="no-print-btn" onclick="window.print()">Imprimir PDF / Papel</button>
          <h1>DolorÔmetro Educacional</h1>
          <h2>Relatório de Discussão Clínica & Evolução de Crenças</h2>
          
          <div class="summary-card">
            <span class="section-title">Paciente Escolhido</span>
            <p><strong>Nome:</strong> ${settings.character.name} (${settings.character.age} anos) | <strong>Condição:</strong> ${settings.character.condition}</p>
            <p><strong>Histórico clínico de dor:</strong> "${settings.character.story}"</p>
          </div>

          <div class="summary-card">
            <span class="section-title">Informações da Sessão</span>
            <p><strong>Data:</strong> ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
            <p><strong>Modo de jogo:</strong> ${settings.mode === 'individual' ? 'Modo Individual' : settings.mode === 'multiplayer-individual' ? 'Multijogador Individual' : 'Multijogador Colaborativo (Equipe)'}</p>
          </div>

          ${painResultsHTML}

          <h3>Questões Debatidas & Resoluções Científicas</h3>
          <div>
            ${questionsListHTML}
          </div>

          <h3>Anotações e Parecer do Profissional de Saúde</h3>
          <div class="notes-area"></div>
          
          <p style="text-align: center; font-size: 10px; color: #94a3b8; margin-top: 40px;">
            Este relatório foi gerado pelo DolorÔmetro Educacional. Nenhuns dados pessoais são armazenados no servidor, garantindo privacidade e conformidade absoluta com a LGPD.
          </p>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speak = (text: string, force: boolean = false) => {
    if (!force && !settings.textToSpeech) return;
    if (!synthRef.current) return;
    try {
      synthRef.current.cancel(); // Stop any ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;
      synthRef.current.speak(utterance);
    } catch (error) {
      console.error('Speech synthesis failed', error);
    }
  };

  // Handle clinical character template changes in setup
  const selectCharacterTemplate = (type: CharacterType) => {
    playSound('click', settings.soundEnabled);
    setSettings(prev => ({
      ...prev,
      character: {
        type,
        name: DEFAULT_NAMES[type],
        age: type === 'alice' ? 35 : type === 'oscar' ? 45 : 40,
        condition: DEFAULT_CONDITIONS[type],
        story: DEFAULT_STORIES[type],
        initialPain: prev.startingPain,
        avatar: DEFAULT_AVATARS[type]
      }
    }));
  };

  const embaralhar = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  // Initialize and validate the board deck
  const buildPlayDeck = (): BoardCard[] => {
    let cards: BoardCard[] = [];

    // If 'aceitacao' is in selectedDomains, load them via obterCartasDeAceitacao()
    if (settings.selectedDomains.includes('aceitacao')) {
      const cartasAceitacaoList = obterCartasDeAceitacao();
      const cartasDaPartida = settings.shuffleCards ? embaralhar([...cartasAceitacaoList]) : [...cartasAceitacaoList];
      
      const mapped = cartasDaPartida.map((c, idx) => ({
        id: c.id,
        dominio: 'aceitacao' as any,
        category: 'Aceitação',
        afirmativa: c.afirmativa,
        gabarito: c.gabarito,
        valor: c.valor,
        explicacaoEducativa: 'Aceitar a dor não significa resignação, mas sim focar em ações que promovem bem-estar e restauram a autonomia.',
        ativa: true,
        ordemOpcional: idx + 1
      }));
      cards = [...cards, ...mapped];
    }

    // If 'ansiedade' is in selectedDomains, load them via obterCartasDeAnsiedade()
    if (settings.selectedDomains.includes('ansiedade')) {
      const cartasAnsiedadeList = obterCartasDeAnsiedade();
      const cartasDaPartida = settings.shuffleCards ? embaralhar([...cartasAnsiedadeList]) : [...cartasAnsiedadeList];
      
      const mapped = cartasDaPartida.map((c, idx) => ({
        id: c.id,
        dominio: 'ansiedade' as any,
        category: 'Ansiedade',
        afirmativa: c.afirmativa,
        gabarito: c.gabarito,
        valor: c.valor,
        explicacaoEducativa: 'Os sentimentos, humor, ansiedade e estresse emocional influenciam diretamente a nossa percepção da dor e como o cérebro processa os sinais dolorosos.',
        ativa: true,
        ordemOpcional: idx + 1
      }));
      cards = [...cards, ...mapped];
    }

    // If 'atitudes' is in selectedDomains, load them via obterCartasDeAtitudes()
    if (settings.selectedDomains.includes('atitudes')) {
      const cartasAtitudesList = obterCartasDeAtitudes();
      const cartasDaPartida = settings.shuffleCards ? embaralhar([...cartasAtitudesList]) : [...cartasAtitudesList];
      
      const mapped = cartasDaPartida.map((c, idx) => ({
        id: c.id,
        dominio: 'atitudes' as any,
        category: 'Atitudes',
        afirmativa: c.afirmativa,
        gabarito: c.gabarito,
        valor: c.valor,
        explicacaoEducativa: 'Como reagimos e pensamos sobre a dor influencia diretamente as nossas atitudes, comportamentos e a nossa capacidade de reabilitação e bem-estar.',
        ativa: true,
        ordemOpcional: idx + 1
      }));
      cards = [...cards, ...mapped];
    }

    // If 'catastrofismo' is in selectedDomains, load them via obterCartasDeCatastrofismo()
    if (settings.selectedDomains.includes('catastrofismo')) {
      const cartasCatastrofismoList = obterCartasDeCatastrofismo();
      const cartasDaPartida = settings.shuffleCards ? embaralhar([...cartasCatastrofismoList]) : [...cartasCatastrofismoList];
      
      const mapped = cartasDaPartida.map((c, idx) => ({
        id: c.id,
        dominio: 'catastrofismo' as any,
        category: 'Catastrofismo',
        afirmativa: c.afirmativa,
        gabarito: c.gabarito,
        valor: c.valor,
        explicacaoEducativa: 'Pensamentos negativos, catastróficos ou exagerados sobre a dor aumentam a ansiedade e ativam áreas cerebrais que amplificam os sinais de dor.',
        ativa: true,
        ordemOpcional: idx + 1
      }));
      cards = [...cards, ...mapped];
    }

    // If 'conhecimento' is in selectedDomains, load them via obterCartasDeNeurofisiologia()
    if (settings.selectedDomains.includes('conhecimento')) {
      const cartasNeurofisiologiaList = obterCartasDeNeurofisiologia();
      const cartasDaPartida = settings.shuffleCards ? embaralhar([...cartasNeurofisiologiaList]) : [...cartasNeurofisiologiaList];
      
      const mapped = cartasDaPartida.map((c, idx) => ({
        id: c.id,
        dominio: 'conhecimento' as any,
        category: 'Conhecimento',
        afirmativa: c.afirmativa,
        gabarito: c.gabarito,
        valor: c.valor,
        explicacaoEducativa: 'Entender a neurofisiologia e a biologia da dor é o primeiro passo para reeducar o sistema nervoso, diminuir a sensação de ameaça e restaurar a confiança no corpo.',
        ativa: true,
        ordemOpcional: idx + 1
      }));
      cards = [...cards, ...mapped];
    }

    // Load other domains from QUESTIONS if they are selected
    const otherCards = QUESTIONS.filter(q => q.dominio !== 'aceitacao' && q.dominio !== 'ansiedade' && q.dominio !== 'atitudes' && q.dominio !== 'catastrofismo' && q.dominio !== 'conhecimento' && settings.selectedDomains.includes(q.dominio));
    const mappedOther = otherCards.map(q => {
      const dom = DOMAINS.find(d => d.id === q.dominio);
      return {
        id: q.id,
        dominio: q.dominio,
        category: dom ? dom.name : 'Geral',
        afirmativa: q.afirmativa,
        gabarito: q.gabarito,
        valor: q.valor,
        explicacaoEducativa: q.explicacaoEducativa,
        referenciaOpcional: q.referenciaOpcional,
        ativa: true,
        ordemOpcional: q.ordemOpcional
      };
    });

    if (settings.shuffleCards) {
      return [...cards, ...embaralhar(mappedOther)];
    } else {
      return [...cards, ...mappedOther].sort((a, b) => (a.ordemOpcional || 99) - (b.ordemOpcional || 99));
    }
  };

  const handleStartSetup = () => {
    playSound('click', settings.soundEnabled);
    setView('setup');
  };

  const handleConfirmSetup = () => {
    playSound('click', settings.soundEnabled);
    setView('intro-story');
  };

  const handleStartGame = () => {
    playSound('click', settings.soundEnabled);
    const freshDeck = buildPlayDeck();

    let initialPlayers: Player[] = [];

    if (settings.mode === 'individual') {
      initialPlayers = [{
        id: 'p-1',
        name: setupPlayerNames[0]?.trim() || 'Participante',
        avatar: settings.character.avatar,
        color: PLAYER_STYLES[0].bg,
        painLevel: settings.character.initialPain,
        correctCount: 0,
        incorrectCount: 0,
        history: []
      }];
    } else if (settings.mode === 'multiplayer-individual') {
      initialPlayers = setupPlayerNames.map((name, index) => ({
        id: `p-${index + 1}`,
        name: name.trim() || `Participante ${index + 1}`,
        avatar: settings.character.avatar,
        color: PLAYER_STYLES[index % PLAYER_STYLES.length].bg,
        painLevel: settings.character.initialPain,
        correctCount: 0,
        incorrectCount: 0,
        history: []
      }));
    } else {
      // Multiplayer Collaborative
      initialPlayers = setupPlayerNames.map((name, index) => ({
        id: `p-${index + 1}`,
        name: name.trim() || `Participante ${index + 1}`,
        avatar: settings.character.avatar,
        color: PLAYER_STYLES[index % PLAYER_STYLES.length].bg,
        painLevel: settings.character.initialPain,
        correctCount: 0,
        incorrectCount: 0,
        history: []
      }));
    }

    setGameState({
      players: initialPlayers,
      currentPlayerIndex: 0,
      currentCard: null,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
      usedCardIds: [],
      deck: freshDeck,
      winner: null,
      history: [],
      isEditingExplanation: false,
      editedExplanation: '',
      collaborativePainLevel: settings.character.initialPain
    });

    setView('game');
  };

  const drawCard = () => {
    playSound('click', settings.soundEnabled);
    
    let available = gameState.deck.filter(c => !gameState.usedCardIds.includes(c.id));

    if (available.length === 0) {
      const reshuffled = [...gameState.deck].sort(() => Math.random() - 0.5);
      available = reshuffled;
      setGameState(prev => ({
        ...prev,
        usedCardIds: []
      }));
    }

    const nextCard = available[0];
    
    if (nextCard) {
      setGameState(prev => ({
        ...prev,
        currentCard: nextCard,
        answered: false,
        selectedAnswer: null,
        isCorrect: null,
        isEditingExplanation: false,
        editedExplanation: nextCard.explicacaoEducativa
      }));

      if (settings.textToSpeech) {
        speak(`Tema: ${nextCard.category}. Afirmação: ${nextCard.afirmativa}`);
      }
    }
  };

  const handleRegisterAnswerByMediator = (chosenAnswer: boolean) => {
    if (gameState.answered || !gameState.currentCard) return;

    const currentCard = gameState.currentCard;
    const isCorrect = (currentCard.gabarito === 'Verdadeiro') === chosenAnswer;
    const points = currentCard.valor;

    let updatedPlayers = [...gameState.players];
    let nextCollaborativePain = gameState.collaborativePainLevel;

    if (settings.mode === 'multiplayer-individual') {
      const activePlayer = updatedPlayers[gameState.currentPlayerIndex];
      const oldPain = activePlayer.painLevel;
      const newPain = calcularNovaIntensidade(oldPain, points, isCorrect);

      const newHistoryEntry: PlayerHistoryEntry = {
        questionId: currentCard.id,
        category: currentCard.category || '',
        cardText: currentCard.afirmativa,
        answerChosen: chosenAnswer,
        isCorrect,
        explanation: gameState.editedExplanation || currentCard.explicacaoEducativa,
        oldPain,
        newPain
      };

      updatedPlayers[gameState.currentPlayerIndex] = {
        ...activePlayer,
        painLevel: newPain,
        correctCount: isCorrect ? activePlayer.correctCount + 1 : activePlayer.correctCount,
        incorrectCount: !isCorrect ? activePlayer.incorrectCount + 1 : activePlayer.incorrectCount,
        history: [newHistoryEntry, ...activePlayer.history]
      };
    } else if (settings.mode === 'individual') {
      const activePlayer = updatedPlayers[0];
      const oldPain = activePlayer.painLevel;
      const newPain = calcularNovaIntensidade(oldPain, points, isCorrect);

      const newHistoryEntry: PlayerHistoryEntry = {
        questionId: currentCard.id,
        category: currentCard.category || '',
        cardText: currentCard.afirmativa,
        answerChosen: chosenAnswer,
        isCorrect,
        explanation: gameState.editedExplanation || currentCard.explicacaoEducativa,
        oldPain,
        newPain
      };

      updatedPlayers[0] = {
        ...activePlayer,
        painLevel: newPain,
        correctCount: isCorrect ? activePlayer.correctCount + 1 : activePlayer.correctCount,
        incorrectCount: !isCorrect ? activePlayer.incorrectCount + 1 : activePlayer.incorrectCount,
        history: [newHistoryEntry, ...activePlayer.history]
      };
    } else {
      const oldPain = gameState.collaborativePainLevel;
      nextCollaborativePain = calcularNovaIntensidade(oldPain, points, isCorrect);

      const activePlayer = updatedPlayers[gameState.currentPlayerIndex];
      const newHistoryEntry: PlayerHistoryEntry = {
        questionId: currentCard.id,
        category: currentCard.category || '',
        cardText: currentCard.afirmativa,
        answerChosen: chosenAnswer,
        isCorrect,
        explanation: gameState.editedExplanation || currentCard.explicacaoEducativa,
        oldPain,
        newPain: nextCollaborativePain
      };

      updatedPlayers[gameState.currentPlayerIndex] = {
        ...activePlayer,
        correctCount: isCorrect ? activePlayer.correctCount + 1 : activePlayer.correctCount,
        incorrectCount: !isCorrect ? activePlayer.incorrectCount + 1 : activePlayer.incorrectCount,
        history: [newHistoryEntry, ...activePlayer.history]
      };
    }

    triggerSound(isCorrect ? 'correct' : 'incorrect');

    const activePlayer = gameState.players[gameState.currentPlayerIndex];
    const logChange = isCorrect ? -points : points;
    const oldPainVal = settings.mode === 'multiplayer-individual' ? activePlayer.painLevel : (settings.mode === 'individual' ? gameState.players[0].painLevel : gameState.collaborativePainLevel);
    const newPainVal = calcularNovaIntensidade(oldPainVal, points, isCorrect);

    const gameLog: GameHistoryLog = {
      playerId: activePlayer.id,
      playerName: activePlayer.name,
      cardText: currentCard.afirmativa,
      category: currentCard.category || '',
      isCorrect,
      change: logChange,
      oldPain: oldPainVal,
      newPain: newPainVal
    };

    setGameState(prev => ({
      ...prev,
      players: updatedPlayers,
      collaborativePainLevel: nextCollaborativePain,
      answered: true,
      selectedAnswer: chosenAnswer,
      isCorrect,
      history: [gameLog, ...prev.history]
    }));

    if (settings.textToSpeech) {
      const outcomeText = isCorrect 
        ? `Resposta correta! A dor diminui em ${points} graus.` 
        : `Resposta incorreta. A dor aumenta em ${points} graus.`;
      speak(`${outcomeText}`);
    }
  };

  const handleContinueAfterDiscussion = () => {
    triggerSound('click');
    if (synthRef.current) {
      synthRef.current.cancel();
    }

    const nextUsedCards = [...gameState.usedCardIds, gameState.currentCard!.id];
    const totalSelectedCards = gameState.deck.length;

    if (nextUsedCards.length >= totalSelectedCards) {
      setGameState(prev => ({
        ...prev,
        usedCardIds: nextUsedCards,
        currentCard: null
      }));
      setView('results');
      triggerSound('victory');
      return;
    }

    const nextIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;

    setGameState(prev => ({
      ...prev,
      usedCardIds: nextUsedCards,
      currentPlayerIndex: nextIndex,
      currentCard: null,
      answered: false,
      selectedAnswer: null,
      isCorrect: null
    }));
  };

  const addPlayerNameInput = () => {
    playSound('click', settings.soundEnabled);
    setSetupPlayerNames(prev => [...prev, `Participante ${prev.length + 1}`]);
  };

  const removePlayerNameInput = (index: number) => {
    playSound('click', settings.soundEnabled);
    if (setupPlayerNames.length <= 1) return;
    setSetupPlayerNames(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdatePlayerName = (index: number, val: string) => {
    setSetupPlayerNames(prev => {
      const updated = [...prev];
      updated[index] = val;
      return updated;
    });
  };

  const toggleDomain = (domainId: DomainId) => {
    playSound('click', settings.soundEnabled);
    setSettings(prev => {
      const exists = prev.selectedDomains.includes(domainId);
      if (exists) {
        if (prev.selectedDomains.length <= 1) return prev;
        return {
          ...prev,
          selectedDomains: prev.selectedDomains.filter(id => id !== domainId)
        };
      } else {
        return {
          ...prev,
          selectedDomains: [...prev.selectedDomains, domainId]
        };
      }
    });
  };

  const resetAllToHome = () => {
    playSound('click', settings.soundEnabled);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setConfirmEndGame(false);
    setGameState({
      players: [],
      currentPlayerIndex: 0,
      currentCard: null,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
      usedCardIds: [],
      deck: [],
      winner: null,
      history: [],
      isEditingExplanation: false,
      editedExplanation: '',
      collaborativePainLevel: 8
    });
    setView('home');
  };

  const getMovementFeedbackText = (): string => {
    if (gameState.history.length === 0) return 'Nenhum movimento registrado ainda.';
    const lastLog = gameState.history[0];
    const { oldPain, newPain } = lastLog;
    
    if (oldPain === newPain) {
      if (oldPain === 10) {
        return "O marcador permanece em 10, que é o limite máximo do DolorÔmetro.";
      }
      if (oldPain === 0) {
        return "O marcador permanece em 0, que é o limite mínimo do DolorÔmetro.";
      }
      return `O marcador permanece em ${oldPain}.`;
    }
    
    return `O marcador passou de ${oldPain} para ${newPain}.`;
  };

  const renderPainScale = (highlightedPain: number, playerLabelMap: { [key: number]: Player[] }) => {
    const scoreDescriptions = [
      { text: "Sem Dor", emoji: "😊", color: "bg-emerald-500" },
      { text: "Dor Leve", emoji: "🙂", color: "bg-emerald-400" },
      { text: "Dor Leve", emoji: "😌", color: "bg-green-400" },
      { text: "Dor Moderada", emoji: "😐", color: "bg-yellow-400" },
      { text: "Dor Moderada", emoji: "😒", color: "bg-yellow-500" },
      { text: "Dor Incômoda", emoji: "😟", color: "bg-orange-400" },
      { text: "Dor Incômoda", emoji: "😰", color: "bg-orange-500" },
      { text: "Dor Forte", emoji: "😩", color: "bg-red-400" },
      { text: "Dor Forte", emoji: "😫", color: "bg-red-500" },
      { text: "Insuportável", emoji: "😭", color: "bg-rose-600" },
      { text: "Insuportável", emoji: "🥵", color: "bg-rose-700" }
    ];

    const currentMovement = getMovementFeedbackText();
    const activeInfo = scoreDescriptions[highlightedPain];

    return (
      <div className="w-full bg-white p-5 rounded-3xl border border-slate-150 shadow-sm flex flex-col gap-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Painel do DolorÔmetro</h4>
            <span className="text-[10px] text-indigo-600 font-extrabold block">Visualização Horizontal (v.1.1)</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Initial Pain Info */}
            <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-center">
              <span className="text-[8px] font-black text-slate-400 uppercase block leading-none">Inicial</span>
              <span className="text-xs font-black text-slate-600">
                {settings.character.initialPain} / 10
              </span>
            </div>

            {/* Current Pain Highlight */}
            <div className={`border px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-xs bg-indigo-50/50 border-indigo-100`}>
              <div className="text-left">
                <span className="text-[8px] font-black text-indigo-600 uppercase block leading-none">Dor Atual</span>
                <span className="text-sm font-black text-slate-800 leading-tight">
                  Nível {highlightedPain} - {activeInfo.text}
                </span>
              </div>
              <span className="text-2xl animate-bounce">{activeInfo.emoji}</span>
            </div>
          </div>
        </div>

        {/* Movement Indicator */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-3 text-center flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Indicador de Movimento:</span>
          </div>
          <p className="text-xs text-slate-700 font-bold leading-tight flex-grow text-center sm:text-right">
            {gameState.history.length > 0 ? currentMovement : "Partida iniciada. Aguardando respostas!"}
          </p>
        </div>

        {/* Toggle markers if multiplayer-individual */}
        {settings.mode === 'multiplayer-individual' && (
          <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-150">
            <span className="text-[10px] font-bold text-slate-500 pl-1">Visualizar Marcadores:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => { playSound('click', settings.soundEnabled); setShowAllMarkers(true); }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-all ${
                  showAllMarkers 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                👥 Todos ({gameState.players.length})
              </button>
              <button
                type="button"
                onClick={() => { playSound('click', settings.soundEnabled); setShowAllMarkers(false); }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-all ${
                  !showAllMarkers 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                👤 Da Vez
              </button>
            </div>
          </div>
        )}

        {/* Horizontal scale grid */}
        <div className="w-full overflow-x-auto pb-2 pt-1">
          <div className="grid grid-cols-11 gap-1.5 min-w-[700px]">
            {Array.from({ length: 11 }).map((_, level) => {
              const info = scoreDescriptions[level];
              const isSelected = level === highlightedPain;
              const isInitial = level === settings.character.initialPain;
              
              const rawPlayers = playerLabelMap[level] || [];
              const activePlayers = rawPlayers.filter(p => {
                if (settings.mode !== 'multiplayer-individual') return true;
                if (showAllMarkers) return true;
                const currentActivePlayer = gameState.players[gameState.currentPlayerIndex];
                return p.id === currentActivePlayer?.id;
              });

              return (
                <div
                  key={level}
                  className={`relative flex flex-col items-center justify-between p-2 pb-3 rounded-2xl border transition-all ${
                    isSelected 
                      ? 'border-indigo-600 bg-indigo-50/25 shadow-md ring-1 ring-indigo-600/30' 
                      : 'border-slate-100 bg-white hover:bg-slate-50/50'
                  }`}
                >
                  {/* Top indicator pills (Inicial/Atual) */}
                  <div className="h-4 flex items-center justify-center gap-0.5 mb-1">
                    {isInitial && (
                      <span className="text-[7px] font-black px-1 py-0.2 rounded bg-amber-100 text-amber-800 scale-95 uppercase tracking-tight">
                        Ini
                      </span>
                    )}
                    {isSelected && (
                      <span className="text-[7px] font-black px-1 py-0.2 rounded bg-indigo-100 text-indigo-800 scale-95 uppercase tracking-tight">
                        Atu
                      </span>
                    )}
                  </div>

                  {/* Level Number and Emoji */}
                  <div className="text-center flex flex-col items-center">
                    <span className={`text-sm md:text-base font-black ${isSelected ? 'text-indigo-600 scale-105' : 'text-slate-700'}`}>
                      {level}
                    </span>
                    <span className="text-base md:text-lg my-1">{info.emoji}</span>
                  </div>

                  {/* Color bar indicator block at the bottom */}
                  <div className={`w-full h-2 rounded-full ${info.color} border border-black/5 shadow-inner mt-2`} />

                  {/* Player Markers list */}
                  <div className="h-8 flex items-center justify-center mt-2">
                    {activePlayers.length > 0 && (
                      <div className="flex -space-x-1.5 items-center bg-slate-950/90 px-1.5 py-0.5 rounded-full border border-white shadow-sm">
                        {activePlayers.map((player) => {
                          const isTurnPlayer = settings.mode === 'multiplayer-individual' 
                            ? gameState.players[gameState.currentPlayerIndex]?.id === player.id 
                            : true;

                          return (
                            <div
                              key={player.id}
                              className={`w-5 h-5 rounded-full border border-white flex items-center justify-center shrink-0 relative ${
                                isTurnPlayer ? 'ring-1 ring-indigo-400 scale-105 z-10 animate-pulse' : 'opacity-80'
                              }`}
                              style={{ backgroundColor: player.color?.includes('bg-') ? undefined : player.color }}
                              title={`${player.name} (Dor nível ${level})`}
                            >
                              <span className="text-[8px] font-black text-white uppercase select-none">
                                {player.name.substring(0, 2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150 text-[9px] text-slate-400 font-semibold leading-tight text-center">
          As faixas de cor da escala são elementos visuais do jogo e não devem produzir classificação clínica, diagnóstico ou interpretação automática da intensidade de dor.
        </div>
      </div>
    );
  };

  const getSelectedDomainsCount = () => {
    return buildPlayDeck().length;
  };

  if (validationFailed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans text-slate-900">
        <div className="max-w-md w-full bg-white p-8 rounded-[2rem] border border-slate-150 shadow-lg text-center">
          <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-950 tracking-tight mb-2">Erro de Carregamento</h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Não foi possível carregar corretamente as cartas do jogo.
          </p>
        </div>
      </div>
    );
  }

  if (atitudesValidationFailed && settings.selectedDomains.includes('atitudes')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans text-slate-900">
        <div className="max-w-md w-full bg-white p-8 rounded-[2rem] border border-slate-150 shadow-lg text-center">
          <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-950 tracking-tight mb-2">Erro de Carregamento</h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Não foi possível carregar corretamente as cartas de Atitudes.
          </p>
        </div>
      </div>
    );
  }

  if (catastrofismoValidationFailed && settings.selectedDomains.includes('catastrofismo')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans text-slate-900">
        <div className="max-w-md w-full bg-white p-8 rounded-[2rem] border border-slate-150 shadow-lg text-center">
          <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-950 tracking-tight mb-2">Erro de Carregamento</h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Não foi possível carregar corretamente as cartas de Catastrofismo.
          </p>
        </div>
      </div>
    );
  }

  if (conhecimentoValidationFailed && settings.selectedDomains.includes('conhecimento')) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans text-slate-900">
        <div className="max-w-md w-full bg-white p-8 rounded-[2rem] border border-slate-150 shadow-lg text-center">
          <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-4">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-950 tracking-tight mb-2">Erro de Carregamento</h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            Não foi possível carregar corretamente as cartas de Conhecimento.
          </p>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig transition={preferences.reducedMotion ? { duration: 0 } : undefined}>
      <div className={`min-h-screen flex flex-col justify-between font-sans transition-colors duration-200 ${
      preferences.highContrast 
        ? 'bg-black text-white border-4 border-yellow-400' 
        : 'bg-slate-50 text-slate-900'
    }`}>
      
      <header className={`sticky top-0 z-40 px-6 py-4 flex items-center justify-between border-b transition-colors duration-200 ${
        preferences.highContrast 
          ? 'bg-black border-yellow-400 text-white' 
          : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-3">
          {view !== 'home' && (
            <button 
              onClick={resetAllToHome}
              className={`p-1.5 rounded-lg transition-colors ${
                preferences.highContrast
                  ? 'border border-yellow-400 text-yellow-400 hover:bg-slate-900'
                  : 'hover:bg-slate-50 border border-slate-100 text-slate-500'
              }`}
              title="Voltar para a tela inicial"
              id="btn-header-back-home"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2">
            <h1 className={`text-lg font-black tracking-tight ${preferences.highContrast ? 'text-yellow-400' : 'text-slate-800'}`}>
              DolorÔmetro (v.1.1)
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ml-1.5 ${
                preferences.highContrast ? 'bg-yellow-400 text-black font-black' : 'bg-indigo-50 text-indigo-600'
              }`}>
                Educação do Paciente
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              playSound('click');
              setShowAccessMenu(!showAccessMenu);
            }}
            className={`px-3 py-1.5 border rounded-lg font-bold text-xs flex items-center gap-1.5 transition-colors ${
              preferences.highContrast
                ? 'border-yellow-400 text-yellow-400 bg-black hover:bg-slate-900'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600'
            }`}
            title="Acessibilidade e Preferências"
            id="btn-access-options-header"
            aria-expanded={showAccessMenu}
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span>Acessibilidade</span>
          </button>
          <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase hidden md:block">
            Profissional de Saúde como Mediador
          </div>
        </div>
      </header>

      {/* Floating Accessibility Settings Overlay */}
      {showAccessMenu && (
        <div className="relative">
          <div className={`absolute right-6 top-2 z-50 w-80 p-5 rounded-2xl border shadow-xl ${
            preferences.highContrast 
              ? 'bg-black text-white border-yellow-400' 
              : 'bg-white text-slate-800 border-slate-150'
          }`}>
            <div className="flex items-center justify-between mb-3.5 pb-2 border-b border-slate-100">
              <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-indigo-600" /> Preferências do App
              </h4>
              <button 
                onClick={() => { playSound('click'); setShowAccessMenu(false); }}
                className="text-slate-400 hover:text-slate-600 p-0.5"
                id="btn-close-access-menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Sound Option */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black block">Efeitos Sonoros</span>
                  <span className="text-[9px] text-slate-400 font-semibold block leading-tight">Feedbacks em tom retro calmo</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.soundEnabled}
                  onChange={(e) => {
                    setPreferences(prev => ({ ...prev, soundEnabled: e.target.checked }));
                    // Test sound immediately to give audio feedback
                    executeSoundPlayback('click', e.target.checked);
                  }}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  id="chk-sound-enabled"
                />
              </div>

              {/* High Contrast Option */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black block">Modo Alto Contraste</span>
                  <span className="text-[9px] text-slate-400 font-semibold block leading-tight">Otimizado para baixa visão</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.highContrast}
                  onChange={(e) => setPreferences(prev => ({ ...prev, highContrast: e.target.checked }))}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  id="chk-high-contrast"
                />
              </div>

              {/* Reduced Motion Option */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-black block">Reduzir Animações</span>
                  <span className="text-[9px] text-slate-400 font-semibold block leading-tight">Suprime efeitos visuais de transição</span>
                </div>
                <input
                  type="checkbox"
                  checked={preferences.reducedMotion}
                  onChange={(e) => setPreferences(prev => ({ ...prev, reducedMotion: e.target.checked }))}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  id="chk-reduced-motion"
                />
              </div>

              {/* Font Size Option */}
              <div className="space-y-1">
                <span className="text-xs font-black block">Tamanho da Fonte Geral</span>
                <div className="grid grid-cols-3 gap-1.5 mt-1.5">
                  {(['normal', 'large', 'extra-large'] as const).map((sz) => (
                    <button
                      key={sz}
                      onClick={() => { playSound('click'); setPreferences(prev => ({ ...prev, fontSize: sz })); }}
                      className={`py-1 rounded text-[10px] font-black uppercase transition-all border ${
                        preferences.fontSize === sz
                          ? preferences.highContrast 
                            ? 'bg-yellow-400 text-black border-yellow-400' 
                            : 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                      id={`btn-font-size-${sz}`}
                    >
                      {sz === 'normal' ? 'Normal' : sz === 'large' ? 'Grande' : 'Ex. Gde'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow flex items-center justify-center py-6">
        <div className="w-full text-left">
          
          {/* VIEW: HOME */}
          {view === 'home' && (
            <div className="max-w-4xl mx-auto px-6 py-6 text-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 flex justify-center"
              >
                <div className="relative w-full max-w-xl">
                  <svg viewBox="0 0 500 310" className="w-full h-auto select-none">
                    <defs>
                      <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={preferences.highContrast ? "#facc15" : "#025c8a"} />
                        <stop offset="30%" stopColor={preferences.highContrast ? "#facc15" : "#00a1cb"} />
                        <stop offset="50%" stopColor={preferences.highContrast ? "#ffffff" : "#8cc63f"} />
                        <stop offset="75%" stopColor={preferences.highContrast ? "#facc15" : "#f7931e"} />
                        <stop offset="100%" stopColor={preferences.highContrast ? "#facc15" : "#f15a24"} />
                      </linearGradient>
                      <linearGradient id="path-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={preferences.highContrast ? "#facc15" : "#025c8a"} />
                        <stop offset="50%" stopColor={preferences.highContrast ? "#ffffff" : "#8cc63f"} />
                        <stop offset="100%" stopColor={preferences.highContrast ? "#facc15" : "#fcc419"} />
                      </linearGradient>
                    </defs>

                    {/* Speedometer Arc */}
                    <path 
                      d="M 175 95 A 75 75 0 0 1 325 95" 
                      fill="none" 
                      stroke="url(#gauge-grad)" 
                      strokeWidth="12" 
                      strokeLinecap="round" 
                      strokeDasharray="44 4"
                    />

                    {/* Scale numbers */}
                    <text x="148" y="102" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" fill={preferences.highContrast ? "#ffffff" : "#025c8a"}>0</text>
                    <text x="250" y="12" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" fill={preferences.highContrast ? "#facc15" : "#8cc63f"} textAnchor="middle">5</text>
                    <text x="352" y="102" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="16" fill={preferences.highContrast ? "#ffffff" : "#f15a24"}>10</text>

                    {/* Pointer (Needle) */}
                    <polygon points="244,95 256,95 250,38" fill={preferences.highContrast ? "#facc15" : "#025c8a"} />
                    <circle cx="250" cy="95" r="4.5" fill={preferences.highContrast ? "#facc15" : "#025c8a"} />

                    {/* Sweep Arch */}
                    <path d="M 234 85 A 16 16 0 0 1 266 85" fill="none" stroke={preferences.highContrast ? "#facc15" : "#00a1cb"} strokeWidth="4" strokeLinecap="round" />
                    <path d="M 244 80 L 250 74 L 256 80" fill="none" stroke={preferences.highContrast ? "#facc15" : "#00a1cb"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Wordmark: Dolor */}
                    <text 
                      x="215" 
                      y="172" 
                      fontFamily="Inter, system-ui, sans-serif" 
                      fontWeight="900" 
                      fontSize="44" 
                      fill={preferences.highContrast ? "#ffffff" : "#025c8a"} 
                      textAnchor="end" 
                      letterSpacing="-1"
                    >
                      Dolor
                    </text>

                    {/* Dial O */}
                    <circle 
                      cx="242" 
                      cy="158" 
                      r="21" 
                      fill="none" 
                      stroke={preferences.highContrast ? "#facc15" : "#00a1cb"} 
                      strokeWidth="6.5" 
                    />
                    <path 
                      d="M 242 158 L 242 173" 
                      stroke={preferences.highContrast ? "#facc15" : "#025c8a"} 
                      strokeWidth="4.5" 
                      strokeLinecap="round" 
                    />
                    <path 
                      d="M 230 131 L 242 122 L 254 131" 
                      fill="none" 
                      stroke={preferences.highContrast ? "#facc15" : "#00a1cb"} 
                      strokeWidth="5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />

                    {/* Wordmark: metro */}
                    <text 
                      x="268" 
                      y="172" 
                      fontFamily="Inter, system-ui, sans-serif" 
                      fontWeight="900" 
                      fontSize="44" 
                      fill={preferences.highContrast ? "#ffffff" : "#009ea9"} 
                      textAnchor="start" 
                      letterSpacing="-1"
                    >
                      metro
                    </text>

                    {/* Path underneath */}
                    <path 
                      d="M 120 235 C 160 255, 200 210, 250 235 C 300 260, 330 215, 370 230" 
                      fill="none" 
                      stroke="url(#path-grad)" 
                      strokeWidth="6.5" 
                      strokeDasharray="13 7" 
                      strokeLinecap="round" 
                    />

                    {/* Left Game Token (Pawn) */}
                    <g>
                      <ellipse cx="104" cy="236" rx="14" ry="4.5" fill={preferences.highContrast ? "#333333" : "#e2e8f0"} />
                      <path d="M 94 234 C 94 225, 100 220, 104 220 C 108 220, 114 225, 114 234 Z" fill={preferences.highContrast ? "#facc15" : "#00969b"} />
                      <path d="M 98 232 L 110 232 L 107 218 L 101 218 Z" fill={preferences.highContrast ? "#facc15" : "#00969b"} />
                      <ellipse cx="104" cy="217" rx="5" ry="1.5" fill={preferences.highContrast ? "#000000" : "#007d81"} />
                      <circle cx="104" cy="210" r="6" fill={preferences.highContrast ? "#facc15" : "#00b5bb"} />
                    </g>

                    {/* Right Game Token (Star) */}
                    <g>
                      <polygon points="385,212 389,222 400,223 392,230 395,241 385,235 375,241 378,230 370,223 381,222" fill={preferences.highContrast ? "#facc15" : "#fcc419"} stroke={preferences.highContrast ? "#ffffff" : "#f0a900"} strokeWidth="1.5" strokeLinejoin="round" />
                      <line x1="385" y1="206" x2="385" y2="202" stroke={preferences.highContrast ? "#facc15" : "#fcc419"} strokeWidth="2" strokeLinecap="round" />
                      <line x1="403" y1="218" x2="408" y2="215" stroke={preferences.highContrast ? "#facc15" : "#fcc419"} strokeWidth="2" strokeLinecap="round" />
                      <line x1="405" y1="235" x2="410" y2="238" stroke={preferences.highContrast ? "#facc15" : "#fcc419"} strokeWidth="2" strokeLinecap="round" />
                      <line x1="367" y1="218" x2="362" y2="215" stroke={preferences.highContrast ? "#facc15" : "#fcc419"} strokeWidth="2" strokeLinecap="round" />
                      <line x1="365" y1="235" x2="360" y2="238" stroke={preferences.highContrast ? "#facc15" : "#fcc419"} strokeWidth="2" strokeLinecap="round" />
                    </g>

                    {/* Slogan */}
                    <text x="250" y="288" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="13.5" letterSpacing="3" textAnchor="middle">
                      <tspan fill={preferences.highContrast ? "#facc15" : "#025c8a"}>APRENDER</tspan>
                      <tspan fill={preferences.highContrast ? "#ffffff" : "#94a3b8"}>  •  </tspan>
                      <tspan fill={preferences.highContrast ? "#facc15" : "#00a1cb"}>JOGAR</tspan>
                      <tspan fill={preferences.highContrast ? "#ffffff" : "#94a3b8"}>  •  </tspan>
                      <tspan fill={preferences.highContrast ? "#facc15" : "#8cc63f"}>CUIDAR</tspan>
                    </text>
                  </svg>
                  
                  <span className="absolute top-2 right-2 bg-yellow-400 border border-white text-slate-900 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs select-none">
                    Manual Ativo
                  </span>
                </div>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-base text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
              >
                Uma ferramenta para auxiliar o clínico a modificar crenças sobre dor. Apoie seus pacientes no entendimento da da dor, mudando crenças e atitudes de forma lúdica.
              </motion.p>

              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-3 font-black">1</div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">Cenário Clínico</h4>
                  <p className="text-xs text-slate-500">Defina e edite a história e o nível inicial de dor do personagem que o grupo ajudará.</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-3 font-black">2</div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">Mediação Ativa</h4>
                  <p className="text-xs text-slate-500">O profissional de saúde conduz a discussão antes de cada avanço de carta.</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 mb-3 font-black">3</div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">Escala de Intensidade</h4>
                  <p className="text-xs text-slate-500">O foco é reduzir a dor do personagem de 10 a 0 respondendo com embasamento.</p>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center items-center gap-4"
              >
                <button 
                  onClick={() => {
                    playSound('click', settings.soundEnabled);
                    handleStartSetup();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  id="btn-go-to-setup"
                >
                  <Play className="w-4 h-4 fill-white shrink-0" /> Iniciar Partida
                </button>

                <button 
                  onClick={() => {
                    playSound('click', settings.soundEnabled);
                    setView('how-to-play');
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" /> Como Jogar
                </button>
              </motion.div>
            </div>
          )}

          {/* VIEW: HOW TO PLAY */}
          {view === 'how-to-play' && (
            <div className="max-w-4xl mx-auto px-6 py-6 text-left">
              <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-150 shadow-lg relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Como Jogar o DolorÔmetro</h2>
                </div>

                <div className="space-y-6 text-slate-700 leading-relaxed text-sm pb-2 border-b border-slate-100">
                  <div>
                    <h4 className="font-bold text-slate-900 text-base mb-1 flex items-center gap-2">
                      🎯 Objetivo Educativo
                    </h4>
                    <p className="text-slate-600 text-xs">
                      O DolorÔmetro é uma ferramenta clínica em formato de jogo desenvolvida para auxiliar profissionais de saúde na educação de pacientes sobre a neurociência da dor. Através de perguntas e discussões lúdicas, o objetivo é identificar e ressignificar crenças limitantes e diminuir o medo do movimento (cinesiofobia).
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        🩺 Papel do Profissional de Saúde como Mediador
                      </h4>
                      <p className="text-slate-600 text-xs">
                        Como mediador da mesa, o profissional de saúde lê cada afirmativa e orienta os debates clínicos após as respostas. Ele usa o gabarito científico para desmistificar teorias incorretas e acolher as dúvidas e relatos do grupo.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        🌡️ O Funcionamento do DolorÔmetro (Escala 0 a 10)
                      </h4>
                      <p className="text-slate-600 text-xs">
                        Representa a sensibilidade de dor do personagem clínico (ex: Sr. Oscar, Dona Alice). Os participantes cooperam (ou respondem individualmente) com o objetivo de reduzir essa escala para um valor mais confortável, de preferência até <strong>0 (Sem Dor)</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        💎 Significado do Valor das Cartas
                      </h4>
                      <p className="text-slate-600 text-xs">
                        Cada carta possui um <strong>domínio científico</strong> (Ex: Cinesiofobia, Catastrofização) e um <strong>valor de 1 a 3</strong>. Esse valor dita quantos degraus o marcador avançará ou recuará na escala do DolorÔmetro.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        ⚖️ Resposta Verdadeira ou Falsa e suas Consequências
                      </h4>
                      <p className="text-slate-600 text-xs">
                        Os jogadores avaliam as afirmações clínicas. Se a resposta escolhida estiver <strong>correta</strong>, a dor diminui pelo valor indicado. Se estiver <strong>incorreta</strong>, o alarme de dor aumenta de acordo com aquele valor. Os limites são rigidamente mantidos entre 0 e 10.
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        🗣️ Importância da Discussão Após as Respostas
                      </h4>
                      <p className="text-slate-600 text-xs">
                        O jogo nunca passa de carta automaticamente. Após a resposta, o gabarito é exibido em tela. O profissional deve promover discussões em grupo antes de clicar em Continuar.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                        🏁 Encerramento da Partida e Vitória
                      </h4>
                      <p className="text-slate-600 text-xs">
                        A partida se encerra ao esgotar as cartas do baralho configurado. Considera-se uma vitória se o valor final do DolorÔmetro for estritamente <strong>inferior</strong> à dor inicial estabelecida para o personagem na partida.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => {
                      playSound('click', settings.soundEnabled);
                      setView('home');
                    }}
                    className="px-6 py-2.5 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" /> Voltar ao Início
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: MANAGE CARDS */}


          {/* VIEW: SETUP */}
          {view === 'setup' && (
            <div className="max-w-4xl mx-auto px-6 py-2">
              <div className="mb-6">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-full">
                  Passo 1 de 2
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Configurações Iniciais da Partida</h3>
                <p className="text-xs text-slate-500">Personalize os domínios de cartas, o modo de jogo e os parâmetros de mediação.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 items-start mb-8">
                
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-5">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">Modo de Jogo</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'individual', title: 'Individual', desc: '1 Participante' },
                        { id: 'multiplayer-individual', title: 'Multijogador', desc: 'Competição' },
                        { id: 'multiplayer-collaborative', title: 'Colaborativo', desc: 'Ajuda Mútua' }
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSettings(prev => ({ ...prev, mode: m.id as any }))}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            settings.mode === m.id 
                              ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-inner' 
                              : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          <span className="block text-xs font-black">{m.title}</span>
                          <span className="text-[9px] text-slate-400 font-bold block mt-0.5">{m.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-wider">
                        {settings.mode === 'individual' ? 'Nome do Participante' : 'Lista de Participantes'}
                      </label>
                      
                      {settings.mode !== 'individual' && (
                        <button
                          type="button"
                          onClick={addPlayerNameInput}
                          className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar
                        </button>
                      )}
                    </div>

                    <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                      {settings.mode === 'individual' ? (
                        <input
                          type="text"
                          value={setupPlayerNames[0] || ''}
                          onChange={(e) => handleUpdatePlayerName(0, e.target.value)}
                          placeholder="Nome do participante"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
                        />
                      ) : (
                        setupPlayerNames.map((name, idx) => (
                          <div key={idx} className="flex gap-2 items-center">
                            <span className="text-xs font-bold text-slate-400 w-5">#{idx + 1}</span>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => handleUpdatePlayerName(idx, e.target.value)}
                              placeholder={`Participante ${idx + 1}`}
                              className="flex-grow px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
                            />
                            {setupPlayerNames.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removePlayerNameInput(idx)}
                                className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">
                      Intensidade Inicial da Dor: <span className="text-indigo-600 font-black">{settings.startingPain}/10</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={settings.startingPain}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setSettings(prev => ({
                          ...prev,
                          startingPain: val,
                          character: { ...prev.character, initialPain: val }
                        }));
                      }}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1.5">
                      <span>0 (Sem dor)</span>
                      <span>8 (Padrão)</span>
                      <span>10 (Máxima)</span>
                    </div>

                    <div className="mt-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500">Usar dor relatada pelo paciente?</span>
                      <button
                        type="button"
                        onClick={() => {
                          const customInput = prompt("Digite a intensidade de dor relatada (0 a 10):", "8");
                          if (customInput !== null) {
                            const parsed = parseInt(customInput, 10);
                            if (!isNaN(parsed) && parsed >= 0 && parsed <= 10) {
                              setSettings(prev => ({
                                ...prev,
                                startingPain: parsed,
                                character: { ...prev.character, initialPain: parsed }
                              }));
                            }
                          }
                        }}
                        className="px-2.5 py-1 bg-white border border-slate-200 text-[10px] font-bold rounded hover:bg-slate-50 text-indigo-600"
                      >
                        Informar Dor Real
                      </button>
                    </div>
                  </div>

                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-5">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-2">
                      Selecione os Domínios de Educação ({settings.selectedDomains.length} selecionados)
                    </label>
                    <p className="text-[10px] text-slate-400 mb-2 font-medium">Cada domínio foca em tratar uma disfunção ou medo.</p>
                    
                    <div className="grid grid-cols-2 gap-2 max-h-[190px] overflow-y-auto pr-1">
                      {DOMAINS.map((dom) => {
                        const isSelected = settings.selectedDomains.includes(dom.id);
                        return (
                          <button
                            key={dom.id}
                            type="button"
                            onClick={() => toggleDomain(dom.id)}
                            className={`p-2.5 rounded-xl border text-left flex items-start gap-2 transition-all ${
                              isSelected 
                                ? 'border-slate-300 bg-slate-50/50' 
                                : 'border-slate-100 bg-white opacity-65'
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-white ${dom.color}`}>
                              {dom.id === 'aceitacao' ? <Check className="w-3.5 h-3.5" /> : 
                               dom.id === 'ansiedade' ? <BookOpen className="w-3.5 h-3.5" /> : 
                               dom.id === 'atitudes' ? <Layers className="w-3.5 h-3.5" /> :
                               dom.id === 'catastrofismo' ? <AlertCircle className="w-3.5 h-3.5" /> :
                               dom.id === 'cinesiofobia' ? <Sparkles className="w-3.5 h-3.5" /> :
                               <Trophy className="w-3.5 h-3.5" />}
                            </div>
                            <div className="min-w-0">
                              <span className="block text-[11px] font-extrabold text-slate-700 truncate">{dom.name}</span>
                              <span className="text-[9px] text-slate-400 font-semibold block truncate leading-tight">{dom.description}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.shuffleCards}
                        onChange={(e) => setSettings(prev => ({ ...prev, shuffleCards: e.target.checked }))}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-[11px] font-bold text-slate-600">Embaralhar cartas</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.textToSpeech}
                        onChange={(e) => setSettings(prev => ({ ...prev, textToSpeech: e.target.checked }))}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-[11px] font-bold text-slate-600">Leitura em voz alta</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.soundEnabled}
                        onChange={(e) => setSettings(prev => ({ ...prev, soundEnabled: e.target.checked }))}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-[11px] font-bold text-slate-600">Ativar sons retro</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.animationsEnabled}
                        onChange={(e) => setSettings(prev => ({ ...prev, animationsEnabled: e.target.checked }))}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="text-[11px] font-bold text-slate-600">Ativar animações</span>
                    </label>
                  </div>

                  <div className="text-[10px] text-slate-400 font-bold bg-slate-50 p-2.5 rounded-xl text-center">
                    Total de {getSelectedDomainsCount()} cartas disponíveis baseadas na seleção de domínios.
                  </div>

                </div>

              </div>

              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => setView('home')}
                  className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl"
                >
                  Voltar
                </button>

                <button
                  onClick={handleConfirmSetup}
                  className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-100"
                  id="btn-confirm-setup"
                >
                  Escolher Personagem <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* VIEW: INTRO-STORY */}
          {view === 'intro-story' && (
            <div className="max-w-4xl mx-auto px-6 py-2">
              <div className="mb-4">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded-full">
                  Passo 2 de 2
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Escolha do Personagem e Apresentação da História</h3>
                <p className="text-xs text-slate-500">Defina o paciente da história clínica. Você pode alterar seus dados e customizar o texto de apoio.</p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: 'alice', label: 'Dona Alice', desc: 'Dor Crônica Difusa', icon: "👩" },
                  { id: 'oscar', label: 'Sr. Oscar', desc: 'Dor Lombar Crônica', icon: "👨" },
                  { id: 'personalizado', label: 'Personalizado', desc: 'Criar do zero', icon: "✏️" }
                ].map((temp) => (
                  <button
                    key={temp.id}
                    type="button"
                    onClick={() => selectCharacterTemplate(temp.id as CharacterType)}
                    className={`p-3 rounded-2xl border-2 text-center transition-all ${
                      settings.character.type === temp.id 
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 font-extrabold shadow-sm' 
                        : 'border-slate-100 bg-white hover:border-slate-200 text-slate-600'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{temp.icon}</span>
                    <span className="text-xs block font-black leading-tight">{temp.label}</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5 font-bold leading-tight truncate">{temp.desc}</span>
                  </button>
                ))}
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm grid md:grid-cols-12 gap-6 mb-8">
                
                <div className="md:col-span-4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 pb-5 md:pb-0 md:pr-6 text-center">
                  <div className="relative mb-3">
                    <img 
                      src={settings.character.avatar} 
                      alt="Avatar" 
                      className="w-28 h-28 rounded-2xl object-cover border border-slate-200 shadow-xs" 
                    />
                    <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-1 rounded-full text-xs font-bold w-6 h-6 flex items-center justify-center">
                      ★
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded uppercase mb-3">
                    {settings.character.type === 'personalizado' ? 'Novo Paciente' : 'Template Ativo'}
                  </span>

                  {settings.character.type === 'personalizado' && (
                    <div className="w-full text-left mt-2">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">URL da Foto</label>
                      <input
                        type="text"
                        value={settings.character.avatar}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          character: { ...prev.character, avatar: e.target.value }
                        }))}
                        className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] focus:outline-none"
                        placeholder="Cole a URL da imagem"
                      />
                    </div>
                  )}
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Nome do Personagem</label>
                      <input
                        type="text"
                        value={settings.character.name}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          character: { ...prev.character, name: e.target.value }
                        }))}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                        placeholder="Ex: Dona Alice"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Tipo ou Localização da Dor</label>
                      <input
                        type="text"
                        value={settings.character.condition}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          character: { ...prev.character, condition: e.target.value }
                        }))}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                        placeholder="Ex: Dor Lombar Crônica"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-black text-slate-400 uppercase">Texto de Apresentação da História</label>
                      <span className="text-[9px] text-slate-400 font-bold">Editável para personalização clínica</span>
                    </div>
                    <textarea
                      value={settings.character.story}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        character: { ...prev.character, story: e.target.value }
                      }))}
                      rows={5}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      placeholder="Estruture a história inicial do paciente aqui..."
                    />
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => setView('setup')}
                  className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl"
                >
                  Voltar para Configuração
                </button>

                <button
                  onClick={handleStartGame}
                  className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-sm rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-100"
                  id="btn-confirm-and-play"
                >
                  Começar Partida <Play className="w-4 h-4 fill-white text-white" />
                </button>
              </div>

            </div>
          )}

          {/* VIEW: GAMEPLAY */}
          {view === 'game' && (
            <div className="max-w-7xl mx-auto px-4 flex flex-col gap-6">
              
              {/* TOP DOLORÔMETRO SCALE (Full Width) */}
              <div className="w-full">
                {(() => {
                  const playerLabelMap: { [key: number]: Player[] } = {};
                  
                  if (settings.mode === 'multiplayer-collaborative') {
                    const sharedPlayerObj: Player = {
                      id: 'collab-character',
                      name: settings.character.name,
                      avatar: settings.character.avatar,
                      color: 'bg-indigo-600',
                      painLevel: gameState.collaborativePainLevel,
                      correctCount: 0,
                      incorrectCount: 0,
                      history: []
                    };
                    playerLabelMap[gameState.collaborativePainLevel] = [sharedPlayerObj];
                  } else {
                    gameState.players.forEach(p => {
                      if (!playerLabelMap[p.painLevel]) {
                        playerLabelMap[p.painLevel] = [];
                      }
                      playerLabelMap[p.painLevel].push(p);
                    });
                  }

                  const activePain = settings.mode === 'multiplayer-collaborative' 
                    ? gameState.collaborativePainLevel 
                    : (gameState.players[gameState.currentPlayerIndex]?.painLevel ?? 8);

                  return renderPainScale(activePain, playerLabelMap);
                })()}
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                
                {/* COLUMN 1: ACTIVE PLAY CARD AREA (lg:col-span-7) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  
                  <div className="bg-slate-900 text-white p-5 rounded-3xl flex items-center justify-between border border-slate-800 shadow-md">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm text-center">
                          {gameState.players[gameState.currentPlayerIndex]?.name.charAt(0).toUpperCase()}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full ${PLAYER_STYLES[gameState.currentPlayerIndex % PLAYER_STYLES.length].bg} border-2 border-slate-900`} />
                      </div>
                      <div>
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-indigo-300">Sua Vez de Responder</span>
                        <h4 className="font-black text-base text-white tracking-tight leading-tight">
                          {gameState.players[gameState.currentPlayerIndex]?.name}
                        </h4>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Intensidade da Dor do Caso</span>
                      <span className="text-sm font-black text-indigo-400">
                        {settings.mode === 'multiplayer-collaborative' 
                          ? `Nível ${gameState.collaborativePainLevel}` 
                          : `Nível ${gameState.players[gameState.currentPlayerIndex]?.painLevel}`
                        } / 10
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm min-h-[360px] flex flex-col justify-between relative text-left">
                    <AnimatePresence mode="wait">
                      {!gameState.currentCard ? (
                        <motion.div 
                          key="draw"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex-grow flex flex-col items-center justify-center text-center py-6"
                        >
                          <div className="relative w-40 h-48 mb-6 group cursor-pointer" onClick={drawCard}>
                            <div className="absolute inset-0 bg-slate-200 rounded-xl transform rotate-[-4deg]" />
                            <div className="absolute inset-0 bg-indigo-100 rounded-xl transform rotate-[-2deg]" />
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-600 rounded-xl shadow-md flex flex-col justify-between p-4 text-white transition-transform group-hover:scale-102">
                              <BookOpen className="w-5 h-5 text-indigo-200" />
                              <div className="text-left">
                                <span className="text-[8px] tracking-widest uppercase font-black bg-white/25 px-1.5 py-0.5 rounded">DolorÔmetro</span>
                                <h4 className="font-extrabold text-sm tracking-tight mt-1">Baralho de Cartas</h4>
                              </div>
                            </div>
                          </div>

                          <h3 className="font-black text-slate-800 text-base mb-1">Monte de Cartas Clínicas</h3>
                          <p className="text-xs text-slate-500 mb-5 max-w-sm">
                            Retire a próxima carta para apresentar a afirmação sobre dor de forma integrada.
                          </p>

                          <button
                            onClick={drawCard}
                            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow shadow-indigo-100 flex items-center gap-1.5 transition-transform active:scale-95 mx-auto"
                            id="btn-draw-card-action"
                          >
                            Retirar Carta <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="active-drawn"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex-grow flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                              <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                                <span className="text-xs font-black tracking-wider text-slate-700 uppercase">
                                  {gameState.currentCard.category}
                                </span>
                              </div>

                              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-2.5 py-1 rounded-lg">
                                Impacto na dor: {gameState.currentCard.valor} {gameState.currentCard.valor === 1 ? 'ponto' : 'pontos'}
                              </span>
                            </div>

                            <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 md:p-8 text-center min-h-[110px] flex items-center justify-center">
                              <h3 className="text-base md:text-lg font-bold text-slate-800 leading-relaxed italic">
                                "{gameState.currentCard.afirmativa}"
                              </h3>
                            </div>

                            <div className="flex justify-center mt-2">
                              <button
                                onClick={() => speak(`Tema: ${gameState.currentCard?.category}. Afirmação: ${gameState.currentCard?.afirmativa}`, true)}
                                className="text-[10px] font-semibold text-indigo-600 hover:underline flex items-center gap-1"
                              >
                                🔊 Ler afirmação em voz alta
                              </button>
                            </div>
                          </div>

                          {!gameState.answered ? (
                            <div className="mt-5 space-y-4 border-t border-slate-50 pt-4 text-left">
                              {settings.mode === 'multiplayer-collaborative' && (
                                <div className="bg-indigo-50/40 p-3 rounded-xl border border-indigo-100 flex items-start gap-2 text-xs text-indigo-700">
                                  <MessageSquare className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                                  <div>
                                    <strong>Guia do Mediador:</strong> Permita que o grupo debata antes de tomar a decisão final. Você pode direcionar a resposta a uma pessoa específica ou solicitar uma decisão coletiva de Verdadeiro ou Falso.
                                  </div>
                                </div>
                              )}

                              <div>
                                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2 text-center">
                                  Registrar Resposta do Participante
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                  <button
                                    onClick={() => handleRegisterAnswerByMediator(true)}
                                    className="py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow shadow-emerald-100 transition-transform active:scale-95"
                                    id="btn-register-true"
                                  >
                                    <Check className="w-4 h-4 stroke-[3]" /> Verdadeiro
                                  </button>

                                  <button
                                    onClick={() => handleRegisterAnswerByMediator(false)}
                                    className="py-3 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow shadow-rose-100 transition-transform active:scale-95"
                                    id="btn-register-false"
                                  >
                                    <X className="w-4 h-4 stroke-[3]" /> Falso
                                  </button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <motion.div 
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="mt-4 border-t border-slate-100 pt-4 space-y-4 text-left"
                            >
                              <div className={`p-3.5 rounded-xl flex gap-3 border ${
                                gameState.isCorrect 
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                                  : 'bg-rose-50 border-rose-200 text-rose-800'
                              }`}>
                                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-white ${
                                  gameState.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
                                }`}>
                                  {gameState.isCorrect ? <Check className="w-4 h-4 stroke-[3]" /> : <X className="w-4 h-4 stroke-[3]" />}
                                </div>
                                <div className="text-xs">
                                  <h5 className="font-extrabold leading-tight">
                                    {gameState.isCorrect ? 'Resposta correta!' : 'Resposta incorreta!'}
                                  </h5>
                                  <p className="font-medium mt-0.5 leading-tight opacity-90">
                                    {gameState.isCorrect 
                                      ? `O DolorÔmetro do personagem diminui em ${gameState.currentCard.valor} ${gameState.currentCard.valor === 1 ? 'ponto' : 'pontos'}.` 
                                      : `O DolorÔmetro do personagem aumenta em ${gameState.currentCard.valor} ${gameState.currentCard.valor === 1 ? 'ponto' : 'pontos'}.`
                                    }
                                  </p>
                                </div>
                              </div>

                              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 relative">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">
                                    Gabarito: {gameState.currentCard.gabarito}
                                  </span>
                                </div>

                                <div className="flex justify-between items-center mt-3 border-t border-slate-200/50 pt-2 text-[9px] text-slate-400">
                                  <span>Dica clínica: Discuta crenças de medo-evitação antes de avançar.</span>
                                  <button
                                    onClick={() => speak(`Gabarito: ${gameState.currentCard?.gabarito}`, true)}
                                    className="text-indigo-600 hover:underline font-bold flex items-center gap-0.5"
                                  >
                                    🔊 Ouvir gabarito
                                  </button>
                                </div>
                              </div>

                              <button
                                onClick={handleContinueAfterDiscussion}
                                className="w-full py-3.5 bg-slate-900 hover:bg-black text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 shadow"
                                id="btn-next-action-mediator"
                              >
                                Continuar após a discussão <ChevronRight className="w-4 h-4" />
                              </button>
                            </motion.div>
                          )}

                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

                {/* COLUMN 2: CASE STORY AND PARTICIPANTS INFO (lg:col-span-5) */}
                <div className="lg:col-span-5 flex flex-col gap-6 text-left">
                  
                  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">História de {settings.character.name}</h4>
                    <div className="flex items-start gap-3">
                      <img 
                        src={settings.character.avatar} 
                        alt="Avatar" 
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-100" 
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] font-black text-slate-700 bg-slate-50 px-2 py-0.5 rounded">
                          {settings.character.condition}
                        </span>
                        <p className="text-xs text-slate-500 font-semibold mt-1">Idade: {settings.character.age} anos</p>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/50 text-[11px] text-slate-600 leading-relaxed font-semibold mt-3 italic">
                      "{settings.character.story}"
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Painel de Participantes</h4>
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                      {gameState.players.map((p, idx) => {
                        const isCurrent = idx === gameState.currentPlayerIndex;
                        return (
                          <div 
                            key={p.id}
                            className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                              isCurrent 
                                ? 'border-indigo-600 bg-indigo-50/20 shadow-xs' 
                                : 'border-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                                <span className="text-xs font-black text-slate-700">
                                  {p.name.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-800 truncate leading-tight">{p.name}</p>
                                <p className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5">
                                  {settings.mode === 'multiplayer-collaborative' ? 'Ajuda Coletiva' : `Dor: ${p.painLevel}/10`}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-[10px] shrink-0 font-bold">
                              <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                                ✓ {p.correctCount}
                              </span>
                              <span className="text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">
                                ✗ {p.incorrectCount}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-100 text-[10px] text-slate-400 font-semibold space-y-1">
                    <p className="text-slate-500 font-bold">OPÇÕES DA SESSÃO ATIVA:</p>
                    <p>• Leitura em voz alta: {settings.textToSpeech ? 'Habilitada' : 'Desabilitada'}</p>
                    <p>• Embaralhar cartas: {settings.shuffleCards ? 'Sim' : 'Não'}</p>
                    <p>• Efeitos sonoros: {preferences.soundEnabled ? 'Sim' : 'Não'}</p>
                    <p>• Dor Inicial do Caso: {settings.character.initialPain}/10</p>
                    <p className="text-indigo-600 font-bold mt-1">
                      Progresso de cartas: {gameState.usedCardIds.length} de {gameState.deck.length} utilizadas.
                    </p>
                  </div>

                  {!confirmEndGame ? (
                    <button
                      onClick={() => {
                        playSound('click');
                        setConfirmEndGame(true);
                      }}
                      className="w-full py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-rose-150 transition-colors"
                    >
                      <XCircle className="w-4 h-4 shrink-0" /> Encerrar partida
                    </button>
                  ) : (
                    <div className="bg-rose-50 border border-rose-150 p-3 rounded-xl flex flex-col gap-2 animate-fadeIn">
                      <p className="text-[10px] font-bold text-rose-800 text-center">
                        Tem certeza que deseja encerrar a partida? O progresso desta sessão será perdido.
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playSound('click');
                            setConfirmEndGame(false);
                          }}
                          className="py-1.5 bg-white hover:bg-slate-50 text-slate-700 font-bold text-[10px] rounded-lg border border-slate-200 transition-colors"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSound('click');
                            resetAllToHome();
                          }}
                          className="py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] rounded-lg transition-colors"
                        >
                          Sim, encerrar
                        </button>
                      </div>
                    </div>
                  )}

                </div>

              </div>

              {gameState.history.length > 0 && (
                <div className="mt-8 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xs text-left">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Histórico de Discussões Recentes</h4>
                  <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-2">
                    {gameState.history.map((log, index) => {
                      return (
                        <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs leading-tight">
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                            <strong className="text-slate-800 font-bold shrink-0">{log.playerName}:</strong>
                            <span className="text-slate-600 italic truncate pr-2">"{log.cardText}"</span>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase">
                              {log.category}
                            </span>

                            {log.isCorrect ? (
                              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                                Acertou (-dor)
                              </span>
                            ) : (
                              <span className="text-rose-700 font-bold bg-rose-50 px-2 py-0.5 rounded border border-rose-100">
                                Errou (+dor)
                              </span>
                            )}

                            <span className="text-[10px] font-black text-slate-500">
                              Dor: {log.oldPain} → {log.newPain}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* VIEW: RESULTS / SESSION SUMMARY */}
          {view === 'results' && (
            <div className="max-w-4xl mx-auto px-6 py-4">
              
              <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-lg text-center relative overflow-hidden">
                <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-indigo-200 rounded-full blur-[80px] opacity-20 pointer-events-none" />

                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center shadow shadow-indigo-100">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                </div>

                <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Sessão Concluída!</h2>
                <p className="text-sm text-slate-500 max-w-xl mx-auto mb-8 text-center font-semibold">
                  Todas as cartas dos domínios selecionados foram respondidas e os debates clínicos concluídos. Veja abaixo os resultados educativos desta sessão.
                </p>

                {/* Character Context Banner */}
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 mb-8 text-left max-w-2xl mx-auto">
                  <div className="flex items-center gap-3.5 mb-2">
                    <img 
                      src={settings.character.avatar} 
                      alt="Avatar" 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-xs shrink-0" 
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase">
                        {settings.character.condition}
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-800 mt-1">Caso Clínico: {settings.character.name} ({settings.character.age} anos)</h4>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal font-medium mt-1">
                    <strong className="text-slate-600">Histórico de queixa de dor:</strong> "{settings.character.story}"
                  </p>
                </div>

                {/* Results Analysis Panel based on Mode */}
                <div className="max-w-2xl mx-auto mb-8 text-left">
                  {(() => {
                    const initialPain = settings.character.initialPain;
                    
                    if (settings.mode === 'individual') {
                      const finalPain = gameState.players[0]?.painLevel ?? initialPain;
                      const hasReduced = finalPain < initialPain;
                      const hasEqual = finalPain === initialPain;

                      return (
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Dor Inicial</span>
                              <span className="text-3xl font-black text-slate-800">{initialPain}/10</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Dor Final</span>
                              <span className={`text-3xl font-black ${hasReduced ? 'text-emerald-600' : finalPain > initialPain ? 'text-rose-600' : 'text-slate-700'}`}>{finalPain}/10</span>
                            </div>
                          </div>

                          <div className={`p-5 rounded-2xl border ${
                            hasReduced 
                              ? 'bg-emerald-50/50 border-emerald-150 text-emerald-850' 
                              : hasEqual 
                                ? 'bg-slate-50 border-slate-200 text-slate-800' 
                                : 'bg-amber-50/50 border-amber-150 text-amber-900'
                          }`}>
                            <h4 className="font-black text-sm mb-1.5 uppercase tracking-tight">
                              {hasReduced 
                                ? '🎉 Vitória! Excelente resultado' 
                                : hasEqual 
                                  ? '🤝 Interessante! Dor Estabilizada' 
                                  : '⚠️ Atenção! Alarme de Dor Elevado'
                              }
                            </h4>
                            <p className="text-xs leading-relaxed font-semibold">
                              {hasReduced 
                                ? 'Vitória! A intensidade final do DolorÔmetro ficou menor do que a intensidade inicial. Isso indica que a sessão ajudou o personagem a reduzir seu quadro de dor de forma significativa.' 
                                : hasEqual 
                                  ? 'A intensidade final ficou igual à intensidade inicial. Algumas afirmações podem ser retomadas e discutidas com o grupo para fixar melhor os conceitos clínicos.' 
                                  : 'A intensidade final ficou maior do que a inicial. Vamos revisar alguns dos conceitos trabalhados? Lembre-se: compreender a dor é o primeiro passo para dessensibilizar o sistema nervoso.'
                              }
                            </p>
                          </div>
                        </div>
                      );
                    } else if (settings.mode === 'multiplayer-collaborative') {
                      const finalPain = gameState.collaborativePainLevel;
                      const hasReduced = finalPain < initialPain;
                      const hasEqual = finalPain === initialPain;

                      // Educational sums
                      const totalCorrect = gameState.players.reduce((sum, p) => sum + p.correctCount, 0);
                      const totalIncorrect = gameState.players.reduce((sum, p) => sum + p.incorrectCount, 0);

                      return (
                        <div className="space-y-6">
                          <div className="grid sm:grid-cols-3 gap-4">
                            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Dor Inicial Coletiva</span>
                              <span className="text-2xl font-black text-slate-800">{initialPain}/10</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Dor Final Coletiva</span>
                              <span className={`text-2xl font-black ${hasReduced ? 'text-emerald-600' : finalPain > initialPain ? 'text-rose-600' : 'text-slate-700'}`}>{finalPain}/10</span>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Diferença Final</span>
                              <span className={`text-2xl font-black ${hasReduced ? 'text-emerald-600' : finalPain > initialPain ? 'text-rose-600' : 'text-slate-500'}`}>
                                {finalPain - initialPain > 0 ? `+${finalPain - initialPain}` : finalPain - initialPain}
                              </span>
                            </div>
                          </div>

                          <div className={`p-5 rounded-2xl border ${
                            hasReduced 
                              ? 'bg-emerald-50/50 border-emerald-150 text-emerald-850' 
                              : hasEqual 
                                ? 'bg-slate-50 border-slate-200 text-slate-800' 
                                : 'bg-amber-50/50 border-amber-150 text-amber-900'
                          }`}>
                            <h4 className="font-black text-sm mb-1.5 uppercase tracking-tight">
                              {hasReduced 
                                ? '🎉 Vitória Coletiva! Excelente resultado' 
                                : hasEqual 
                                  ? '🤝 Interessante! Dor Coletiva Estabilizada' 
                                  : '⚠️ Atenção! Alarme de Dor Elevado'
                              }
                            </h4>
                            <p className="text-xs leading-relaxed font-semibold">
                              {hasReduced 
                                ? 'Vitória! A intensidade final do DolorÔmetro ficou menor do que a intensidade inicial. Isso indica que a sessão ajudou o personagem a reduzir seu quadro de dor de forma significativa.' 
                                : hasEqual 
                                  ? 'A intensidade final ficou igual à intensidade inicial. Algumas afirmações podem ser retomadas e discutidas com o grupo para fixar melhor os conceitos clínicos.' 
                                  : 'A intensidade final ficou maior do que a inicial. Vamos revisar alguns dos conceitos trabalhados? Lembre-se: compreender a dor é o primeiro passo para dessensibilizar o sistema nervoso.'
                              }
                            </p>
                          </div>

                          <div className="p-4 bg-white border border-slate-150 rounded-2xl flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-500 uppercase tracking-wider">Desempenho Geral do Grupo:</span>
                            <div className="flex gap-3">
                              <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                                ✓ {totalCorrect} acertos
                              </span>
                              <span className="text-rose-700 font-extrabold bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                                ✗ {totalIncorrect} erros
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    } else {
                      // mode === 'multiplayer-individual'
                      return (
                        <div className="space-y-6">
                          {/* Specific Mandatory Rule Note */}
                          <div className="p-4 bg-indigo-50 border border-indigo-150 rounded-2xl text-indigo-900 text-xs leading-relaxed font-semibold">
                            💡 <strong>Objetivo de Educação em Dor:</strong> "Não é necessário definir um único vencedor. Cada participante alcança o objetivo quando termina com um valor inferior ao seu valor inicial."
                          </div>

                          <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-xs">
                            <div className="bg-slate-50 px-4 py-3 border-b border-slate-150 text-slate-700 text-xs font-black uppercase tracking-wider grid grid-cols-12 gap-2">
                              <div className="col-span-4">Participante</div>
                              <div className="col-span-2 text-center">Inicial</div>
                              <div className="col-span-2 text-center">Final</div>
                              <div className="col-span-2 text-center">Diferença</div>
                              <div className="col-span-2 text-right">Acertos/Erros</div>
                            </div>

                            <div className="divide-y divide-slate-100">
                              {gameState.players.map((p) => {
                                const diff = p.painLevel - initialPain;
                                const hasReduced = p.painLevel < initialPain;

                                return (
                                  <div key={p.id} className="px-4 py-3.5 grid grid-cols-12 gap-2 text-xs items-center">
                                    <div className="col-span-4 flex items-center gap-2">
                                      <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600 shrink-0">
                                        {p.name.charAt(0).toUpperCase()}
                                      </div>
                                      <span className="font-extrabold text-slate-800 truncate">{p.name}</span>
                                    </div>

                                    <div className="col-span-2 text-center font-bold text-slate-500">
                                      {initialPain}/10
                                    </div>

                                    <div className="col-span-2 text-center font-black text-slate-700">
                                      {p.painLevel}/10
                                    </div>

                                    <div className="col-span-2 text-center">
                                      <span className={`px-2 py-0.5 rounded-md font-black text-[10px] ${
                                        diff < 0 
                                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                          : diff > 0 
                                            ? 'bg-rose-50 text-rose-700 border border-rose-100' 
                                            : 'bg-slate-50 text-slate-500 border border-slate-150'
                                      }`}>
                                        {diff > 0 ? `+${diff}` : diff}
                                      </span>
                                    </div>

                                    <div className="col-span-2 text-right font-extrabold text-[10px]">
                                      <span className="text-emerald-600">{p.correctCount}✓</span>
                                      <span className="text-slate-300 mx-1">/</span>
                                      <span className="text-rose-500">{p.incorrectCount}✗</span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    }
                  })()}
                </div>

                 {/* Interactive Action Row */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-2xl mx-auto mb-8">
                  <button
                    onClick={() => {
                      playSound('click');
                      setShowResultsRevision(!showResultsRevision);
                    }}
                    className={`px-4 py-3 border font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
                      showResultsRevision 
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Layers className="w-4 h-4 text-indigo-600 shrink-0" /> 
                    {showResultsRevision ? 'Ocultar Revisão' : 'Revisar respostas'}
                  </button>

                  <button
                    onClick={handlePrintEducationalSummary}
                    className="px-4 py-3 bg-white border border-indigo-200 hover:bg-indigo-50 text-indigo-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Printer className="w-4 h-4 text-indigo-600 shrink-0" /> Imprimir Resumo
                  </button>

                  <button
                    onClick={() => {
                      playSound('click');
                      const freshDeck = buildPlayDeck();
                      const restartedPlayers = gameState.players.map(p => ({
                        ...p,
                        painLevel: settings.character.initialPain,
                        correctCount: 0,
                        incorrectCount: 0,
                        history: []
                      }));

                      setGameState({
                        players: restartedPlayers,
                        currentPlayerIndex: 0,
                        currentCard: null,
                        answered: false,
                        selectedAnswer: null,
                        isCorrect: null,
                        usedCardIds: [],
                        deck: freshDeck,
                        winner: null,
                        history: [],
                        isEditingExplanation: false,
                        editedExplanation: '',
                        collaborativePainLevel: settings.character.initialPain
                      });
                      setShowResultsRevision(false);
                      setView('game');
                    }}
                    className="px-4 py-3 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" /> Jogar novamente
                  </button>

                  <button
                    onClick={() => {
                      playSound('click');
                      resetAllToHome();
                    }}
                    className="px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Home className="w-4 h-4 text-indigo-600 shrink-0" /> Voltar ao início
                  </button>
                </div>

                {/* Dynamic Answer Revision Log Box */}
                {showResultsRevision && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto text-left bg-slate-50 border border-slate-200 p-6 rounded-[2rem] space-y-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">Revisão Detalhada das Questões</h4>
                      <span className="text-[10px] text-slate-500 font-bold bg-slate-100 px-2 py-0.5 rounded">
                        {gameState.history.length} afirmações debatidas
                      </span>
                    </div>

                    <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                      {gameState.history.map((log, index) => {
                        const originalCard = QUESTIONS.find(q => q.afirmativa === log.cardText);
                        const domainInfo = DOMAINS.find(d => d.id === (originalCard?.dominio || log.category));

                        return (
                          <div key={index} className="p-4 bg-white border border-slate-150 rounded-2xl shadow-2xs">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className={`text-[9px] font-black uppercase tracking-wider text-white px-2 py-0.5 rounded ${domainInfo ? domainInfo.color : 'bg-indigo-600'}`}>
                                {domainInfo?.name || log.category}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
                                Respondido por: <strong className="text-slate-600">{log.playerName}</strong>
                              </span>
                              <span className={`text-[10px] font-black px-2 py-0.5 rounded ${
                                log.isCorrect 
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                  : 'bg-rose-50 text-rose-700 border border-rose-100'
                              }`}>
                                {log.isCorrect ? 'Acertou (-dor)' : 'Errou (+dor)'}
                              </span>
                            </div>

                            <p className="font-bold text-slate-800 text-sm leading-relaxed mb-2">
                              "{log.cardText}"
                            </p>

                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                              <p className="font-bold text-slate-700">
                                Gabarito: <span className="text-indigo-600 font-extrabold">{originalCard?.gabarito || 'Verdadeiro'}</span>
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

              </div>

            </div>
          )}

        </div>
      </main>

      <footer className={`py-4 px-6 text-center text-[10px] font-semibold tracking-wider uppercase transition-colors duration-200 border-t ${
        preferences.highContrast
          ? 'bg-black text-white border-yellow-400'
          : 'bg-white border-slate-100 text-slate-400'
      }`}>
        © 2026 DolorÔmetro — Desenvolvido pelo Pesquisa em Dor (www.pesquisaemdor.com.br)
      </footer>

    </div>
    </MotionConfig>
  );
};

export default App;
