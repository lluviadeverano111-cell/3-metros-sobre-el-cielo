import p5BabiFierceImg from '../assets/images/p5_char_babi_fierce.jpg';
import p5BabiPoolImg from '../assets/images/p5_char_babi_pool.jpg';
import p5BabiRoadImg from '../assets/images/p5_char_babi_road.jpg';
import p5BenchFriendsImg from '../assets/images/p5_char_bench_friends.jpg';
import p5DanielaBabiImg from '../assets/images/p5_char_daniela_babi.jpg';
import p5HacheMaraImg from '../assets/images/p5_char_hache_mara.jpg';
import p5RafaelaImg from '../assets/images/p5_char_rafaela.jpg';
import q1Img from '../assets/images/p6_q1_hache_trial.jpg';
import q2Img from '../assets/images/p6_q2_gang_night.jpg';
import q3Img from '../assets/images/p6_q3_hache_street.jpg';
import q4Img from '../assets/images/p6_q4_friends_group.jpg';
import q5Img from '../assets/images/p6_q5_babi_party.jpg';
import q6Img from '../assets/images/p6_q6_bridge_challenge.jpg';
import q7Img from '../assets/images/p6_q7_school_age.jpg';
import q8Img from '../assets/images/p6_q8_film_opening.jpg';
import q9Img from '../assets/images/p6_q9_cliche_melodrama.jpg';

export interface PageSixQuestion {
  id: number;
  number: string;
  question: string;
  image: string;
  alt: string;
  starters: readonly string[];
  modelAnswer: string;
}

export const PAGE_SIX_QUESTIONS: readonly PageSixQuestion[] = [
  {
    id: 1,
    number: '01',
    question: '¿Cómo empieza la película?',
    image: q8Img,
    alt: 'Fotograma de Hache saliendo del juzgado acompañado por su abogado y su padre',
    starters: [
      'La película empieza con...',
      'Al principio vemos a Hache en...',
    ],
    modelAnswer:
      'La película empieza con un juicio contra Hache por una agresión. El juez le impone una condena y le advierte que, si vuelve a cometer otro delito, irá directamente a prisión; después lo vemos salir del edificio y subir a su moto.',
  },
  {
    id: 2,
    number: '02',
    question:
      '¿Crees que los polos opuestos se atraen de verdad o que las diferencias de clase y educación acaban pesando más?',
    image: p5BabiRoadImg,
    alt: 'Fotograma de Babi y Hache hablando de noche junto a la carretera',
    starters: [
      'Al principio las diferencias pueden resultar emocionantes, pero...',
      'En mi experiencia, una pareja funciona mejor cuando...',
    ],
    modelAnswer:
      'Al principio los polos opuestos despiertan mucha curiosidad y atracción porque cada uno descubre un mundo distinto. Sin embargo, a largo plazo es difícil convivir si no se comparten valores básicos como el respeto y la calma.',
  },
  {
    id: 3,
    number: '03',
    question: '¿Hasta qué punto te parece equilibrado el protagonista?',
    image: q1Img,
    alt: 'Fotograma de Hache durante el juicio al comienzo de la película',
    starters: [
      'En mi opinión, Hache parece...',
      'Por un lado..., pero por otro lado...',
    ],
    modelAnswer:
      'Al principio no parece muy equilibrado, porque reacciona con rabia, se mete en peleas y busca siempre el peligro. Sin embargo, también se nota que arrastra un problema personal que explica parte de su carácter impulsivo.',
  },
  {
    id: 4,
    number: '04',
    question:
      '¿Qué papel juega la amistad de Katina y Pollo en comparación con la relación de Babi y Hache?',
    image: p5BenchFriendsImg,
    alt: 'Fotograma de Katina y Pollo hablando en un banco del parque con tono desenfadado',
    starters: [
      'Mientras que Babi y Hache viven todo con mucha tensión...',
      'Creo que Katina y Pollo aportan a la historia...',
    ],
    modelAnswer:
      'Katina y Pollo representan una relación más ligera, divertida y directa: se provocan con humor, se dicen las cosas sin miedo y aportan frescura frente al drama constante de Babi y Hache.',
  },
  {
    id: 5,
    number: '05',
    question: '¿Qué edad tienen los protagonistas?',
    image: q7Img,
    alt: 'Fotograma de Babi y Katina con uniforme escolar en clase',
    starters: [
      'Por el uniforme y el ambiente escolar, creo que tienen...',
      'Seguramente están terminando...',
    ],
    modelAnswer:
      'Los protagonistas son adolescentes de unos diecisiete o dieciocho años: Babi todavía va al instituto con uniforme escolar y Hache tiene alrededor de dieciocho o diecinueve años.',
  },
  {
    id: 6,
    number: '06',
    question:
      '¿Por qué crees que la madre de Babi insiste tanto en controlar con quién se junta su hija? ¿La entiendes o te parece excesiva?',
    image: p5RafaelaImg,
    alt: 'Fotograma de Rafaela, la madre de Babi, hablando con seriedad sobre las amistades de su hija',
    starters: [
      'Entiendo su preocupación como madre porque..., pero...',
      'Me parece que prohibir algo a un adolescente suele provocar...',
    ],
    modelAnswer:
      'Es comprensible que una madre tenga miedo al ver a su hija con un chico violento y problemático. Sin embargo, intentar controlarlo todo con prohibiciones y obsesión por el qué dirán suele generar justo el efecto contrario: más rebeldía.',
  },
  {
    id: 7,
    number: '07',
    question:
      '¿Por qué el protagonista y su grupo de amigos entran en la fiesta?',
    image: q4Img,
    alt: 'Fotograma de Pollo y el grupo de amigos de Hache antes de ir a la fiesta',
    starters: [
      'Entran en la fiesta porque...',
      'Además, quieren demostrar que...',
    ],
    modelAnswer:
      'Pollo les cuenta que hay una fiesta privada en la zona alta y entran sin invitación por pura provocación, aburrimiento y ganas de desafiar las normas de una fiesta de pijos, haciéndose pasar incluso por el hermano de Alicia y sus amigos.',
  },
  {
    id: 8,
    number: '08',
    question:
      '¿Dónde está el límite entre una broma pesada y una falta de respeto, como cuando Hache tira a Babi a la piscina?',
    image: p5BabiPoolImg,
    alt: 'Fotograma de Babi tras la tensión junto a la piscina durante la fiesta',
    starters: [
      'Para mí, una broma deja de tener gracia en el momento en que...',
      'En esa escena, Hache cruza el límite porque...',
    ],
    modelAnswer:
      'Una broma solo es divertida si las dos personas se ríen; cuando alguien te dice claramente que pares y aun así te humilla delante de todos, deja de ser un juego y se convierte en una falta de respeto.',
  },
  {
    id: 9,
    number: '09',
    question: '¿Qué está haciendo la protagonista en ese momento?',
    image: q5Img,
    alt: 'Fotograma de Babi riendo con Katina y sus amigos en la fiesta',
    starters: [
      'En ese momento, Babi está...',
      'Mientras tanto, ella está hablando con...',
    ],
    modelAnswer:
      'En ese momento, Babi está en la fiesta de cumpleaños de Alicia, primero charlando y riendo con Katina, y después hablando con Chico, que intenta pedirle perdón para reconciliarse con ella.',
  },
  {
    id: 10,
    number: '10',
    question:
      '¿Por qué crees que en los melodramas el «chico malo» suele ser siempre el hombre y la «persona buena» la mujer? ¿Por qué casi nunca hay una película donde la chica lleve una mala vida, robe o se meta en problemas y un hombre la ayude a cambiar poco a poco?',
    image: q9Img,
    alt: 'Fotograma de la confrontación en la habitación durante la fiesta',
    starters: [
      'Creo que esto pasa en los melodramas porque...',
      'Si los papeles se invirtieran, el público probablemente...',
    ],
    modelAnswer:
      'El cine romántico repite estereotipos de género muy arraigados: la rebeldía masculina se suele romantizar como misterio o pasión, mientras que a la mujer se le asigna el papel tradicional de cuidar, perdonar y «salvar» al hombre. Cuando una mujer roba o lleva una vida caótica en una película, la sociedad suele juzgarla con más dureza y cuesta más que los guionistas la presenten como un personaje romántico.',
  },
  {
    id: 11,
    number: '11',
    question: '¿Qué opinas sobre este tipo de pandillas?',
    image: q2Img,
    alt: 'Fotograma de Hache junto a su grupo de amigos y motos por la noche',
    starters: [
      'Pienso que este tipo de pandillas...',
      'Aunque buscan compañerismo, creo que...',
    ],
    modelAnswer:
      'Creo que este tipo de pandillas dan una falsa sensación de fuerza y libertad, pero muchas veces empujan a los jóvenes a correr riesgos innecesarios y a resolver los conflictos con violencia.',
  },
  {
    id: 12,
    number: '12',
    question:
      '¿Qué te parece la relación entre Babi y su hermana pequeña Daniela? ¿Se apoyan o se juzgan?',
    image: p5DanielaBabiImg,
    alt: 'Fotograma de Babi hablando con su hermana pequeña Daniela en la fiesta',
    starters: [
      'Creo que entre hermanas es normal que...',
      'Aunque Babi intenta protegerla, a veces...',
    ],
    modelAnswer:
      'Se nota que se quieren y se protegen, como cuando Babi le da consejos a Daniela sobre el chico que le gusta y vigila que no beba alcohol. Al mismo tiempo, tienen los roces típicos entre hermanas adolescentes que quieren demostrar independencia.',
  },
  {
    id: 13,
    number: '13',
    question:
      'Si una persona así existiera en la realidad, ¿te gustaría estar con ella?',
    image: q3Img,
    alt: 'Fotograma de Hache sonriendo desde su moto en medio del tráfico',
    starters: [
      'Si conociera a una persona así en la realidad, yo...',
      'En el cine resulta interesante, pero en la vida real...',
    ],
    modelAnswer:
      'En una película un personaje rebelde puede resultar fascinante, pero en la vida real sería muy difícil mantener una relación tranquila y sana con alguien tan impulsivo y agresivo.',
  },
  {
    id: 14,
    number: '14',
    question:
      '¿Por qué crees que los celos aparecen tan rápido en las historias de primer amor, como vemos con Mara en las carreras nocturnas?',
    image: p5HacheMaraImg,
    alt: 'Fotograma de Hache y Mara durante las carreras nocturnas de motos',
    starters: [
      'En el primer amor los celos surgen porque...',
      'Pienso que los celos no demuestran amor, sino...',
    ],
    modelAnswer:
      'En la adolescencia muchas veces se confunden los celos con la intensidad del amor, cuando en realidad suelen nacer de la inseguridad, del miedo a perder a la otra persona o del orgullo herido.',
  },
  {
    id: 15,
    number: '15',
    question:
      '¿Qué te parece agradable y atractivo en esta película, y qué te resulta desagradable?',
    image: q6Img,
    alt: 'Fotograma de la peligrosa prueba de resistencia colgados del puente por la noche',
    starters: [
      'Lo que más me atrae de la película es...',
      'En cambio, me resulta desagradable...',
    ],
    modelAnswer:
      'Resultan atractivos el ritmo visual, la energía juvenil, la música y los paisajes de Barcelona. En cambio, pueden parecer desagradables las actitudes machistas, las peleas gratuitas y los retos peligrosos.',
  },
  {
    id: 16,
    number: '16',
    question:
      'Hache se cuela en una fiesta ajena, llama fea a Babi y, cuando ella le tira la bebida encima, la lanza a la piscina y le dice que debería lavarse la boca con jabón. ¿Te parece normal esta actitud o crees que es demasiado grosero y descarado?',
    image: p5BabiFierceImg,
    alt: 'Fotograma de Babi mirando con enfado e ironía a Hache durante la fiesta',
    starters: [
      'No me parece nada normal porque...',
      'Creo que Hache se pasa de la raya al...',
    ],
    modelAnswer:
      'No me parece una actitud normal: entrar sin invitación en una casa ajena, provocar a una chica, tirarla a la piscina delante de todos y responderle con arrogancia es grosero y descarado. Aunque el cine romántico intente presentarlo como algo rebelde o divertido, en la realidad sería un comportamiento inaceptable.',
  },
];
