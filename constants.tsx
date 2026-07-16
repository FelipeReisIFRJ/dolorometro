import React from 'react';
import { Character, Domain, Question, DomainId, Carta, CartaAnsiedade, CartaAtitudes, CartaCatastrofismo, CartaNeurofisiologia } from './types';
import { 
  UserCheck, 
  Brain, 
  Activity, 
  AlertTriangle, 
  Footprints, 
  BookOpen 
} from 'lucide-react';

export const CHARACTERS: Character[] = [
  {
    id: 'oscar',
    name: 'Sr. Oscar',
    age: 45,
    description: 'Homem de 45 anos com dor lombar crônica.',
    condition: 'Dor Lombar Crônica',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&auto=format&fit=crop&q=80',
    story: 'Este é o caso de Sr. Oscar, 45 anos. Ele sente uma dor lombar crônica e persistente há meses, o que o faz evitar se inclinar ou carregar pesos. Ele tem medo de prejudicar a coluna e quer entender se o movimento é seguro.',
    initialPain: 8
  },
  {
    id: 'alice',
    name: 'Dona Alice',
    age: 35,
    description: 'Mulher de 35 anos com dor crônica espalhada pelo corpo.',
    condition: 'Dor Crônica Difusa',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&auto=format&fit=crop&q=80',
    story: 'Este é o caso de Dona Alice, 35 anos. Ela está com uma dor muito intensa espalhada pelo corpo, inicialmente representada pelo valor 8. A dor está limitando suas atividades diárias e lazer, e ela apresenta muitas dúvidas sobre como retomar seus movimentos com segurança sem se machucar.',
    initialPain: 8
  },
  {
    id: 'roberto',
    name: 'Sr. Roberto',
    age: 62,
    description: 'Homem de 62 anos aprendendo a lidar com osteoartrite de joelho.',
    condition: 'Osteoartrite de Joelho',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&auto=format&fit=crop&q=80',
    story: 'Este é o caso de Sr. Roberto, 62 anos, que sofre de osteoartrite no joelho esquerdo. Ele teme que caminhar desgaste ainda mais sua articulação e precisa compreender o papel do movimento na lubrificação articular.',
    initialPain: 8
  },
  {
    id: 'teresa',
    name: 'Dona Teresa',
    age: 50,
    description: 'Mulher de 50 anos descobrindo formas ativas de tratar a fibromialgia.',
    condition: 'Fibromialgia',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&auto=format&fit=crop&q=80',
    story: 'Este é o caso de Dona Teresa, 50 anos, diagnosticada com fibromialgia. Ela convive com dores generalizadas e fadiga, sentindo-se constantemente incompreendida e ansiosa em relação ao futuro de sua saúde.',
    initialPain: 8
  }
];

export const DOMAINS: Domain[] = [
  {
    id: 'aceitacao',
    name: 'Aceitação',
    description: 'Sobre aceitar e conviver com a dor.',
    count: 9,
    color: 'bg-blue-500',
    icon: <UserCheck className="text-white w-6 h-6" />
  },
  {
    id: 'ansiedade',
    name: 'Ansiedade',
    description: 'Sobre sentimentos e humor.',
    count: 18,
    color: 'bg-purple-500',
    icon: <Brain className="text-white w-6 h-6" />
  },
  {
    id: 'atitudes',
    name: 'Atitudes',
    description: 'Como você reage e pensa sobre a dor.',
    count: 27,
    color: 'bg-green-500',
    icon: <Activity className="text-white w-6 h-6" />
  },
  {
    id: 'catastrofismo',
    name: 'Catastrofismo',
    description: 'Pensamentos negativos e exagerados.',
    count: 18,
    color: 'bg-yellow-500',
    icon: <AlertTriangle className="text-white w-6 h-6" />
  },
  {
    id: 'cinesiofobia',
    name: 'Cinesiofobia',
    description: 'O medo de se movimentar por causa da dor.',
    count: 8,
    color: 'bg-red-500',
    icon: <Footprints className="text-white w-6 h-6" />
  },
  {
    id: 'conhecimento',
    name: 'Conhecimento',
    description: 'O que a ciência diz sobre a dor.',
    count: 36,
    color: 'bg-indigo-500',
    icon: <BookOpen className="text-white w-6 h-6" />
  }
];

export const cartasAceitacao: readonly Carta[] = [
  {
    id: "aceitacao-01",
    dominio: "Aceitação",
    afirmativa: "Uma pessoa com dor poderia retomar a vida aos poucos.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "aceitacao-02",
    dominio: "Aceitação",
    afirmativa: "É possível ter uma vida boa apesar da dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "aceitacao-03",
    dominio: "Aceitação",
    afirmativa: "É normal ter dias com mais dor e outros com menos dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "aceitacao-04",
    dominio: "Aceitação",
    afirmativa: "Uma pessoa com dor só seria feliz se a dor desaparecesse.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "aceitacao-05",
    dominio: "Aceitação",
    afirmativa: "Uma pessoa pode viver bem mesmo com dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "aceitacao-06",
    dominio: "Aceitação",
    afirmativa: "O primeiro passo para melhorar é aceitar que a dor está presente na vida.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "aceitacao-07",
    dominio: "Aceitação",
    afirmativa: "A melhor maneira é não aceitar essa dor.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "aceitacao-08",
    dominio: "Aceitação",
    afirmativa: "É importante ter outros objetivos na vida além de controlar a dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "aceitacao-09",
    dominio: "Aceitação",
    afirmativa: "Uma pessoa com dor ainda pode cuidar dos seus afazeres do dia a dia.",
    gabarito: "Verdadeiro",
    valor: 1
  }
] as const;

export function obterCartasDeAceitacao(): Carta[] {
  return cartasAceitacao.map((carta) => ({ ...carta }));
}

export function validarCartasAceitacao(cartas: readonly Carta[]): boolean {
  const ids = new Set(cartas.map((carta) => carta.id));

  return (
    cartas.length === 9 &&
    ids.size === 9 &&
    cartas.every(
      (carta) =>
        carta.dominio === "Aceitação" &&
        (carta.valor === 1 || carta.valor === 2) &&
        (carta.gabarito === "Verdadeiro" ||
          carta.gabarito === "Falso") &&
        carta.afirmativa.trim().length > 0
    )
  );
}

export const cartasAnsiedade: readonly CartaAnsiedade[] = [
  {
    id: "ansiedade-01",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa que se sente triste o tempo todo pode aumentar a sua dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "ansiedade-02",
    dominio: "Ansiedade",
    afirmativa: "Tentar melhorar o humor pode ajudar a diminuir a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "ansiedade-03",
    dominio: "Ansiedade",
    afirmativa: "A dificuldade de começar algo é um sinal que as coisas não vão bem.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "ansiedade-04",
    dominio: "Ansiedade",
    afirmativa: "A dor deve ser sempre a maior preocupação da vida da pessoa com dor crônica.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-05",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor deve procurar fazer as coisas que ainda gosta.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "ansiedade-06",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor já não pode gostar das coisas como antes.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "ansiedade-07",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor deve se sentir culpada pela dor que está sentindo.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-08",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor deve tentar ficar ativa mesmo quando estiver desanimada.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "ansiedade-09",
    dominio: "Ansiedade",
    afirmativa: "O que acontece com uma pessoa que sente dor é uma punição.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "ansiedade-10",
    dominio: "Ansiedade",
    afirmativa: "É normal uma pessoa com dor estar sempre desanimada com tudo.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-11",
    dominio: "Ansiedade",
    afirmativa: "Os sentimentos podem influenciar a dor e o sono.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "ansiedade-12",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor deve se sentir desapontada com ela mesma.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-13",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor se sente pior que as outras pessoas.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-14",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor não deve se sentir pior que as outras pessoas.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "ansiedade-15",
    dominio: "Ansiedade",
    afirmativa: "Nem tudo que acontece na vida de uma pessoa com dor é ruim.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "ansiedade-16",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor crônica se irrita por qualquer motivo.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "ansiedade-17",
    dominio: "Ansiedade",
    afirmativa: "Uma pessoa com dor já não gosta de estar com outras pessoas.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "ansiedade-18",
    dominio: "Ansiedade",
    afirmativa: "Exercícios de relaxamento podem ajudar a melhorar a ansiedade.",
    gabarito: "Verdadeiro",
    valor: 1
  }
] as const;

export function obterCartasDeAnsiedade(): CartaAnsiedade[] {
  return cartasAnsiedade.map((carta) => ({ ...carta }));
}

export function validarCartasAnsiedade(cartas: readonly CartaAnsiedade[]): boolean {
  const ids = new Set(cartas.map((carta) => carta.id));

  return (
    cartas.length === 18 &&
    ids.size === 18 &&
    cartas.every(
      (carta) =>
        carta.dominio === "Ansiedade" &&
        (carta.valor === 1 || carta.valor === 2) &&
        (carta.gabarito === "Verdadeiro" ||
          carta.gabarito === "Falso") &&
        carta.afirmativa.trim().length > 0
    )
  );
}

export const cartasAtitudes: readonly CartaAtitudes[] = [
  {
    id: "atitudes-01",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor consegue influenciar a intensidade da dor que sente.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-02",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor sempre terá que tomar medicamentos para aliviar a dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-03",
    dominio: "Atitudes",
    afirmativa:
      "A família deve tratar melhor a pessoa sempre que ela reclamar de dor.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "atitudes-04",
    dominio: "Atitudes",
    afirmativa:
      "O maior alívio da dor será sempre com o uso de medicamentos.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-05",
    dominio: "Atitudes",
    afirmativa:
      "A ansiedade pode aumentar a intensidade da dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-06",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor deve buscar a completa eliminação da dor.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "atitudes-07",
    dominio: "Atitudes",
    afirmativa:
      "Aqueles que amam devem fazer tudo pela pessoa quando ela sentir dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-08",
    dominio: "Atitudes",
    afirmativa:
      "Situações de estresse podem aumentar a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "atitudes-09",
    dominio: "Atitudes",
    afirmativa:
      "Exercício e movimento são indicados para as pessoas com dor crônica.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-10",
    dominio: "Atitudes",
    afirmativa:
      "Concentrando-se ou relaxando-se é possível diminuir a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "atitudes-11",
    dominio: "Atitudes",
    afirmativa:
      "Remédios são os melhores tratamentos para dor crônica.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "atitudes-12",
    dominio: "Atitudes",
    afirmativa:
      "A família cuidar melhor da pessoa que sofre com dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-13",
    dominio: "Atitudes",
    afirmativa:
      "Sentimentos de tristeza e depressão podem aumentar a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "atitudes-14",
    dominio: "Atitudes",
    afirmativa:
      "Se uma pessoa com dor crônica se exercitar, a dor vai piorar ainda mais.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-15",
    dominio: "Atitudes",
    afirmativa:
      "É possível controlar a dor mudando a forma de pensar.",
    gabarito: "Verdadeiro",
    valor: 3
  },
  {
    id: "atitudes-16",
    dominio: "Atitudes",
    afirmativa:
      "A dor crônica significa ter algo errado no corpo que impede o movimento.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-17",
    dominio: "Atitudes",
    afirmativa:
      "É possível aprender a controlar a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "atitudes-18",
    dominio: "Atitudes",
    afirmativa:
      "É possível aprender a lidar com a dor mudando o comportamento.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-19",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor crônica não pode ter uma vida ativa.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "atitudes-20",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor crônica só irá melhorar com a cura da dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-21",
    dominio: "Atitudes",
    afirmativa:
      "Há uma forte ligação entre as emoções e a intensidade da dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-22",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor crônica pode fazer quase tudo, basta algumas adaptações.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-23",
    dominio: "Atitudes",
    afirmativa:
      "Se uma pessoa com dor crônica fizer exercícios, a dor continuará a piorar.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "atitudes-24",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor crônica não tem mais nada a fazer para melhorar a dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "atitudes-25",
    dominio: "Atitudes",
    afirmativa:
      "Uma pessoa com dor crônica que dorme mal ajuda a manter seu quadro de dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "atitudes-26",
    dominio: "Atitudes",
    afirmativa:
      "Dormir bem e fazer exercícios podem ajudar a diminuir a dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "atitudes-27",
    dominio: "Atitudes",
    afirmativa:
      "Mesmo com dor, deve-se procurar retomar as atividades do dia a dia.",
    gabarito: "Verdadeiro",
    valor: 1
  }
] as const;

export function obterCartasDeAtitudes(): CartaAtitudes[] {
  return cartasAtitudes.map((carta) => ({ ...carta }));
}

export function validarCartasAtitudes(
  cartas: readonly CartaAtitudes[]
): boolean {
  const ids = new Set(cartas.map((carta) => carta.id));

  return (
    cartas.length === 27 &&
    ids.size === 27 &&
    cartas.every(
      (carta) =>
        carta.dominio === "Atitudes" &&
        [1, 2, 3].includes(carta.valor) &&
        ["Verdadeiro", "Falso"].includes(carta.gabarito) &&
        carta.afirmativa.trim().length > 0
    )
  );
}

export const cartasCatastrofismo: readonly CartaCatastrofismo[] = [
  {
    id: "catastrofismo-01",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma pessoa com dor deve se preocupar o tempo todo com a sua dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-02",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma pessoa com dor deve evitar ficar pensando o tempo todo na dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "catastrofismo-03",
    dominio: "Catastrofismo",
    afirmativa:
      "A dor faz com que a pessoa não possa seguir adiante.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-04",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma pessoa com dor crônica pode fazer muitas coisas.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "catastrofismo-05",
    dominio: "Catastrofismo",
    afirmativa:
      "A dor crônica sempre é terrível e nunca vai melhorar.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "catastrofismo-06",
    dominio: "Catastrofismo",
    afirmativa:
      "É possível que a pessoa se sinta melhor mesmo com dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "catastrofismo-07",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma pessoa com dor crônica sabe que a dor sempre vai piorar.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-08",
    dominio: "Catastrofismo",
    afirmativa:
      "Ter novos episódios de dor ao longo da vida pode ser normal.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "catastrofismo-09",
    dominio: "Catastrofismo",
    afirmativa:
      "O maior desejo de uma pessoa com dor deve ser que a dor desapareça.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "catastrofismo-10",
    dominio: "Catastrofismo",
    afirmativa:
      "É possível aprender a lidar com a dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "catastrofismo-11",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma pessoa com dor crônica deve ficar pensando o tempo todo na dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-12",
    dominio: "Catastrofismo",
    afirmativa:
      "Só porque a dor dura muito tempo não significa que ela é a pior de todas.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "catastrofismo-13",
    dominio: "Catastrofismo",
    afirmativa:
      "A dor crônica dura muito tempo e vai cada vez piorar mais.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "catastrofismo-14",
    dominio: "Catastrofismo",
    afirmativa:
      "É normal que em alguns dias a dor possa estar mais forte e em outros mais fraca.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "catastrofismo-15",
    dominio: "Catastrofismo",
    afirmativa:
      "Uma dor que dura por muito tempo é muito grave.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-16",
    dominio: "Catastrofismo",
    afirmativa:
      "Nem sempre ter dor todos os dias significa que a dor é grave.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "catastrofismo-17",
    dominio: "Catastrofismo",
    afirmativa:
      "Não há nada para fazer para diminuir a dor.",
    gabarito: "Falso",
    valor: 1
  },
  {
    id: "catastrofismo-18",
    dominio: "Catastrofismo",
    afirmativa:
      "Ainda é possível fazer muitas coisas para diminuir a dor.",
    gabarito: "Verdadeiro",
    valor: 1
  }
] as const;

export function obterCartasDeCatastrofismo(): CartaCatastrofismo[] {
  return cartasCatastrofismo.map((carta) => ({ ...carta }));
}

export function validarCartasCatastrofismo(
  cartas: readonly CartaCatastrofismo[]
): boolean {
  const ids = new Set(cartas.map((carta) => carta.id));

  return (
    cartas.length === 18 &&
    ids.size === 18 &&
    cartas.every(
      (carta) =>
        carta.dominio === "Catastrofismo" &&
        (carta.valor === 1 || carta.valor === 2) &&
        (carta.gabarito === "Verdadeiro" ||
          carta.gabarito === "Falso") &&
        carta.afirmativa.trim().length > 0
    )
  );
}

export const cartasNeurofisiologia: readonly CartaNeurofisiologia[] = [
  {
    id: "neurofisiologia-01",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A dor é uma forma de proteção produzida pelo organismo.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "neurofisiologia-02",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A dor é produzida somente no local do corpo onde ela é sentida.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "neurofisiologia-03",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O cérebro participa da experiência de dor.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "neurofisiologia-04",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Sentir dor significa sempre que existe uma lesão no corpo.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-05",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Os nervos enviam informações de possível perigo ao cérebro.",
    gabarito: "Verdadeiro",
    valor: 1
  },
  {
    id: "neurofisiologia-06",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Os nervos possuem pequenos sensores que detectam mudanças nos tecidos.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-07",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Os sensores do corpo enviam dor diretamente ao cérebro.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-08",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Os sensores do corpo podem detectar pressão, temperatura e substâncias químicas.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-09",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Toda mensagem de perigo que chega ao cérebro produz dor.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-10",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O cérebro avalia várias informações antes de produzir dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-11",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A intensidade da dor sempre mostra o tamanho da lesão.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-12",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Uma lesão pequena pode causar muita dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-13",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Uma pessoa pode ter alterações em exames de imagem sem sentir dor.",
    gabarito: "Verdadeiro",
    valor: 3
  },
  {
    id: "neurofisiologia-14",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Quando um tecido cicatriza, a dor obrigatoriamente desaparece.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-15",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A dor pode continuar mesmo depois que os tecidos já cicatrizaram.",
    gabarito: "Verdadeiro",
    valor: 3
  },
  {
    id: "neurofisiologia-16",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Na dor persistente, o sistema de proteção pode ficar mais sensível.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-17",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Um sistema nervoso sensível significa necessariamente que o corpo está mais lesionado.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-18",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Quando o sistema de alarme está sensível, movimentos leves podem provocar dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-19",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Sentir dor durante um movimento significa sempre que esse movimento está causando dano.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-20",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A medula espinhal pode aumentar ou diminuir as mensagens de perigo.",
    gabarito: "Verdadeiro",
    valor: 3
  },
  {
    id: "neurofisiologia-21",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O cérebro recebe informações somente do local dolorido.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "neurofisiologia-22",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Experiências anteriores podem influenciar a maneira como a dor é percebida.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-23",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O ambiente onde a pessoa está pode influenciar a experiência de dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-24",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Medo, preocupação e sensação de ameaça podem aumentar a proteção do organismo.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-25",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Quando a pessoa se sente segura, o sistema de proteção pode ficar menos ativado.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-26",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Pensar sobre a dor não tem nenhuma influência sobre a experiência dolorosa.",
    gabarito: "Falso",
    valor: 2
  },
  {
    id: "neurofisiologia-27",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A atenção dada à dor pode modificar a intensidade percebida.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-28",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O cérebro não consegue mudar depois da vida adulta.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-29",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O sistema nervoso pode aprender a ficar mais sensível.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-30",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "O sistema nervoso também pode aprender novas respostas de segurança.",
    gabarito: "Verdadeiro",
    valor: 3
  },
  {
    id: "neurofisiologia-31",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Movimentos graduais podem ajudar o sistema de proteção a se sentir mais seguro.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-32",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Para reduzir a sensibilidade do sistema nervoso, é necessário evitar qualquer movimento que cause desconforto.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-33",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Fazer atividades aos poucos pode ajudar o cérebro a perceber que o movimento é seguro.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-34",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Sono, estresse e emoções podem influenciar o funcionamento do sistema de dor.",
    gabarito: "Verdadeiro",
    valor: 2
  },
  {
    id: "neurofisiologia-35",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "A dor persistente envolve apenas os músculos e as articulações.",
    gabarito: "Falso",
    valor: 3
  },
  {
    id: "neurofisiologia-36",
    dominio: "Neurofisiologia da dor",
    afirmativa:
      "Compreender como a dor funciona pode diminuir o medo e ajudar na retomada das atividades.",
    gabarito: "Verdadeiro",
    valor: 3
  }
] as const;

export function obterCartasDeNeurofisiologia(): CartaNeurofisiologia[] {
  return cartasNeurofisiologia.map((carta) => ({ ...carta }));
}

export function validarCartasNeurofisiologia(
  cartas: readonly CartaNeurofisiologia[]
): boolean {
  const ids = new Set(cartas.map((carta) => carta.id));

  return (
    cartas.length === 36 &&
    ids.size === 36 &&
    cartas.every(
      (carta) =>
        carta.dominio === "Neurofisiologia da dor" &&
        [1, 2, 3].includes(carta.valor) &&
        ["Verdadeiro", "Falso"].includes(carta.gabarito) &&
        carta.afirmativa.trim().length > 0
    )
  );
}

export const QUESTIONS: Question[] = [
  // ACEITAÇÃO (9 mapped cards)
  ...cartasAceitacao.map((c, idx) => ({
    id: c.id,
    dominio: 'aceitacao' as any,
    afirmativa: c.afirmativa,
    gabarito: c.gabarito,
    valor: c.valor,
    explicacaoEducativa: 'Aceitar a dor não significa resignação, mas sim focar em ações que promovem bem-estar e restauram a autonomia.',
    ativa: true,
    ordemOpcional: idx + 1
  })),

  // ANSIEDADE (18 mapped cards)
  ...cartasAnsiedade.map((c, idx) => ({
    id: c.id,
    dominio: 'ansiedade' as any,
    afirmativa: c.afirmativa,
    gabarito: c.gabarito,
    valor: c.valor,
    explicacaoEducativa: 'Os sentimentos, humor, ansiedade e estresse emocional influenciam diretamente a nossa percepção da dor e como o cérebro processa os sinais dolorosos.',
    ativa: true,
    ordemOpcional: idx + 1
  })),

  // ATITUDES (27 mapped cards)
  ...cartasAtitudes.map((c, idx) => ({
    id: c.id,
    dominio: 'atitudes' as any,
    afirmativa: c.afirmativa,
    gabarito: c.gabarito,
    valor: c.valor,
    explicacaoEducativa: 'Como reagimos e pensamos sobre a dor influencia diretamente as nossas atitudes, comportamentos e a nossa capacidade de reabilitação e bem-estar.',
    ativa: true,
    ordemOpcional: idx + 1
  })),

  // CATASTROFIZAÇÃO (18 mapped cards)
  ...cartasCatastrofismo.map((c, idx) => ({
    id: c.id,
    dominio: 'catastrofismo' as any,
    afirmativa: c.afirmativa,
    gabarito: c.gabarito,
    valor: c.valor,
    explicacaoEducativa: 'Pensamentos negativos, catastróficos ou exagerados sobre a dor aumentam a ansiedade e ativam áreas cerebrais que amplificam os sinais de dor.',
    ativa: true,
    ordemOpcional: idx + 1
  })),

  // CINESIOFOBIA (8 Questions)
  { 
    id: 'ci1', 
    dominio: 'cinesiofobia', 
    afirmativa: 'Sentir dor durante um exercício significa necessariamente que estou rasgando meus tecidos.', 
    gabarito: 'Falso', 
    valor: 2, 
    explicacaoEducativa: 'Em quem tem dor crônica, o sistema de alarme corporal dispara muito antes de qualquer limite seguro de estresse tecidual ser atingido.',
    referenciaOpcional: 'Nijs et al., 2012',
    ativa: true,
    ordemOpcional: 1
  },
  { 
    id: 'ci2', 
    dominio: 'cinesiofobia', 
    afirmativa: 'O movimento gradual e dosado é o melhor lubrificante e fortalecedor do corpo.', 
    gabarito: 'Verdadeiro', 
    valor: 1, 
    explicacaoEducativa: 'O movimento estimula o líquido sinovial nas articulações, nutre as cartilagens e ensina segurança ao sistema nervoso.',
    referenciaOpcional: 'Booth et al., 2017',
    ativa: true,
    ordemOpcional: 2
  },
  { 
    id: 'ci3', 
    dominio: 'cinesiofobia', 
    afirmativa: 'Tenho medo de me inclinar porque minhas costas vão travar para sempre.', 
    gabarito: 'Falso', 
    valor: 2, 
    explicacaoEducativa: 'A coluna humana é uma estrutura robusta e flexível. O medo de se mover causa tensão muscular reflexa que simula um travamento.',
    referenciaOpcional: 'O\'Sullivan et al., 2014',
    ativa: true,
    ordemOpcional: 3
  },
  { 
    id: 'ci4', 
    dominio: 'cinesiofobia', 
    afirmativa: 'O cérebro pode gerar dor para me proteger, mesmo quando o tecido original já cicatrizou.', 
    gabarito: 'Verdadeiro', 
    valor: 1, 
    explicacaoEducativa: 'Cicatrizes físicas completam-se em poucas semanas ou meses. A dor persistente é um problema de sensibilidade de condução neural.',
    referenciaOpcional: 'Moseley, 2007',
    ativa: true,
    ordemOpcional: 4
  },
  { 
    id: 'ci5', 
    dominio: 'cinesiofobia', 
    afirmativa: 'Devo esperar a dor sumir cem por cento para iniciar qualquer movimento ou caminhada.', 
    gabarito: 'Falso', 
    valor: 2, 
    explicacaoEducativa: 'Esperar a dor sumir gera descondicionamento físico grave e atrofia muscular, piorando o prognóstico a longo prazo.',
    referenciaOpcional: 'Waddell, 2004',
    ativa: true,
    ordemOpcional: 5
  },
  { 
    id: 'ci6', 
    dominio: 'cinesiofobia', 
    afirmativa: 'O repouso absoluto é prejudicial para a grande maioria das dores crônicas.', 
    gabarito: 'Verdadeiro', 
    valor: 1, 
    explicacaoEducativa: 'As evidências científicas modernas condenam o repouso absoluto para dor crônica, recomendando a exposição gradual ao movimento.',
    referenciaOpcional: 'Dahm et al., 2010',
    ativa: true,
    ordemOpcional: 6
  },
  { 
    id: 'ci7', 
    dominio: 'cinesiofobia', 
    afirmativa: 'Dobrar a coluna lombar é um movimento proibido e perigoso para a saúde humana.', 
    gabarito: 'Falso', 
    valor: 2, 
    explicacaoEducativa: 'A coluna foi anatomicamente desenhada para flexionar e estender. Fortalecer esse movimento de forma gradual protege a coluna.',
    referenciaOpcional: 'Saraceni et al., 2020',
    ativa: true,
    ordemOpcional: 7
  },
  { 
    id: 'ci8', 
    dominio: 'cinesiofobia', 
    afirmativa: 'O medo de se movimentar causa mais limitações físicas do que a própria dor física em si.', 
    gabarito: 'Verdadeiro', 
    valor: 1, 
    explicacaoEducativa: 'A cinesiofobia gera evitação, diminuindo a força e a mobilidade, limitando a independência muito mais que a dor original.',
    referenciaOpcional: 'Vlaeyen & Linton, 2000',
    ativa: true,
    ordemOpcional: 8
  },

  // CONHECIMENTO (36 mapped cards)
  ...cartasNeurofisiologia.map((c, idx) => ({
    id: c.id,
    dominio: 'conhecimento' as any,
    afirmativa: c.afirmativa,
    gabarito: c.gabarito,
    valor: c.valor,
    explicacaoEducativa: 'Entender a neurofisiologia e a biologia da dor é o primeiro passo para reeducar o sistema nervoso, diminuir a sensação de ameaça e restaurar a confiança no corpo.',
    ativa: true,
    ordemOpcional: idx + 1
  }))
];
