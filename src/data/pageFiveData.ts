export interface TranscriptLine {
  speaker: string;
  text: string;
}

export interface ClipQuestion {
  id: string;
  question: string;
  sampleAnswer: string;
  kind?: 'escena' | 'vida';
}

export interface VideoClipItem {
  id: string;
  number: string;
  youtubeId: string;
  title: string;
  transcript: readonly TranscriptLine[];
  questions: readonly ClipQuestion[];
}

export const PAGE_FIVE_VIDEOS: readonly VideoClipItem[] = [
  {
    id: 'clip-1',
    number: '01',
    youtubeId: 'bmjsx3LIhpA',
    title: 'El juicio',
    transcript: [
      {
        speaker: 'Hache (voz en off)',
        text: 'Un día pasa. Pasa que estás de pie en algún lado, y te das cuenta de que no quieres ser ninguno de los que están a tu alrededor.',
      },
      {
        speaker: 'Abogado',
        text: 'Señoría, le rogamos a Su Señoría tenga a bien...',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'No quieres ser el puto pringado al que le has reventado la cara.',
      },
      {
        speaker: 'Abogado',
        text: '...integridad física y psicológica de la víctima.',
      },
      {
        speaker: 'Víctima',
        text: 'El diagnóstico, señora juez, es quince puntos en esta y en esta tengo otros veinticinco...',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'Ni tampoco tu padre, ni tu hermano, ni nadie de tu puta familia.',
      },
      {
        speaker: 'Víctima',
        text: '...vuelve a golpearme violentamente y me tira al piso.',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'Ni quieres ser la señora jueza. Y ni siquiera quieres ser tú.',
      },
      {
        speaker: 'Jueza',
        text: 'Póngase en pie el acusado. Este tribunal declara al señor Hugo Olivera Castro culpable de un delito de agresión, y le condena a dieciocho meses de cárcel; pena que será conmutada por una multa de seis mil euros al carecer de antecedentes penales. Se levanta la sesión.',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'Solo quieres salir corriendo.',
      },
      {
        speaker: 'Abogado',
        text: 'A partir de ahora debes tener cuidado, sobre todo con algún suceso violento como este. Porque te la juegas: reincidir es cárcel.',
      },
      {
        speaker: 'Padre de Hache',
        text: 'Hugo, ¿te estás enterando?',
      },
      {
        speaker: 'Hache',
        text: '¿Por qué no ha venido mamá?',
      },
      {
        speaker: 'Padre de Hache',
        text: 'Porque está de viaje.',
      },
      {
        speaker: 'Hache',
        text: 'Y no me llames Hugo. Joder.',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'Salir a toda hostia del sitio en el que estás.',
      },
    ],
    questions: [
      {
        id: 'c1-q1',
        kind: 'escena',
        question:
          '¿Por qué Hugo no entra directamente en la cárcel después de la condena?',
        sampleAnswer:
          'Porque carece de antecedentes penales, así que la jueza conmuta la pena de dieciocho meses de prisión por una multa de seis mil euros.',
      },
      {
        id: 'c1-q2',
        kind: 'escena',
        question:
          '¿Qué le advierte el abogado al salir del juicio y qué significa «te la juegas»?',
        sampleAnswer:
          'Le advierte que debe evitar cualquier otro suceso violento porque, si reincide, irá a la cárcel; «te la juegas» significa que corre un riesgo muy serio.',
      },
      {
        id: 'c1-q3',
        kind: 'escena',
        question:
          '¿Por qué crees que Hache le pide a su padre que no lo llame Hugo y siente ganas de salir corriendo?',
        sampleAnswer:
          'Parece tener una relación muy tensa con su familia y rechaza su nombre real porque quiere escapar de su entorno y de la imagen que tienen de él.',
      },
      {
        id: 'c1-q4',
        kind: 'vida',
        question:
          '¿Alguna vez te has sentido en un sitio del que solo querías salir corriendo? ¿Cómo manejaste esa sensación?',
        sampleAnswer:
          'A veces, en una situación incómoda o injusta, dan ganas de marcharse enseguida, pero respirar hondo y hablar con calma suele ayudar a no empeorar las cosas.',
      },
      {
        id: 'c1-q5',
        kind: 'vida',
        question:
          '¿Crees que pagar una multa es suficiente castigo tras una agresión o debería haber otras medidas?',
        sampleAnswer:
          'Si la familia tiene dinero, una multa no siempre hace reflexionar al agresor; quizá los trabajos comunitarios o la terapia psicológica ayudarían más.',
      },
    ],
  },
  {
    id: 'clip-2',
    number: '02',
    youtubeId: 'Oju7DmQgtAM',
    title: 'El primer encuentro en el atasco',
    transcript: [
      {
        speaker: 'Hache (voz en off)',
        text: 'Y de repente ocurre. Algo se acciona. Y en ese momento, sabes que las cosas van a cambiar. Y han cambiado.',
      },
      {
        speaker: 'Hache',
        text: 'Fea. Sí, tú. Fea. ¡Ey!',
      },
      {
        speaker: 'Hache (voz en off)',
        text: 'Y que, a partir de ahí, ya no volverán a ser lo mismo. Nunca. Y cuando ocurre, lo sabes.',
      },
    ],
    questions: [
      {
        id: 'c2-q1',
        kind: 'escena',
        question:
          '¿Dónde ocurre exactamente el primer encuentro entre Hache y Babi?',
        sampleAnswer:
          'Ocurre en medio de un atasco de tráfico, cuando Babi va en coche hacia el colegio y Hache pasa en su moto junto a ella.',
      },
      {
        id: 'c2-q2',
        kind: 'escena',
        question:
          '¿Por qué Hache le grita «¡Fea!» si claramente le ha llamado la atención?',
        sampleAnswer:
          'Lo dice como una provocación infantil y juguetona para llamar su atención y ver cómo reacciona ella.',
      },
      {
        id: 'c2-q3',
        kind: 'escena',
        question:
          '¿Qué papel tiene la voz en off en esta escena tan corta y con casi ningún diálogo?',
        sampleAnswer:
          'La voz en off le da un tono destino y emocional al instante, avisando al espectador de que ese cruce de miradas marcará un antes y un después.',
      },
      {
        id: 'c2-q4',
        kind: 'vida',
        question:
          '¿Crees en el flechazo o en que un solo segundo puede cambiar tu vida, como dice Hache?',
        sampleAnswer:
          'Un encuentro casual puede despertar mucha curiosidad al instante, aunque conocer de verdad a una persona siempre lleva tiempo.',
      },
      {
        id: 'c2-q5',
        kind: 'vida',
        question:
          'Si un desconocido en moto te gritara «¡Fea!» en un atasco, ¿cómo reaccionarías tú?',
        sampleAnswer:
          'Seguramente subiría la ventanilla y lo ignoraría por completo, o me reiría pensando que solo intenta llamar la atención.',
      },
    ],
  },
  {
    id: 'clip-3',
    number: '03',
    youtubeId: 'RuwwPp0-H10',
    title: 'En clase y fuera del instituto',
    transcript: [
      {
        speaker: 'Profesora',
        text: 'Silencio.',
      },
      {
        speaker: 'Alumna',
        text: '¿Se puede?',
      },
      {
        speaker: 'Profesora',
        text: 'Tarde. Cuadernos cerrados encima de la mesa, por favor.',
      },
      {
        speaker: 'Babi',
        text: 'Que me va a tocar a mí.',
      },
      {
        speaker: 'Profesora',
        text: 'Fernández Camino, Luna Vergara y Dueñas Martín... Ah, no, esta se ha quedado fuera, falta. Entonces, Alcázar, traducción.',
      },
      {
        speaker: 'Alumna',
        text: 'Coge el teléfono.',
      },
      {
        speaker: 'Profesora',
        text: 'Domus itinere eunte... Multus ambulantus... Fuit.',
      },
      {
        speaker: 'Babi',
        text: 'De camino a casa... tuvo que andar mucho.',
      },
      {
        speaker: 'Profesora',
        text: 'Mucho. Mucho va a tener que estudiar usted para que eso le dé el alcance para la selectividad. Móvil. Señorita Alcázar, ¿no me coge usted el teléfono? Siéntese. Sigamos...',
      },
      {
        speaker: 'Profesora',
        text: 'Vergara, por favor.',
      },
      {
        speaker: 'Alumna',
        text: 'Lo siento.',
      },
      {
        speaker: 'Profesora',
        text: 'Silencio.',
      },
      {
        speaker: 'Amiga',
        text: 'Mara, que os hayáis enrollado un par de veces no quiere decir que estéis saliendo.',
      },
      {
        speaker: 'Mara',
        text: 'Bueno, ¿y eso qué tiene que ver? Además, sus amigos me han dicho que él nunca llama.',
      },
      {
        speaker: 'Amiga',
        text: 'Ya, ¿y tú te crees que te puedes fiar de sus amigos? Mira qué pintas.',
      },
    ],
    questions: [
      {
        id: 'c3-q1',
        kind: 'escena',
        question:
          '¿Cómo es el ambiente en el instituto de Babi y qué trato usa la profesora con las alumnas?',
        sampleAnswer:
          'Es un colegio muy estricto y tradicional: llevan uniforme, la profesora las trata de usted por el apellido y les exige mucha disciplina para la selectividad.',
      },
      {
        id: 'c3-q2',
        kind: 'escena',
        question:
          '¿Qué diferencia explica la amiga de Mara entre «enrollarse» y «salir con alguien»?',
        sampleAnswer:
          '«Enrollarse» es besarse o tener algo pasajero sin compromiso, mientras que «salir con alguien» implica tener una relación más estable de pareja.',
      },
      {
        id: 'c3-q3',
        kind: 'escena',
        question:
          '¿Por qué la amiga desconfía de los amigos del chico cuando dice «Mira qué pintas»?',
        sampleAnswer:
          'Los juzga por su aspecto rebelde y callejero, dando por hecho que no son personas de fiar.',
      },
      {
        id: 'c3-q4',
        kind: 'vida',
        question:
          '¿Cómo eran tus profesores en el colegio o instituto? ¿Tuviste alguno tan estricto como la profesora de latín?',
        sampleAnswer:
          'En mi colegio había profesores muy exigentes que no permitían llegar tarde ni usar el móvil, aunque con los años se agradece haber aprendido disciplina.',
      },
      {
        id: 'c3-q5',
        kind: 'vida',
        question:
          '¿Alguna vez juzgaste a alguien por sus pintas y luego descubriste que te habías equivocado?',
        sampleAnswer:
          'Sí, más de una vez alguien que parecía serio o antipático por su aspecto resultó ser una persona amable y muy cercana al hablar con ella.',
      },
    ],
  },
  {
    id: 'clip-4',
    number: '04',
    youtubeId: '0qUTCTGWQK4',
    title: 'Preparativos en casa y la marquesina',
    transcript: [
      {
        speaker: 'Madre de Babi',
        text: 'Claudio, cámbiate la corbata. Esta te queda mejor. Niñas, ¿estáis listas?',
      },
      {
        speaker: 'Babi',
        text: 'Sí, mamá.',
      },
      {
        speaker: 'Daniela',
        text: 'Así pintada, ¿cuántos años me echas?',
      },
      {
        speaker: 'Babi',
        text: 'Por lo menos quince.',
      },
      {
        speaker: 'Daniela',
        text: 'Pero si quince son los que tengo.',
      },
      {
        speaker: 'Babi',
        text: 'A ver.',
      },
      {
        speaker: 'Daniela',
        text: 'A ver, así.',
      },
      {
        speaker: 'Babi',
        text: 'Que estás a punto de cumplir dieciséis.',
      },
      {
        speaker: 'Pollo',
        text: '¡Hache! Sabes que no te lo pediría si no fuese importante, pero necesito cuatrocientos euros para el arreglo de la moto. A este paso no la voy a sacar nunca del taller.',
      },
      {
        speaker: 'Hache',
        text: 'Bueno, no te preocupes por eso ahora, ¿vale?',
      },
      {
        speaker: 'Hache',
        text: '¡Atención, damas y caballeros! Comienza la nueva entrega de la marquesina. ¡Estad listos, no perdáis la cuenta atrás! ¡Tres, dos, uno, ya! ¡Eso es! ¡Que se enteren quién manda en mi marquesina! ¡Preparaos, listos, ya!',
      },
    ],
    questions: [
      {
        id: 'c4-q1',
        kind: 'escena',
        question:
          '¿Para qué necesita Pollo cuatrocientos euros y cómo reacciona Hache cuando se los pide?',
        sampleAnswer:
          'Pollo necesita cuatrocientos euros para pagar el arreglo de su moto en el taller; Hache lo tranquiliza enseguida y busca cómo conseguir el dinero.',
      },
      {
        id: 'c4-q2',
        kind: 'escena',
        question:
          '¿Qué contraste se nota entre el ambiente familiar de Babi y el mundo nocturno de Hache y Pollo?',
        sampleAnswer:
          'La casa de Babi es ordenada, elegante y controlada por su madre, mientras que el mundo de Hache y Pollo gira en torno a las motos, las apuestas y la calle.',
      },
      {
        id: 'c4-q3',
        kind: 'escena',
        question:
          '¿Qué muestra la conversación entre Babi y Daniela frente al espejo sobre la relación entre hermanas?',
        sampleAnswer:
          'Muestra complicidad y humor: Daniela quiere parecer mayor maquillándose y Babi bromea con ella con cariño.',
      },
      {
        id: 'c4-q4',
        kind: 'vida',
        question:
          'Cuando eras adolescente, ¿también querías parecer mayor o preferías disfrutar de tu edad?',
        sampleAnswer:
          'A los quince o dieciséis años muchos quieren parecer mayores para tener más libertad, aunque de adultos solemos echar de menos aquella época.',
      },
      {
        id: 'c4-q5',
        kind: 'vida',
        question:
          '¿Le prestarías una cantidad grande de dinero a un amigo cercano? ¿En qué condiciones?',
        sampleAnswer:
          'Si fuera un amigo de mucha confianza y de verdad lo necesitara para algo urgente, le ayudaría, pero siempre hablando con claridad sobre cuándo devolverlo.',
      },
    ],
  },
  {
    id: 'clip-5',
    number: '05',
    youtubeId: '9_5rMYWwrwo',
    title: 'La llegada a la fiesta y el cumpleaños de Alicia',
    transcript: [
      {
        speaker: 'Babi',
        text: 'Deja de mirar como si buscaras desesperadamente a alguien.',
      },
      {
        speaker: 'Daniela',
        text: 'Es que eso es lo que hago.',
      },
      {
        speaker: 'Babi',
        text: 'Ahí está. Dani, no vayas enseguida.',
      },
      {
        speaker: 'Amigo',
        text: 'Joder, vas tan maquillada que no te había conocido. Oye, ¿te apetece tomar algo?',
      },
      {
        speaker: 'Daniela',
        text: 'Sí, venga, vamos.',
      },
      {
        speaker: 'Babi',
        text: '¡Katina! ¿Cómo se te ocurre aparecer así?',
      },
      {
        speaker: 'Katina',
        text: 'Ya, tenía otra fiesta. Pero, tía, estaba llena de raros. Un muermo. Así que le dije a uno que también se aburría que me trajera. Mira, está ahí persiguiendo al hermano de...',
      },
      {
        speaker: 'Invitada',
        text: '¡Hola!',
      },
      {
        speaker: 'Katina',
        text: 'Feliz cumpleaños.',
      },
      {
        speaker: 'Babi',
        text: 'Ay, sí, feliz cumpleaños.',
      },
      {
        speaker: 'Alicia',
        text: '¿Queréis?',
      },
      {
        speaker: 'Katina',
        text: 'No.',
      },
      {
        speaker: 'Alicia',
        text: 'Bueno, pues ahí al fondo están las bebidas y fuera hay una barra.',
      },
      {
        speaker: 'Babi',
        text: 'Venga, hasta luego.',
      },
      {
        speaker: 'Katina',
        text: 'Ay, Babi, me encanta esta canción. Venga, vamos con mi nuevo amigo.',
      },
    ],
    questions: [
      {
        id: 'c5-q1',
        kind: 'escena',
        question:
          '¿Por qué le dice Babi a su hermana Daniela «no vayas enseguida» cuando ven al chico?',
        sampleAnswer:
          'Porque no quiere que Daniela parezca demasiado ansiosa ni desesperada delante del chico que le gusta.',
      },
      {
        id: 'c5-q2',
        kind: 'escena',
        question:
          '¿Por qué se marchó Katina de la otra fiesta y qué significa que era «un muermo»?',
        sampleAnswer:
          'Se marchó porque estaba llena de gente rara y le resultó aburridísima; en español coloquial, «un muermo» es algo o alguien muy aburrido.',
      },
      {
        id: 'c5-q3',
        kind: 'escena',
        question:
          '¿Qué impresión te da Katina al compararla con Babi en esta escena de la fiesta?',
        sampleAnswer:
          'Katina parece más espontánea, atrevida y despreocupada, mientras que Babi es más prudente y pendiente de las apariencias.',
      },
      {
        id: 'c5-q4',
        kind: 'vida',
        question:
          '¿Alguna vez te has ido pronto de una fiesta porque era «un muermo»? ¿Qué haces cuando una reunión te aburre?',
        sampleAnswer:
          'Sí, alguna vez me he despedido con educación antes de tiempo; si no conectas con el ambiente, es mejor buscar otro plan tranquilo.',
      },
      {
        id: 'c5-q5',
        kind: 'vida',
        question:
          '¿Cómo prefieres celebrar tu cumpleaños: con una gran fiesta como la de Alicia o con poca gente cercana?',
        sampleAnswer:
          'Mucha gente prefiere una cena íntima con amigos de verdad donde se pueda conversar a gusto, más que una fiesta enorme con desconocidos.',
      },
    ],
  },
  {
    id: 'clip-6',
    number: '06',
    youtubeId: 'c9rklGWY5dk',
    title: 'El reto nocturno y la entrada a la fiesta',
    transcript: [
      {
        speaker: 'Hache',
        text: '¡Treinta! ¡Treinta y uno! ¡Treinta y dos! ¡Treinta y tres! ¡El dinero, señores!',
      },
      {
        speaker: 'Hache',
        text: '¡Cincuenta, cincuenta y uno, cincuenta y dos, cincuenta y tres! ¡Cincuenta y seis, cincuenta y siete, vamos! ¡Cinco, seis, vamos! ¡Siete, ocho, vamos! ¡Nueve, diez, vamos!',
      },
      {
        speaker: 'Pollo',
        text: 'Oye, tío, hay una fiesta privada en la zona alta.',
      },
      {
        speaker: 'Hache',
        text: '¿De pijos?',
      },
      {
        speaker: 'Pollo',
        text: 'Claro, tío, y tengo entradas.',
      },
      {
        speaker: 'Hache',
        text: '¿Tú qué, vienes? Paso de fiestas de pijos.',
      },
      {
        speaker: 'Chico',
        text: '¿Qué tengo que hacer para que me perdones?',
      },
      {
        speaker: 'Babi',
        text: 'Llevo varios días intentando encontrar la razón para perdonarte y no me sale.',
      },
      {
        speaker: 'Chico',
        text: 'Típico de las mujeres.',
      },
      {
        speaker: 'Babi',
        text: '¿Ves? Ese típico es justo lo que lo estropea todo.',
      },
      {
        speaker: 'Chico',
        text: 'Esta noche estás guapísima.',
      },
      {
        speaker: 'Babi',
        text: '¿Esta noche?',
      },
      {
        speaker: 'Chico',
        text: 'Siempre.',
      },
      {
        speaker: 'Invitada',
        text: 'Alicia, que ha llamado tu hermano, que dice que viene con un par de amigos.',
      },
      {
        speaker: 'Alicia',
        text: 'Pero si yo soy hija única. ¿Sí?',
      },
    ],
    questions: [
      {
        id: 'c6-q1',
        kind: 'escena',
        question:
          '¿Por qué responde Hache «Paso de fiestas de pijos» cuando Pollo le habla de la fiesta privada?',
        sampleAnswer:
          'Porque desprecia el ambiente de la gente rica de la zona alta y no quiere mezclarse con ellos, aunque al final termina yendo con sus amigos.',
      },
      {
        id: 'c6-q2',
        kind: 'escena',
        question:
          '¿Qué comentario de Chico molesta a Babi y por qué dice ella que eso «lo estropea todo»?',
        sampleAnswer:
          'Le molesta que diga «Típico de las mujeres» para restar importancia al problema; Babi siente que ese estereotipo anula sus sentimientos.',
      },
      {
        id: 'c6-q3',
        kind: 'escena',
        question:
          '¿Qué truco usan los amigos de Hache para colarse en la casa de Alicia?',
        sampleAnswer:
          'Llaman haciéndose pasar por el hermano de Alicia y un par de amigos, pero Alicia se sorprende enseguida porque es hija única.',
      },
      {
        id: 'c6-q4',
        kind: 'vida',
        question:
          '¿Qué frase hecha o tópico sobre hombres o mujeres te molesta escuchar en una discusión?',
        sampleAnswer:
          'Las generalizaciones como «todos los hombres son iguales» o «típico de las mujeres» suelen bloquear el diálogo en lugar de resolver el problema.',
      },
      {
        id: 'c6-q5',
        kind: 'vida',
        question:
          '¿Alguna vez te has colado en algún sitio o has visto a alguien improvisar una excusa para entrar sin invitación?',
        sampleAnswer:
          'En conciertos o fiestas a veces la gente intenta inventar excusas divertidas, aunque en una casa privada entrar sin invitación resulta una falta de respeto.',
      },
    ],
  },
  {
    id: 'clip-7',
    number: '07',
    youtubeId: 'Wjp26Wcozis',
    title: 'La fiesta y el bolso de Katina',
    transcript: [
      {
        speaker: 'Alicia',
        text: 'Eh, ¿quién es mi hermano?',
      },
      {
        speaker: 'Katina',
        text: 'Hay que empezar el juego si queréis.',
      },
      {
        speaker: 'Pollo',
        text: 'Y esa, la hermanita.',
      },
      {
        speaker: 'Pollo',
        text: '¿Qué quieres?',
      },
      {
        speaker: 'Katina',
        text: 'Mi bolso.',
      },
      {
        speaker: 'Pollo',
        text: 'Cógelo.',
      },
      {
        speaker: 'Katina',
        text: 'Es que no puedo. Un imbécil se me ha adelantado.',
      },
      {
        speaker: 'Katina',
        text: '¿A ti no te ha dicho tu madre que no se hurga en el bolso de las señoritas?',
      },
      {
        speaker: 'Pollo',
        text: 'No conozco a mi madre. Pero le diré que visite a la tuya.',
      },
      {
        speaker: 'Katina',
        text: 'Ah, ¿sí? ¿El qué?',
      },
      {
        speaker: 'Pollo',
        text: 'No se puede ir por la vida con un billete de cincuenta nada más.',
      },
      {
        speaker: 'Katina',
        text: 'Esa es mi paga de la semana.',
      },
      {
        speaker: 'Pollo',
        text: 'Era.',
      },
      {
        speaker: 'Katina',
        text: 'Pues pasaré hambre por tu culpa.',
      },
      {
        speaker: 'Pollo',
        text: 'Oye, yo si quieres mañana te paso a recoger y te invito a comer.',
      },
      {
        speaker: 'Katina',
        text: '¿Sabes qué pasa? Que cuando pago yo, me gusta elegir a mi acompañante.',
      },
      {
        speaker: 'Pollo',
        text: '¿Qué llevas ahí?',
      },
      {
        speaker: 'Katina',
        text: 'Nada que te interese.',
      },
      {
        speaker: 'Pollo',
        text: 'Hostia, tía... Mañana mejor no quedamos, que si no, ¿qué hacemos después de comer? ¿Contar unos chistes?',
      },
      {
        speaker: 'Katina',
        text: 'Mira, seguro que ni yo me río con los tuyos ni tú vas a entender los míos. Los chistes, digo. Media neurona.',
      },
      {
        speaker: 'Babi',
        text: 'Si se te ocurre echarte algo de alcohol, se lo pienso decir a mamá.',
      },
      {
        speaker: 'Hache',
        text: 'Perdona. ¿No te acuerdas? Esta mañana te acompañé al colegio. Bueno, en realidad te escolté, como a la gente importante.',
      },
      {
        speaker: 'Babi',
        text: 'Ah, ¿eras tú el que no parabas de gritar estupideces?',
      },
      {
        speaker: 'Hache',
        text: 'No, no, yo solo te dije una.',
      },
      {
        speaker: 'Babi',
        text: 'Fea.',
      },
      {
        speaker: 'Hache',
        text: 'Fea. Que te encantó.',
      },
    ],
    questions: [
      {
        id: 'c7-q1',
        kind: 'escena',
        question:
          '¿Qué está haciendo Pollo cuando Katina entra en la habitación y qué le quita del bolso?',
        sampleAnswer:
          'Pollo está hurgando en el bolso de Katina sin permiso y se queda con su billete de cincuenta euros, que era la paga semanal de ella.',
      },
      {
        id: 'c7-q2',
        kind: 'escena',
        question:
          '¿Cómo se defiende Katina verbalmente frente a las provocaciones de Pollo? ¿Te parece tímida o segura?',
        sampleAnswer:
          'Katina no se deja intimidar en absoluto: responde con ironía, rapidez y sarcasmo («cuando pago yo, me gusta elegir a mi acompañante», «media neurona»).',
      },
      {
        id: 'c7-q3',
        kind: 'escena',
        question:
          '¿Cómo conecta el final de esta escena entre Hache y Babi con el segundo vídeo del atasco?',
        sampleAnswer:
          'Hache le recuerda a Babi que por la mañana la «escoltó» hasta el colegio en moto y vuelven a mencionar la palabra «Fea», confirmando que ambos recordaban ese instante.',
      },
      {
        id: 'c7-q4',
        kind: 'escena',
        question:
          '¿Por qué crees que en los melodramas el chico malo suele ser el hombre y la persona buena la mujer, y casi nunca vemos el caso contrario?',
        sampleAnswer:
          'Porque el cine romántico reproduce estereotipos antiguos: al hombre rebelde se le romantiza como alguien apasionado, mientras que a la mujer se le suele atribuir el papel de cuidarlo y cambiarlo con su amor.',
      },
      {
        id: 'c7-q5',
        kind: 'vida',
        question:
          '¿Cómo reaccionas cuando alguien invade tu espacio personal o toca tus cosas sin permiso?',
        sampleAnswer:
          'Me molesta mucho; prefiero poner límites claros desde el principio y pedir con firmeza que respeten mis cosas.',
      },
    ],
  },
  {
    id: 'clip-8',
    number: '08',
    youtubeId: '7KilFZH-bOA',
    title: 'El batido y el chapuzón en la piscina',
    transcript: [
      {
        speaker: 'Hache',
        text: 'Siempre funciona con las tías como tú.',
      },
      {
        speaker: 'Babi',
        text: '¿Como yo?',
      },
      {
        speaker: 'Hache',
        text: 'Estiradilla, con ganas de aflojar.',
      },
      {
        speaker: 'Babi',
        text: 'Perdona, ¿tú quieres algo?',
      },
      {
        speaker: 'Hache',
        text: 'Una Coca-Cola, por favor. Que tengo que conducir.',
      },
      {
        speaker: 'Hache',
        text: '¿Ves? Cuando eres simpática no eres tan fea.',
      },
      {
        speaker: 'Hache',
        text: 'Pollo, sujeta esto.',
      },
      {
        speaker: 'Babi',
        text: '¡No, bájame, bruto! ¡Suéltame! ¡Lo siento, te tiré el batido encima!',
      },
      {
        speaker: 'Hache',
        text: 'El daño ya está hecho.',
      },
      {
        speaker: 'Babi',
        text: '¡Estás loco! ¡Llevo un Valentino! ¡Está helada!',
      },
      {
        speaker: 'Hache',
        text: 'Es bueno para la circulación: así te llega más sangre al cerebro. Los batidos se ofrecen, no se tiran encima. Y dile a Valentino que el vestido queda mucho mejor mojado.',
      },
      {
        speaker: 'Invitado',
        text: '¡La policía, por favor!',
      },
      {
        speaker: 'Hache',
        text: '¿Te traigo una toalla? No te vayas a resfriar.',
      },
      {
        speaker: 'Babi',
        text: '¡Vete a la mierda!',
      },
      {
        speaker: 'Pollo',
        text: '¡Vámonos, que han llamado a la policía!',
      },
      {
        speaker: 'Hache',
        text: 'Recuérdame la próxima vez que nos bañemos juntos lavarte la boca con jabón.',
      },
    ],
    questions: [
      {
        id: 'c8-q1',
        kind: 'escena',
        question:
          '¿Por qué le tira Babi el batido encima a Hache en medio de la fiesta?',
        sampleAnswer:
          'Porque Hache sigue provocándola con comentarios chulos como «estiradilla, con ganas de aflojar» y «cuando eres simpática no eres tan fea».',
      },
      {
        id: 'c8-q2',
        kind: 'escena',
        question:
          '¿Qué opinas de que Hache la cargue y la lance vestida a la piscina diciendo «El daño ya está hecho»?',
        sampleAnswer:
          'Es una reacción totalmente desproporcionada y una humillación pública delante de todos los invitados, aunque Hache lo presente como una broma.',
      },
      {
        id: 'c8-q3',
        kind: 'escena',
        question:
          '¿Qué ironía usa Hache cuando Babi se queja de que el agua está helada y lleva un vestido de Valentino?',
        sampleAnswer:
          'Le dice que el agua fría es buena para la circulación y que el vestido queda mucho mejor mojado, quitándole importancia a propósito.',
      },
      {
        id: 'c8-q4',
        kind: 'vida',
        question:
          '¿Te han gastado alguna vez una broma pesada que te hizo enfadar de verdad? ¿Cómo reaccionaste?',
        sampleAnswer:
          'A casi nadie le gustan las bromas que te dejan en ridículo delante de otros; cuando pasa algo así, lo más sano es poner límites claros.',
      },
      {
        id: 'c8-q5',
        kind: 'vida',
        question:
          '¿Qué haces cuando una fiesta o reunión empieza a descontrolarse y alguien pierde el respeto?',
        sampleAnswer:
          'Prefiero alejarme del conflicto, avisar a mis amigos cercanos y marcharme antes de que la situación empeore.',
      },
    ],
  },
  {
    id: 'clip-9',
    number: '09',
    youtubeId: 'kjAuRc7ezUw',
    title: 'El destrozo del coche y la pelea fuera de la fiesta',
    transcript: [
      {
        speaker: 'Babi',
        text: '¿Por qué no hiciste nada cuando me tiró a la piscina?',
      },
      {
        speaker: 'Chico',
        text: 'Babi, todo fue un montaje. Llamé a esos idiotas para causar un escándalo y poder estar contigo.',
      },
      {
        speaker: 'Babi',
        text: 'Alicia nunca te lo perdonará. Han destrozado la casa.',
      },
      {
        speaker: 'Chico',
        text: '¡Pero qué hacéis! ¡Bajad de ahí! ¡Es el coche de mi padre! ¡Cabrones!',
      },
      {
        speaker: 'Babi',
        text: '¡Están locos! ¡Podrían habernos matado!',
      },
      {
        speaker: 'Chico',
        text: '¡Lo siento!',
      },
      {
        speaker: 'Hache',
        text: '¿Lo siento? ¿Por qué, por llamar a la policía o por darte a la fuga?',
      },
      {
        speaker: 'Babi',
        text: '¡Déjalo en paz, animal! ¡Bruto! ¡Eres despreciable!',
      },
      {
        speaker: 'Hache',
        text: 'Repite conmigo: «No volveré a estropear la fiesta a la gente que sabe divertirse».',
      },
      {
        speaker: 'Chico',
        text: 'No volveré a estropear la fiesta a la gente que sabe divertirse... ¡Por favor, ayúdame!',
      },
      {
        speaker: 'Pollo',
        text: '¡Vámonos de aquí! ¡Sube al coche!',
      },
      {
        speaker: 'Babi',
        text: '¡Déjalo en paz! ¡Te odio! ¡Eres un animal, un bruto! ¡Bájame!',
      },
      {
        speaker: 'Hache',
        text: 'Vale, ya te he bajado. Y mira, tu novio se ha ido. Pues yo también me voy despidiendo.',
      },
      {
        speaker: 'Babi',
        text: '¿Y cómo vuelvo yo a casa?',
      },
    ],
    questions: [
      {
        id: 'c9-q1',
        kind: 'escena',
        question:
          '¿Qué le confiesa Chico a Babi justo después de la piscina y por qué se enfada ella todavía más?',
        sampleAnswer:
          'Chico admite que avisó a esos chicos para montar un escándalo y estar con ella, pero la situación se descontroló y destrozaron la casa de Alicia.',
      },
      {
        id: 'c9-q2',
        kind: 'escena',
        question:
          '¿Por qué persigue Hache a Chico fuera de la fiesta y qué le obliga a repetir?',
        sampleAnswer:
          'Porque Chico llamó a la policía e intentó darse a la fuga con el coche; Hache lo humilla obligándole a repetir que no volverá a estropear la fiesta.',
      },
      {
        id: 'c9-q3',
        kind: 'escena',
        question:
          '¿Qué hace Chico al final de la pelea y en qué situación deja a Babi?',
        sampleAnswer:
          'Chico entra en pánico, arranca el coche y se marcha dejándola tirada sola de noche en mitad de la carretera.',
      },
      {
        id: 'c9-q4',
        kind: 'vida',
        question:
          '¿Perdonarías a una pareja o amigo que te dejara tirado solo por la noche tras una discusión o un susto?',
        sampleAnswer:
          'Sería muy difícil perdonarlo: en un momento de peligro o estrés es cuando más se demuestra si alguien se preocupa de verdad por ti.',
      },
      {
        id: 'c9-q5',
        kind: 'vida',
        question:
          '¿Alguna vez te has quedado sin transporte tarde por la noche? ¿Cómo reaccionaste para volver a casa?',
        sampleAnswer:
          'Cuando ocurre algo así conviene mantener la calma, buscar un sitio bien iluminado y llamar a un familiar o a un taxi oficial.',
      },
    ],
  },
  {
    id: 'clip-10',
    number: '10',
    youtubeId: 'MGMxyHnB9Do',
    title: 'De vuelta a casa en moto y la llegada ante mamá',
    transcript: [
      {
        speaker: 'Babi',
        text: 'Déjame subir a la moto.',
      },
      {
        speaker: 'Hache',
        text: '¿Qué?',
      },
      {
        speaker: 'Babi',
        text: 'Que me dejes subir a la moto.',
      },
      {
        speaker: 'Hache',
        text: 'A ver, has dicho que soy un animal y un bruto, ¿no? No puedo permitir que alguien así te lleve a casa. Lo hago por ti: mañana te arrepentirías de no haber sido coherente.',
      },
      {
        speaker: 'Hache',
        text: '¿Quieres que te reviente la cara? ¡Lárgate! Venga, sube, que ya me he peleado con bastante gente por tu culpa.',
      },
      {
        speaker: 'Hache',
        text: 'Espera, espera, que me ahogo. Me estás apretando demasiado. Si me agarras la chaqueta no puedo conducir.',
      },
      {
        speaker: 'Hache',
        text: '¿Quieres quedarte así toda la noche?',
      },
      {
        speaker: 'Babi',
        text: 'Perdona, es que nunca había montado en moto.',
      },
      {
        speaker: 'Hache',
        text: 'Entonces soy el primero, ¿eh?',
      },
      {
        speaker: 'Rafaela',
        text: '¡Babi! ¿Has venido en esa moto?',
      },
      {
        speaker: 'Babi',
        text: 'No, mamá...',
      },
      {
        speaker: 'Hache',
        text: 'No tenía otra opción, señora, de verdad. El chico que la llevaba la dejó tirada y tuvo que venir conmigo.',
      },
      {
        speaker: 'Daniela',
        text: '¡Hola, mamá!',
      },
      {
        speaker: 'Rafaela',
        text: '¿No te dije que te quedaras con tu hermana? ¡Subid al coche! ¡Las dos sin teléfono durante una semana!',
      },
      {
        speaker: 'Hache',
        text: 'Eres igualita a tu madre. Una gruñona.',
      },
    ],
    questions: [
      {
        id: 'c10-q1',
        kind: 'escena',
        question:
          '¿Por qué duda Hache al principio en dejar subir a Babi a la moto y qué le dice sobre ser coherente?',
        sampleAnswer:
          'La provoca recordándole que ella acaba de llamarlo «animal» y «bruto», diciendo con ironía que mañana se arrepentiría de no haber sido coherente.',
      },
      {
        id: 'c10-q2',
        kind: 'escena',
        question:
          '¿Por qué se sorprende Hache durante el trayecto y qué confiesa Babi al parar la moto?',
        sampleAnswer:
          'Babi lo abraza tan fuerte que casi no lo deja respirar ni conducir porque nunca antes había montado en moto.',
      },
      {
        id: 'c10-q3',
        kind: 'escena',
        question:
          '¿Cómo reacciona Rafaela al ver a Babi llegar en moto y qué hace Hache para defenderla?',
        sampleAnswer:
          'Rafaela se enfada muchísimo y castiga a sus dos hijas sin teléfono una semana; Hache habla con educación y explica que el otro chico la dejó tirada.',
      },
      {
        id: 'c10-q4',
        kind: 'vida',
        question:
          '¿Te gusta montar en moto o te da respeto la velocidad? ¿Recuerdas la primera vez que subiste a una?',
        sampleAnswer:
          'La primera vez en moto siempre impresiona bastante por el viento y la velocidad; solo subiría con alguien de confianza.',
      },
      {
        id: 'c10-q5',
        kind: 'vida',
        question:
          '¿Te han castigado alguna vez tus padres al volver tarde a casa? ¿Qué castigos eran los más típicos?',
        sampleAnswer:
          'En la adolescencia los castigos más habituales solían ser quedarse sin móvil o sin salir el siguiente fin de semana.',
      },
    ],
  },
  {
    id: 'clip-11',
    number: '11',
    youtubeId: '8hKlVO6RE34',
    title: 'Hache de «héroe», Álex y la espera frente al colegio',
    transcript: [
      {
        speaker: 'Daniela',
        text: '¿Estás saliendo con ese chico?',
      },
      {
        speaker: 'Babi',
        text: 'Ni siquiera lo conozco.',
      },
      {
        speaker: 'Daniela',
        text: 'Es Hugo Olivera, pero le llaman Hache. Le pasó algo horrible y quiere olvidar su nombre. Mis amigas y yo decimos que es Hache de «héroe». Tiene pinta de que te salvaría la vida.',
      },
      {
        speaker: 'Álex',
        text: 'Podría ir a París la semana que viene y cerramos el trato.',
      },
      {
        speaker: 'Hache',
        text: 'Álex, necesito que me prestes cuatrocientos euros.',
      },
      {
        speaker: 'Álex',
        text: 'Joder, qué pesado... Espera, en mi cartera, en la chaqueta. Y Hugo, acuérdate de la cena con papá.',
      },
      {
        speaker: 'Hache',
        text: '¿Estás seguro de que estudia aquí?',
      },
      {
        speaker: 'Pollo',
        text: 'Sí, lo vi en su agenda. Hoy comemos juntos.',
      },
      {
        speaker: 'Hache',
        text: 'Pero si estás sin blanca.',
      },
      {
        speaker: 'Pollo',
        text: 'Dijo que invitaba ella.',
      },
      {
        speaker: 'Pollo',
        text: '¡Ahí está! La rubia.',
      },
      {
        speaker: 'Hache',
        text: 'Y esa es la del baño de espuma. Me largo.',
      },
      {
        speaker: 'Katina',
        text: '¡Dios, Babi! Ese es el chico que me robó la paga. El feo de al lado de la moto.',
      },
      {
        speaker: 'Babi',
        text: '¡Oh, no! Su amigo me tiró a la piscina y destrozó el coche de Chico.',
      },
      {
        speaker: 'Katina',
        text: '¡Tú nunca me cuentas las cosas interesantes!',
      },
    ],
    questions: [
      {
        id: 'c11-q1',
        kind: 'escena',
        question:
          '¿Qué leyenda cuentan Daniela y sus amigas sobre Hugo Olivera y por qué dicen que es Hache de «héroe»?',
        sampleAnswer:
          'Dicen que le ocurrió algo terrible, que quiere olvidar su nombre real y que tiene aspecto de alguien capaz de salvarte la vida.',
      },
      {
        id: 'c11-q2',
        kind: 'escena',
        question:
          '¿Cómo consigue Hache los cuatrocientos euros de su hermano Álex y qué contraste se ve entre los dos hermanos?',
        sampleAnswer:
          'Álex es un ejecutivo serio que negocia viajes a París y cede por presión mientras está al teléfono, lo que contrasta mucho con la vida caótica de Hache.',
      },
      {
        id: 'c11-q3',
        kind: 'escena',
        question:
          '¿Por qué está esperando Pollo delante del colegio y cómo se entera Katina de lo que le pasó a Babi?',
        sampleAnswer:
          'Pollo miró el colegio en la agenda de Katina para ir a comer con ella aunque esté sin blanca; al ver a Hache, Babi confiesa lo de la piscina y el coche.',
      },
      {
        id: 'c11-q4',
        kind: 'vida',
        question:
          '¿Por qué crees que a veces los rumores y el misterio hacen que alguien parezca más interesante en el instituto?',
        sampleAnswer:
          'Porque la imaginación rellena lo que no sabemos y convierte a una persona reservada en alguien casi de película.',
      },
      {
        id: 'c11-q5',
        kind: 'vida',
        question:
          '¿Le cuentas enseguida a tu mejor amigo todo lo interesante que te pasa o a veces te lo guardas?',
        sampleAnswer:
          'Casi siempre dan ganas de contarlo todo enseguida, aunque cuando algo nos da vergüenza o nos confunde tardamos un poco más.',
      },
    ],
  },
  {
    id: 'clip-12',
    number: '12',
    youtubeId: 'JLpP_jVrCS4',
    title: 'A la salida del instituto y las familias en casa',
    transcript: [
      {
        speaker: 'Hache',
        text: 'Hola.',
      },
      {
        speaker: 'Babi',
        text: '¿Qué haces tú aquí?',
      },
      {
        speaker: 'Hache',
        text: 'Oye, tranquila. Solo acompaño a mi amigo, que va a comer con esa chica.',
      },
      {
        speaker: 'Babi',
        text: 'Pues resulta que esa chica es mi mejor amiga y tu amigo le robó todo el dinero.',
      },
      {
        speaker: 'Pollo',
        text: 'Me debes una. ¿Nos vamos a comer?',
      },
      {
        speaker: 'Babi',
        text: '¡No puedes ir a comer con él!',
      },
      {
        speaker: 'Katina',
        text: 'Pero invita él, así recupero parte de mi dinero.',
      },
      {
        speaker: 'Hache',
        text: 'Yo creía que pagaba ella.',
      },
      {
        speaker: 'Pollo',
        text: 'Ayer me gasté su dinero, así que es como si pagara ella.',
      },
      {
        speaker: 'Katina',
        text: 'No te enfades, Babi, luego te llamo.',
      },
      {
        speaker: 'Hache',
        text: 'Perdona. Solo para demostrar que no soy un mentiroso: ¿verdad que tú y yo nos dimos un baño de espuma ayer? Eso es un sí.',
      },
      {
        speaker: 'Hache',
        text: '¿Por qué llega tan tarde Álex? ¿Y dónde está mamá?',
      },
      {
        speaker: 'Padre de Hache',
        text: 'De viaje, con una amiga.',
      },
      {
        speaker: 'Rafaela',
        text: '¿Qué nota vas a sacar en física, un ocho o más?',
      },
      {
        speaker: 'Babi',
        text: 'Matrícula, seguro.',
      },
      {
        speaker: 'Rafaela',
        text: 'Abrígate bien si sales, que hace mucho frío.',
      },
      {
        speaker: 'Babi',
        text: 'Sí, mamá.',
      },
    ],
    questions: [
      {
        id: 'c12-q1',
        kind: 'escena',
        question:
          '¿Por qué acepta Katina ir a comer con Pollo a pesar de que Babi le dice que no puede ir con él?',
        sampleAnswer:
          'Katina bromea con que así recuperará parte de su paga porque invita Pollo, aunque en realidad le hace gracia y le despierta curiosidad.',
      },
      {
        id: 'c12-q2',
        kind: 'escena',
        question:
          '¿Por qué le pregunta Hache a Babi delante de sus amigas por «el baño de espuma» de ayer?',
        sampleAnswer:
          'Para picarla, dejarla en evidencia con humor delante de sus compañeras y comprobar cómo reacciona cuando se sonroja.',
      },
      {
        id: 'c12-q3',
        kind: 'escena',
        question:
          '¿Qué contraste se nota al final de la escena entre la cena en casa de Hache y la conversación en casa de Babi?',
        sampleAnswer:
          'En casa de Hache hay silencio, distancia y una madre siempre «de viaje», mientras en casa de Babi hay calor familiar, pero también mucha exigencia académica.',
      },
      {
        id: 'c12-q4',
        kind: 'vida',
        question:
          '¿Alguna vez te has enfadado con tu mejor amigo porque empezó a salir con alguien que no te caía bien?',
        sampleAnswer:
          'A veces cuesta aceptar que un amigo salga con alguien que te genera desconfianza, pero al final cada persona debe tomar sus propias decisiones.',
      },
      {
        id: 'c12-q5',
        kind: 'vida',
        question:
          '¿Tus padres te presionaban mucho con las notas en el colegio o te daban más libertad?',
        sampleAnswer:
          'Un poco de exigencia ayuda a esforzarse, pero esperar siempre la nota máxima puede generar demasiado estrés.',
      },
    ],
  },
  {
    id: 'clip-13',
    number: '13',
    youtubeId: 'jExxuao-Lvo',
    title: 'Las carreras siamesas en el puerto y el desafío',
    transcript: [
      {
        speaker: 'Katina',
        text: '¡Qué sorpresa! ¡Qué alegría que hayas venido!',
      },
      {
        speaker: 'Babi',
        text: '¿Por qué tienes el móvil apagado? Ha llamado tu madre. Le dije que estabas dormida y se lo creyó. Mañana pasa a recogerte a las siete para los análisis.',
      },
      {
        speaker: 'Katina',
        text: 'Venga, quédate, luego vamos a por una pizza.',
      },
      {
        speaker: 'Babi',
        text: 'Dudo que yo coma las pizzas que comes tú.',
      },
      {
        speaker: 'Hache',
        text: '¡Anda, pero si es la fiera salvaje! ¿Has venido a verme correr?',
      },
      {
        speaker: 'Babi',
        text: 'Ni siquiera sabía que estabas aquí.',
      },
      {
        speaker: 'Hache',
        text: '¿Y entonces por qué estás roja como un tomate?',
      },
      {
        speaker: 'Babi',
        text: 'No serás tan chulo delante del juez. Dije que fuiste tú quien le rompió la nariz al señor Santamaría.',
      },
      {
        speaker: 'Katina',
        text: '¡Podrías ir a la cárcel!',
      },
      {
        speaker: 'Hache',
        text: 'Eso no va a pasar, ¿vale? El día del juicio esta chica tan guapa dirá que yo no hice nada. ¿Sabes por qué? Porque para entonces estarás tan loca por mí que harás cualquier cosa por salvarme.',
      },
      {
        speaker: 'Pollo',
        text: '¡Que empieza la carrera!',
      },
      {
        speaker: 'Hache',
        text: '¿Quieres correr detrás de mí?',
      },
      {
        speaker: 'Babi',
        text: 'Nunca.',
      },
      {
        speaker: 'Mara',
        text: '¿Me llevas tú, Hache?',
      },
      {
        speaker: 'Hache',
        text: 'Sube.',
      },
      {
        speaker: 'Babi',
        text: 'Dame tu cinturón.',
      },
      {
        speaker: 'Katina',
        text: '¡Babi, no! ¿Estás loca? ¡No lo hagas!',
      },
    ],
    questions: [
      {
        id: 'c13-q1',
        kind: 'escena',
        question:
          '¿Por qué ha ido Babi hasta el puerto a buscar a Katina y qué mentira le ha contado a la madre de Katina?',
        sampleAnswer:
          'Fue porque la madre de Katina llamó buscando a su hija; Babi la cubrió diciendo que estaba dormida y vino a avisarla de que tiene análisis a las siete.',
      },
      {
        id: 'c13-q2',
        kind: 'escena',
        question:
          '¿Qué grave noticia le suelta Babi a Hache sobre el juicio y qué responde él con total seguridad?',
        sampleAnswer:
          'Babi le dice que lo denunció por romperle la nariz al señor Santamaría, pero Hache asegura que el día del juicio ella estará tan enamorada de él que lo salvará.',
      },
      {
        id: 'c13-q3',
        kind: 'escena',
        question:
          '¿Por qué le pide Babi el cinturón a Katina justo después de que Mara suba a la moto de Hache?',
        sampleAnswer:
          'Por orgullo, impulso y celos: rechaza subir con Hache, pero al ver que Mara ocupa ese sitio decide participar también en la carrera siamesa.',
      },
      {
        id: 'c13-q4',
        kind: 'vida',
        question:
          '¿Alguna vez has cubierto a un amigo delante de sus padres como hace Babi con Katina?',
        sampleAnswer:
          'Muchos amigos se han cubierto alguna vez en la adolescencia, aunque cuando hay peligro de verdad siempre da miedo asumir esa responsabilidad.',
      },
      {
        id: 'c13-q5',
        kind: 'vida',
        question:
          '¿Has hecho alguna locura por orgullo o por demostrar algo delante de alguien?',
        sampleAnswer:
          'El orgullo a veces nos empuja a aceptar retos arriesgados sin pensar, aunque con los años aprendemos a no jugárnosla por quedar bien.',
      },
    ],
  },
];
