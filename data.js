const PLANS = {
  "3x": {
    id: "3x",
    name: "3 Veces por Semana",
    short: "3x Semana",
    passes: 12,
    weekly: 3,
    description: "12 pases al mes · 3 entrenamientos por semana"
  },
  "4x": {
    id: "4x",
    name: "4 Veces por Semana",
    short: "4x Semana",
    passes: 16,
    weekly: 4,
    description: "16 pases al mes · 4 entrenamientos por semana"
  },
  libre: {
    id: "libre",
    name: "Pase Libre",
    short: "Pase Libre",
    passes: 30,
    weekly: 7,
    description: "30 pases al mes · Todos los días de la semana"
  }
};

const DAYS = {
  dia1: { id: "dia1", name: "Día 1", short: "Día 1" },
  dia2: { id: "dia2", name: "Día 2", short: "Día 2" },
  dia3: { id: "dia3", name: "Día 3", short: "Día 3" },
  dia4: { id: "dia4", name: "Día 4", short: "Día 4" },
  dia5: { id: "dia5", name: "Día 5", short: "Día 5" },
  dia6: { id: "dia6", name: "Día 6", short: "Día 6" },
  dia7: { id: "dia7", name: "Día 7", short: "Día 7" },
  plus: { id: "plus", name: "PLUS", short: "PLUS", icon: "fa-star" }
};

const VIDEO = {
  benchPress: "https://upload.wikimedia.org/wikipedia/commons/7/77/Barbell_bench_press_exercise_demonstration.webm",
  backSquat: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Barbell_back_squat_exercise_demonstration.webm",
  deadlift: "https://upload.wikimedia.org/wikipedia/commons/6/62/Deadlift_-_exercise_demonstration_video.webm",
  shoulderPress: "https://upload.wikimedia.org/wikipedia/commons/6/69/Shoulder_press_-_exercise_demonstration_video.webm",
  pullUps: "https://upload.wikimedia.org/wikipedia/commons/1/15/Pull-ups_-_exercise_demonstration_video.webm",
  bentOverRow: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bent-over_row_-_exercise_demonstration_video.webm",
  bicepsCurl: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Video_of_EZ_Bar_Curl_and_Straight_Bar_Curl.webm",
  pushUps: "https://upload.wikimedia.org/wikipedia/commons/1/18/Muscle_Strengthening_at_Home_-_Push-ups.webm",
  squat: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Squat_-_exercise_demonstration_video.webm",
  halfSquat: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Muscle_Strengthening_at_Home_-_Half_squat.webm",
  sitUps: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Muscle_Strengthening_at_Home_-_Sit-ups.webm",
  legRaises: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Leg_raises_-_exercise_demonstration_video.webm",
  latPulldown: "https://upload.wikimedia.org/wikipedia/commons/6/69/Lat_pulldown_exercise_demonstration.webm",
  legExtension: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Leg_extension_exercise_demonstration.webm",
  legPress: "https://upload.wikimedia.org/wikipedia/commons/e/e2/How_to_properly_leg_press.webm",
  seatedLegPress: "https://upload.wikimedia.org/wikipedia/commons/8/83/Muscle_Strengthening_at_the_Gym_-_Seated_Leg_Press.webm",
  inclinePress: "https://upload.wikimedia.org/wikipedia/commons/8/80/Incline_press_-_exercise_demonstration_video.webm",
  chestPress: "https://upload.wikimedia.org/wikipedia/commons/7/70/Muscle_Strengthening_at_the_Gym_-_Chest_Press.webm",
  overheadPress: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Muscle_Strengthening_at_the_Gym_-_Overhead_Press.webm",
  hangingCrunches: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Hanging_crunches_-_exercise_demonstration_video.webm",
  tBarRow: "https://upload.wikimedia.org/wikipedia/commons/6/69/How_to_do_a_T-Bar_Row_in_strength_training_workouts.webm",
  dumbbellPress: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Video_showing_how_to_perform_the_dumbbell_bench_press_and_the_dumbbell_incline_bench_press.webm",
  dumbbellShoulderPress: "https://upload.wikimedia.org/wikipedia/commons/1/12/How_To_Properly_Dumbbell_Shoulder_Press.webm",
  bicepCurlsHome: "https://upload.wikimedia.org/wikipedia/commons/4/44/Muscle_Strengthening_at_Home_-_Bicep_Curls.webm"
};

const EXERCISES = {
  sentadilla: { id: "sentadilla", name: "Sentadilla", video: VIDEO.squat, image: "assets/rutina-1/rutina-1/Sentadilla-piernas-delantera-aductores.webp" },
  sentadillaSissy: { id: "sentadillaSissy", name: "Sentadilla Sissy", video: "https://www.youtube.com/embed/SuSOq25SdxY", image: "assets/rutina-1/rutina-1/sentadilla-sissy.webp" },
  sentadillaPendular: { id: "sentadillaPendular", name: "Sentadilla Pendular", video: "https://www.youtube.com/embed/Bn37P24ZOFQ", image: "assets/rutina-1/rutina-1/sentadilla-pendular.webp" },
  sillonCuadriceps: { id: "sillonCuadriceps", name: "Sillón de Cuádriceps", video: VIDEO.legExtension, image: "assets/rutina-1/rutina-1/sillon-cuadripces.gif" },
  prensa: { id: "prensa", name: "Prensa", video: VIDEO.legPress, image: "assets/rutina-1/rutina-1/prensa.gif" },
  sentadillaSumo: { id: "sentadillaSumo", name: "Sentadilla Sumo", video: "https://www.youtube.com/embed/UQIQJ2y3kcY", icon: "fa-person-walking" },
  sentadillaSmith: { id: "sentadillaSmith", name: "Sentadilla en Smith", video: "https://www.youtube.com/embed/7cxG2c2j6es?feature=share", icon: "fa-person-walking" },
  sentadillaHammer: { id: "sentadillaHammer", name: "Sentadilla Hammer", video: "https://www.youtube.com/embed/qto11PsJJug?feature=share", icon: "fa-person-walking" },
  sentadillaBelt: { id: "sentadillaBelt", name: "Sentadilla Belt", video: "https://www.youtube.com/embed/t0_hmdHEpLY?feature=share", icon: "fa-person-walking" },
  sentadillaSmithJaula: { id: "sentadillaSmithJaula", name: "Sentadilla en Smith o Jaula", video: "https://www.youtube.com/embed/iCOBGhyK4sQ", icon: "fa-person-walking" },
  sentadillaSumoSmith: { id: "sentadillaSumoSmith", name: "Sentadilla Sumo en Smith", video: "https://www.youtube.com/embed/g9zlc5_8ZBo?feature=share", icon: "fa-person-walking" },
  sentadillaFrontalManc: { id: "sentadillaFrontalManc", name: "Sentadillas Frontales con Mancuernas", video: "https://www.youtube.com/embed/MofIFrVSC8E?feature=share", icon: "fa-person-walking" },
  sentadillaBulgaria: { id: "sentadillaBulgaria", name: "Sentadilla Búlgara", video: "https://www.youtube.com/embed/K-6DG1hcHzU", icon: "fa-person-walking" },
  zancadas: { id: "zancadas", name: "Zancadas", video: "https://www.youtube.com/embed/Xcfs_3DMKlc", icon: "fa-person-walking" },
  prensaPiesArriba: { id: "prensaPiesArriba", name: "Prensa Pies Arriba", video: VIDEO.legPress, icon: "fa-person-walking" },
  prensaCostado: { id: "prensaCostado", name: "Prensa de Costado", video: "https://www.youtube.com/embed/urzZBcc9gCE?feature=share", icon: "fa-person-walking" },
  desplantesHammer: { id: "desplantesHammer", name: "Desplantes en Hammer", video: "https://www.youtube.com/embed/P88nIfT-Umw?feature=share", icon: "fa-person-walking" },
  buenDiaHammer: { id: "buenDiaHammer", name: "Buen Día en Hammer", video: "https://www.youtube.com/embed/yzGq0Lyk5Og", icon: "fa-person-walking" },
  escalon: { id: "escalon", name: "Escalón", video: "https://www.youtube.com/embed/vr2c1xKRmvU", icon: "fa-person-walking" },
  pesoMuertoManc: { id: "pesoMuertoManc", name: "Peso Muerto con Mancuernas", video: "https://www.youtube.com/embed/RMycTD5LU74", image: "assets/rutina-1/rutina-2/peso-muerto-mancuerna.gif" },
  pesoMuertoPolea: { id: "pesoMuertoPolea", name: "Peso Muerto con Polea", video: "https://www.youtube.com/embed/YEp5P_nI4pA", image: "assets/rutina-1/rutina-2/peso-muerto-polea.gif" },
  camillaFemorales: { id: "camillaFemorales", name: "Camilla de Femorales", video: "https://www.youtube.com/embed/VEAv16_YIF0", image: "assets/rutina-1/rutina-2/camilla-femorales.gif" },
  patadaGluteos: { id: "patadaGluteos", name: "Patada de Glúteos", video: VIDEO.halfSquat, image: "assets/rutina-1/rutina-2/patada-gluteo.gif" },
  elevacionCadera: { id: "elevacionCadera", name: "Elevación de Cadera", video: "https://www.youtube.com/embed/mbtj1fs-Atk", image: "assets/rutina-1/rutina-2/elevacion-cadera.gif" },
  sillonGemelosInferiores: { id: "sillonGemelosInferiores", name: "Sillón de Gemelos Inferiores", video: "https://www.youtube.com/embed/h6EP1PI_6P0", image: "assets/rutina-1/rutina-2/sillon-gemelos-inferiores.gif" },
  pesoMuerto: { id: "pesoMuerto", name: "Peso Muerto", video: VIDEO.deadlift, icon: "fa-child-reaching" },
  paradoManc: { id: "paradoManc", name: "Parado con Mancuernas", video: VIDEO.halfSquat, icon: "fa-person-walking" },
  sillonGemelos: { id: "sillonGemelos", name: "Sillón de Gemelos", video: VIDEO.halfSquat, icon: "fa-person-walking" },
  pesoMuertoMancuerna: { id: "pesoMuertoMancuerna", name: "Peso Muerto con Mancuerna", video: "https://www.youtube.com/embed/RMycTD5LU74", icon: "fa-child-reaching" },
  sillonFemorales: { id: "sillonFemorales", name: "Sillón de Femorales", video: "https://www.youtube.com/embed/JZtH3nYax5s", icon: "fa-person-walking" },
  patadaGluteoManc: { id: "patadaGluteoManc", name: "Patada de Glúteo con Mancuerna", video: "https://www.youtube.com/embed/bqZUzrjFaoI?feature=share", icon: "fa-person-walking" },
  pesoMuertoBarra: { id: "pesoMuertoBarra", name: "Peso Muerto con Barra", video: VIDEO.deadlift, icon: "fa-child-reaching" },
  pantorrillasSillonGemelos: { id: "pantorrillasSillonGemelos", name: "Pantorrillas en Sillón de Gemelos", video: "https://www.youtube.com/embed/IaChAdZvNIY?feature=share", icon: "fa-person-walking" },
  elevacionCaderaVariantes: { id: "elevacionCaderaVariantes", name: "Elevación de Cadera (variantes)", video: VIDEO.halfSquat, image: "assets/rutina-1/rutina-2/elevacion-cadera.gif" },
  patadaGluteosVariantes: { id: "patadaGluteosVariantes", name: "Patada de Glúteos (variantes)", video: "https://www.youtube.com/embed/EIst_zqP2dg", image: "assets/rutina-1/rutina-2/patada-gluteo.gif" },
  flexionEspaldaPolea: { id: "flexionEspaldaPolea", name: "Flexión de Espalda en Polea", video: VIDEO.deadlift, icon: "fa-child-reaching" },
  patadaGluteosMulcadera: { id: "patadaGluteosMulcadera", name: "Patada de Glúteos en Mulcadera", video: "https://www.youtube.com/embed/sWJVnMsGX8k?feature=share", image: "assets/rutina-1/rutina-2/patada-gluteo.gif" },
  pantorrillasVariantes: { id: "pantorrillasVariantes", name: "Pantorrillas (variantes)", video: "https://www.youtube.com/embed/BZGZE76kYm8", icon: "fa-person-walking" },
  pesoMuertoVariantes: { id: "pesoMuertoVariantes", name: "Peso Muerto (variantes)", video: VIDEO.deadlift, icon: "fa-child-reaching" },

  pressMilitarManc: { id: "pressMilitarManc", name: "Press Militar con Mancuernas", video: "https://www.youtube.com/embed/BaONy7w34-U", image: "assets/rutina-1/rutina-1/press-militar-mancuernas.gif" },
  vuelosLaterales: { id: "vuelosLaterales", name: "Vuelos Laterales", video: "https://www.youtube.com/embed/hgLpdwMtEEs", image: "assets/rutina-1/rutina-1/vuelos-laterales.gif" },
  vuelosLateralesManc: { id: "vuelosLateralesManc", name: "Vuelos Laterales con Mancuernas", video: "https://www.youtube.com/embed/-ClU1BeGepw", icon: "fa-arrows-up-down" },
  vuelosFrontalesDisco: { id: "vuelosFrontalesDisco", name: "Vuelos Frontales con Disco", video: "https://www.youtube.com/embed/wvK2yGiAdUY?feature=share", icon: "fa-arrows-up-down" },
  pressMilitar: { id: "pressMilitar", name: "Press Militar", video: VIDEO.shoulderPress, icon: "fa-arrows-up-down" },
  vuelosLateralesFrontales: { id: "vuelosLateralesFrontales", name: "Vuelos Laterales + Frontales", video: "https://www.youtube.com/embed/pk06g7bO_fo?feature=share", icon: "fa-arrows-up-down" },
  posterioresPoleaSoga: { id: "posterioresPoleaSoga", name: "Posteriores en Polea con Soga", video: "https://www.youtube.com/embed/o1HLaqhBcXk?feature=share", icon: "fa-arrows-up-down" },
  extensionesLaterales: { id: "extensionesLaterales", name: "Extensiones Laterales", video: "https://www.youtube.com/embed/iUKHSESPyIw?feature=share", icon: "fa-arrows-up-down" },
  vuelosFrontales: { id: "vuelosFrontales", name: "Vuelos Frontales", video: "https://www.youtube.com/embed/jk7YrK79ciA?feature=share", icon: "fa-arrows-up-down" },
  pressArnold: { id: "pressArnold", name: "Press Arnold", video: "https://www.youtube.com/embed/llERM60yGZc?feature=share", icon: "fa-arrows-up-down" },
  posteriores: { id: "posteriores", name: "Posteriores", video: "https://www.youtube.com/embed/kPn1dUB8KDs?feature=share", icon: "fa-arrows-up-down" },
  frontalesBarra: { id: "frontalesBarra", name: "Frontales con Barra", video: "https://www.youtube.com/embed/CaZaD7uMsvw?feature=share", icon: "fa-arrows-up-down" },
  lateralesPolea: { id: "lateralesPolea", name: "Laterales con Polea", video: "https://www.youtube.com/embed/2FFErVTJb3c?feature=share", icon: "fa-arrows-up-down" },
  pressMaquina: { id: "pressMaquina", name: "Press en Máquina", video: "https://www.youtube.com/embed/ayNSqpsR_M0?feature=share", icon: "fa-arrows-up-down" },
  posterioresMancuerna: { id: "posterioresMancuerna", name: "Posteriores con Mancuerna", video: "https://www.youtube.com/embed/4HZ8aHywcDE?feature=share", icon: "fa-arrows-up-down" },
  jalonesCara: { id: "jalonesCara", name: "Jalones a la Cara", video: "https://www.youtube.com/embed/Flv6qul7YTU?feature=share", icon: "fa-arrows-up-down" },
  lateralesVariantes: { id: "lateralesVariantes", name: "Laterales (variantes)", video: "https://www.youtube.com/embed/ahydPO6ws_0?feature=share", icon: "fa-arrows-up-down" },
  frontalesVariantes: { id: "frontalesVariantes", name: "Frontales (variantes)", video: "https://www.youtube.com/embed/YHQvosKGRfo?feature=share", icon: "fa-arrows-up-down" },
  posterioresVariantes: { id: "posterioresVariantes", name: "Posteriores (variantes)", video: "https://www.youtube.com/embed/4HZ8aHywcDE?feature=share", icon: "fa-arrows-up-down" },

  pressBancoManc: { id: "pressBancoManc", name: "Press de Banco con Mancuernas", video: "https://www.youtube.com/embed/jY0Z6Im2gmU", image: "assets/rutina-1/rutina-1/press-banco-mancuernas.gif" },
  hammer: { id: "hammer", name: "Hammer", video: "https://www.youtube.com/embed/JXJmPXlqwh0?feature=share", icon: "fa-hand-fist" },
  pressPechoMaquina: { id: "pressPechoMaquina", name: "Press en Máquina", video: VIDEO.chestPress, icon: "fa-hand-fist" },
  pressBancoMancuerna: { id: "pressBancoMancuerna", name: "Press en Banco con Mancuerna", video: "https://www.youtube.com/embed/2mkMubeZA34?feature=share", icon: "fa-hand-fist" },
  pressBanco: { id: "pressBanco", name: "Press en Banco", video: VIDEO.benchPress, icon: "fa-hand-fist" },
  apertura: { id: "apertura", name: "Apertura", video: "https://www.youtube.com/embed/_cRGbQxgwn8?feature=share", icon: "fa-hand-fist" },
  aperturaBancoPlano: { id: "aperturaBancoPlano", name: "Apertura en Banco Plano", video: "https://www.youtube.com/embed/TdEebJSZTqw?feature=share", icon: "fa-hand-fist" },
  pressInclinadoManc: { id: "pressInclinadoManc", name: "Press Inclinado con Mancuernas", video: "https://www.youtube.com/embed/EEfSoXwVLV4?feature=share", icon: "fa-hand-fist" },
  pressBanca: { id: "pressBanca", name: "Press de Banca", video: VIDEO.benchPress, icon: "fa-hand-fist" },
  crucePoleas: { id: "crucePoleas", name: "Cruce de Poleas", video: "https://www.youtube.com/embed/QEW6RO0O-ak?feature=share", icon: "fa-hand-fist" },
  pressPlanoSmith: { id: "pressPlanoSmith", name: "Press Plano en Smith", video: "https://www.youtube.com/embed/wgByyYI086g?feature=share", icon: "fa-hand-fist" },
  pressInclinado: { id: "pressInclinado", name: "Press Inclinado", video: VIDEO.inclinePress, icon: "fa-hand-fist" },
  pressPlano: { id: "pressPlano", name: "Press Plano", video: VIDEO.benchPress, icon: "fa-hand-fist" },

  curlAlternadoManc: { id: "curlAlternadoManc", name: "Curl Alternado con Mancuernas", video: "https://www.youtube.com/embed/s2FwlNba5a4", image: "assets/rutina-1/rutina-1/curl-alternado-mancuernas.gif" },
  curlAlternado: { id: "curlAlternado", name: "Curl Alternado", video: VIDEO.bicepsCurl, icon: "fa-dumbbell" },
  curl: { id: "curl", name: "Curl", video: VIDEO.bicepsCurl, icon: "fa-dumbbell" },
  curl21: { id: "curl21", name: "Curl 21", video: "https://www.youtube.com/embed/2Fj3qdyW4PE?feature=share", icon: "fa-dumbbell" },
  curlArana: { id: "curlArana", name: "Curl Araña", video: "https://www.youtube.com/embed/1MbBr8xkQac?feature=share", icon: "fa-dumbbell" },
  curlMesero: { id: "curlMesero", name: "Curl Mesero", video: "https://www.youtube.com/embed/FGis20Rzoto?feature=share", icon: "fa-dumbbell" },
  curlBarra: { id: "curlBarra", name: "Curl con Barra", video: "https://www.youtube.com/embed/8FCZAVXIFkk?feature=share", icon: "fa-dumbbell" },
  curlBarraWScott: { id: "curlBarraWScott", name: "Curl con Barra W en Banco Scott", video: "https://www.youtube.com/embed/KCCvBfydswM?feature=share", icon: "fa-dumbbell" },
  curlMartillo: { id: "curlMartillo", name: "Curl Martillo", video: "https://www.youtube.com/embed/j99intoPKGE", icon: "fa-dumbbell" },
  curlMancuernas: { id: "curlMancuernas", name: "Curl con Mancuernas", video: "https://www.youtube.com/embed/AYlobl9M0GU", icon: "fa-dumbbell" },
  curlRotador: { id: "curlRotador", name: "Curl Rotador", video: VIDEO.bicepsCurl, icon: "fa-dumbbell" },
  curl21Mancuerna: { id: "curl21Mancuerna", name: "Curl 21 con Mancuerna", video: "https://www.youtube.com/embed/2Fj3qdyW4PE?feature=share", icon: "fa-dumbbell" },
  curlBarraPolea: { id: "curlBarraPolea", name: "Curl con Barra en Polea", video: "https://www.youtube.com/embed/D12CWwH7-X4?feature=share", icon: "fa-dumbbell" },

  pressSoga: { id: "pressSoga", name: "Press con Soga", video: "https://www.youtube.com/embed/cq4DX0WV0BQ", image: "assets/rutina-1/rutina-2/press-soga.gif" },
  pressBarra: { id: "pressBarra", name: "Press con Barra", video: VIDEO.benchPress, icon: "fa-dumbbell" },
  rompeCraneo: { id: "rompeCraneo", name: "Rompe Cráneo", video: VIDEO.pushUps, icon: "fa-dumbbell" },
  patadaBurro: { id: "patadaBurro", name: "Patada de Burro", video: "https://www.youtube.com/embed/SxY_F-gKiec?feature=share", icon: "fa-dumbbell" },
  pressTrasNuca: { id: "pressTrasNuca", name: "Press Tras Nuca", video: "https://www.youtube.com/embed/EUm95bHsBds", icon: "fa-dumbbell" },
  pressTrasNucaManc: { id: "pressTrasNucaManc", name: "Press Tras Nuca con Mancuerna", video: "https://www.youtube.com/embed/EUm95bHsBds", icon: "fa-dumbbell" },
  pressPoleaSoga: { id: "pressPoleaSoga", name: "Press en Polea con Soga", video: "https://www.youtube.com/embed/QKay56UPWLM?feature=share", icon: "fa-dumbbell" },
  curlTironSoga: { id: "curlTironSoga", name: "Curl Tirón de Soga", video: "https://www.youtube.com/embed/f3lczBvl7Mg?feature=share", icon: "fa-dumbbell" },
  fondo: { id: "fondo", name: "Fondo", video: "https://www.youtube.com/embed/gUHLi_SM6IE?feature=share", icon: "fa-dumbbell" },
  extensionesPoleaTrasNuca: { id: "extensionesPoleaTrasNuca", name: "Extensiones en Polea (tras nuca)", video: "https://www.youtube.com/embed/uiPYUIiYEyk?feature=share", icon: "fa-dumbbell" },
  pressInvertido: { id: "pressInvertido", name: "Press Invertido", video: "https://www.youtube.com/embed/uBRFq6sBzlQ", icon: "fa-dumbbell" },
  pressCerrado: { id: "pressCerrado", name: "Press Cerrado", video: "https://www.youtube.com/embed/w1A8REzQA9A?feature=share", icon: "fa-dumbbell" },
  pressUnBrazo: { id: "pressUnBrazo", name: "Press a un Brazo", video: "https://www.youtube.com/embed/eHY09oHxzQg?feature=share", icon: "fa-dumbbell" },
  extensionesSogaBarra: { id: "extensionesSogaBarra", name: "Extensiones con Soga o Barra", video: "https://www.youtube.com/embed/smLEQsRMnc8?feature=share", icon: "fa-dumbbell" },
  extensionesVariantes: { id: "extensionesVariantes", name: "Extensiones (variantes)", video: "https://www.youtube.com/embed/S1mPrwz8JWI?feature=share", icon: "fa-dumbbell" },
  fondos: { id: "fondos", name: "Fondos", video: "https://www.youtube.com/embed/gUHLi_SM6IE?feature=share", icon: "fa-dumbbell" },
  patadaBurroVariantes: { id: "patadaBurroVariantes", name: "Patada de Burro (variantes)", video: "https://www.youtube.com/embed/sYk-67UhxJk?feature=share", icon: "fa-dumbbell" },

  jalonDorsalera: { id: "jalonDorsalera", name: "Jalón en Dorsalera", video: VIDEO.latPulldown, image: "assets/rutina-1/rutina-2/jalon-dorsalera.webp" },
  remoBajoPoleaBarra: { id: "remoBajoPoleaBarra", name: "Remo Bajo Polea con Barra", video: VIDEO.bentOverRow, image: "assets/rutina-1/rutina-2/remo-bajo-polea.gif" },
  remoBarra: { id: "remoBarra", name: "Remo con Barra", video: VIDEO.bentOverRow, icon: "fa-child-reaching" },
  pulloverDisco: { id: "pulloverDisco", name: "Pullover con Disco", video: VIDEO.latPulldown, icon: "fa-child-reaching" },
  remoUnBrazo: { id: "remoUnBrazo", name: "Remo a 1 Brazo", video: VIDEO.bentOverRow, icon: "fa-child-reaching" },
  remoTRX: { id: "remoTRX", name: "Remo en TRX", video: "https://www.youtube.com/embed/kg47LO58nwg?feature=share", icon: "fa-child-reaching" },
  remoBajoPoleaVariante: { id: "remoBajoPoleaVariante", name: "Remo Bajo en Polea / Variante", video: "https://www.youtube.com/embed/_hBGbFTCmf4", icon: "fa-child-reaching" },
  remoUnBrazoManc: { id: "remoUnBrazoManc", name: "Remo a un Brazo con Mancuerna", video: "https://www.youtube.com/embed/OoG6XtJeygk?feature=share", icon: "fa-child-reaching" },
  pulloverBanco: { id: "pulloverBanco", name: "Pullover en Banco", video: "https://www.youtube.com/embed/iu-dqBw_DKs", icon: "fa-child-reaching" },
  pulloverPolea: { id: "pulloverPolea", name: "Pullover en Polea", video: "https://www.youtube.com/embed/oOmDvbqJj-Q?feature=share", icon: "fa-child-reaching" },
  remoBajo: { id: "remoBajo", name: "Remo Bajo", video: VIDEO.bentOverRow, icon: "fa-child-reaching" },
  remoUnaManoManc: { id: "remoUnaManoManc", name: "Remo a una Mano con Mancuerna", video: VIDEO.bentOverRow, icon: "fa-child-reaching" },
  remoUnBrazoPolea: { id: "remoUnBrazoPolea", name: "Remo a un Brazo en Polea", video: "https://www.youtube.com/embed/n4v_BwenvWc?feature=share", icon: "fa-child-reaching" },
  jalon: { id: "jalon", name: "Jalón", video: VIDEO.latPulldown, icon: "fa-child-reaching" },
  remoT: { id: "remoT", name: "Remo T", video: "https://www.youtube.com/embed/uLr8HcW_7ig?feature=share", icon: "fa-child-reaching" },
  remoAlMenton: { id: "remoAlMenton", name: "Remo al Mentón", video: "https://www.youtube.com/embed /nLxVfDsWlzc?feature=share", icon: "fa-child-reaching" },
  remoSoga: { id: "remoSoga", name: "Remo con Soga", video: "https://www.youtube.com/embed/whsueerZhMs?feature=share", icon: "fa-child-reaching" },
  jalonesPecho: { id: "jalonesPecho", name: "Jalones al Pecho", video: "https://www.youtube.com/embed/pAKDnIF7xMM?feature=share", icon: "fa-child-reaching" },
  remoPoleaBarra: { id: "remoPoleaBarra", name: "Remo con Polea o con Barra", video: VIDEO.bentOverRow, icon: "fa-child-reaching" },
  pulloverBancoPolea: { id: "pulloverBancoPolea", name: "Pullover en Banco o con Polea", video: "https://www.youtube.com/embed/iu-dqBw_DKs", icon: "fa-child-reaching" },

  absSuperioresDisco: { id: "absSuperioresDisco", name: "Superiores con Disco", video: "https://www.youtube.com/embed/crINlm-Vb9s", image: "assets/rutina-1/rutina-1/abs-superiores-disco.gif" },
  absInferiores: { id: "absInferiores", name: "Inferiores", video: "https://www.youtube.com/embed/6NA99YASwd8?feature=share", image: "assets/rutina-1/rutina-2/abs-inferiores.gif" },
  absSuperiores: { id: "absSuperiores", name: "Superiores", video: VIDEO.sitUps, icon: "fa-shield-halved" },
  canasta: { id: "canasta", name: "Canasta", video: "https://www.youtube.com/embed/dTJhFFyLBOU?feature=share", icon: "fa-shield-halved" },
  elevacionesPiernas: { id: "elevacionesPiernas", name: "Elevaciones de Piernas", video: VIDEO.legRaises, icon: "fa-shield-halved" },
  russianTwist: { id: "russianTwist", name: "Russian Twist", video: "https://www.youtube.com/embed/99T1EfpMwPA", icon: "fa-shield-halved" },
  plancha4x15: { id: "plancha4x15", name: "Plancha 4x15", video: "https://www.youtube.com/embed/3AM7L2k7BEw?feature=share", icon: "fa-shield-halved" },
  superioresInferiores: { id: "superioresInferiores", name: "Superiores e Inferiores", video: "https://www.youtube.com/embed/H4oKxaqkARI?feature=share", icon: "fa-shield-halved" },
  absPoleaSueloColgado: { id: "absPoleaSueloColgado", name: "En Polea, Suelo o Colgado", video: VIDEO.hangingCrunches, icon: "fa-shield-halved" },
  superioresDiscoTijeras: { id: "superioresDiscoTijeras", name: "Superiores con Disco y Tijeras", video: "https://www.youtube.com/embed/h-pfuAkTbSg", icon: "fa-shield-halved" },
  oblicuosSuelo: { id: "oblicuosSuelo", name: "Oblicuos en Suelo", video: "https://www.youtube.com/embed/buDC4qUuTFk?feature=share", icon: "fa-shield-halved" },
  absVariantes: { id: "absVariantes", name: "Variantes (superiores, oblicuos e inferiores)", video: "https://www.youtube.com/embed/I7zUPa00uwg?feature=share", icon: "fa-shield-halved" }
};

const ROUTINES = {
  dia1: {
    id: "dia1",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Piernas Delanteras / Aductores", exercises: ["sentadilla", "sentadillaSissy", "sentadillaPendular", "sillonCuadriceps", "prensa"] },
          { name: "Hombros", exercises: ["pressMilitarManc", "vuelosLaterales"] },
          { name: "Pecho", exercises: ["pressBancoManc"] },
          { name: "Bíceps", exercises: ["curlAlternadoManc"] },
          { name: "Abs", exercises: ["absSuperioresDisco"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["jalonDorsalera", "remoBajoPoleaBarra"] },
          { name: "Tríceps", exercises: ["pressSoga"] },
          { name: "Pierna Trasera / Glúteos / Femorales", exercises: ["pesoMuertoManc", "pesoMuertoPolea", "camillaFemorales", "patadaGluteos", "elevacionCadera"] },
          { name: "Gemelos", exercises: ["sillonGemelosInferiores"] },
          { name: "Abs", exercises: ["absInferiores"] }
        ]
      }
    }
  },
  dia2: {
    id: "dia2",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Piernas Delanteras / Aductores", exercises: ["sillonCuadriceps", "sentadilla", "sentadillaSumo"] },
          { name: "Hombros", exercises: ["vuelosLateralesManc", "vuelosFrontalesDisco", "pressMilitar"] },
          { name: "Pecho", exercises: ["hammer", "pressPechoMaquina"] },
          { name: "Bíceps", exercises: ["curlAlternado", "curl", "curl21"] },
          { name: "Abs", exercises: ["absSuperiores"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["jalonDorsalera", "remoBarra", "pulloverDisco", "remoUnBrazo"] },
          { name: "Tríceps", exercises: ["pressBarra", "rompeCraneo", "patadaBurro"] },
          { name: "Pierna Trasera / Glúteos", exercises: ["camillaFemorales", "pesoMuerto", "prensaPiesArriba", "elevacionCadera", "sentadillaBulgaria"] },
          { name: "Gemelos", exercises: ["paradoManc", "sillonGemelos"] },
          { name: "Abs", exercises: ["absInferiores"] }
        ]
      }
    }
  },
  dia3: {
    id: "dia3",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pierna Frontal", exercises: ["sentadillaPendular", "sentadillaSissy", "prensa", "sillonCuadriceps", "sentadillaSumo"] },
          { name: "Hombros", exercises: ["vuelosLateralesFrontales", "posterioresPoleaSoga"] },
          { name: "Pectoral", exercises: ["pressBancoMancuerna"] },
          { name: "Tríceps", exercises: ["pressTrasNuca"] },
          { name: "Abs", exercises: ["canasta"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pierna Trasera", exercises: ["pesoMuertoMancuerna", "pesoMuertoPolea", "sillonFemorales", "sentadillaBelt"] },
          { name: "Glúteos", exercises: ["patadaGluteoManc", "elevacionCadera", "desplantesHammer"] },
          { name: "Espalda", exercises: ["remoTRX", "jalonDorsalera", "remoBajoPoleaVariante"] },
          { name: "Tríceps", exercises: ["curlTironSoga"] },
          { name: "Abs", exercises: ["elevacionesPiernas"] }
        ]
      }
    }
  },
  dia4: {
    id: "dia4",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pectoral", exercises: ["pressBanco", "hammer", "apertura"] },
          { name: "Tríceps", exercises: ["pressTrasNucaManc", "pressPoleaSoga"] },
          { name: "Hombros", exercises: ["vuelosLateralesFrontales", "extensionesLaterales", "pressMilitar"] },
          { name: "Pierna Frontal", exercises: ["sillonCuadriceps", "prensa", "sentadillaSumo"] },
          { name: "Abs", exercises: ["canasta"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["remoBarra", "jalonDorsalera", "remoUnBrazoManc", "pulloverBanco"] },
          { name: "Bíceps", exercises: ["curlArana", "curlMesero", "curlBarra"] },
          { name: "Pierna Trasera", exercises: ["pesoMuerto", "camillaFemorales", "pantorrillasSillonGemelos"] },
          { name: "Glúteos", exercises: ["elevacionCadera"] },
          { name: "Abs", exercises: ["russianTwist"] }
        ]
      }
    }
  },
  dia5: {
    id: "dia5",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pectoral", exercises: ["aperturaBancoPlano", "pressInclinadoManc", "pressBanca"] },
          { name: "Tríceps", exercises: ["fondo"] },
          { name: "Hombros", exercises: ["vuelosFrontales", "vuelosLaterales", "pressArnold", "posteriores"] },
          { name: "Pierna Frontal", exercises: ["sillonCuadriceps", "sentadillaSmith", "zancadas"] },
          { name: "Abs", exercises: ["plancha4x15"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["pulloverPolea", "jalonDorsalera", "remoBajo", "remoUnaManoManc"] },
          { name: "Bíceps", exercises: ["curl21", "curlBarraWScott", "curlMartillo"] },
          { name: "Pierna Trasera", exercises: ["pesoMuertoBarra", "sillonFemorales"] },
          { name: "Glúteos", exercises: ["elevacionCadera", "sentadilla", "prensaCostado"] },
          { name: "Abs", exercises: ["superioresInferiores"] }
        ]
      }
    }
  },
  dia6: {
    id: "dia6",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pectoral", exercises: ["crucePoleas", "pressPlanoSmith", "pressInclinado"] },
          { name: "Tríceps", exercises: ["extensionesPoleaTrasNuca", "pressInvertido", "patadaBurro"] },
          { name: "Hombros", exercises: ["frontalesBarra", "posteriores", "lateralesPolea"] },
          { name: "Pierna Frontal", exercises: ["sentadillaSmithJaula", "sentadillaHammer", "sentadillaBelt"] },
          { name: "Abs", exercises: ["elevacionesPiernas"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["remoUnBrazoPolea", "jalon", "remoT", "remoAlMenton"] },
          { name: "Bíceps", exercises: ["curlBarra", "curlAlternado", "curlRotador"] },
          { name: "Pierna Trasera", exercises: ["pesoMuertoVariantes", "sillonFemorales"] },
          { name: "Glúteos", exercises: ["elevacionCaderaVariantes", "patadaGluteosVariantes", "flexionEspaldaPolea", "escalon"] },
          { name: "Abs", exercises: ["absPoleaSueloColgado"] }
        ]
      }
    }
  },
  dia7: {
    id: "dia7",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-dumbbell",
        groups: [
          { name: "Pectoral", exercises: ["hammer", "pressBanco"] },
          { name: "Tríceps", exercises: ["pressCerrado", "pressUnBrazo", "extensionesSogaBarra"] },
          { name: "Hombros", exercises: ["pressMaquina", "posterioresMancuerna", "jalonesCara"] },
          { name: "Pierna Frontal", exercises: ["sentadillaFrontalManc", "sentadillaSumoSmith", "zancadas"] },
          { name: "Abs", exercises: ["superioresDiscoTijeras"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-dumbbell",
        groups: [
          { name: "Espalda", exercises: ["remoSoga", "jalonesPecho", "remoBajo", "remoT"] },
          { name: "Bíceps", exercises: ["curlBarraPolea", "curl21Mancuerna", "curlArana"] },
          { name: "Pierna Trasera", exercises: ["sillonFemorales", "pesoMuertoVariantes", "elevacionCadera"] },
          { name: "Glúteos", exercises: ["prensaCostado", "patadaGluteosMulcadera", "buenDiaHammer"] },
          { name: "Abs", exercises: ["oblicuosSuelo"] }
        ]
      }
    }
  },
  plus: {
    id: "plus",
    routines: {
      r1: {
        id: "r1",
        name: "Rutina 1",
        icon: "fa-star",
        groups: [
          { name: "Espalda", exercises: ["remoPoleaBarra", "pulloverBancoPolea", "jalonDorsalera"] },
          { name: "Bíceps", exercises: ["curlMancuernas", "curlMartillo"] },
          { name: "Pierna Trasera", exercises: ["sillonFemorales", "pesoMuertoVariantes", "pantorrillasVariantes"] },
          { name: "Glúteos", exercises: ["patadaGluteosVariantes", "escalon", "sentadillaBulgaria"] },
          { name: "Abs", exercises: ["absPoleaSueloColgado"] }
        ]
      },
      r2: {
        id: "r2",
        name: "Rutina 2",
        icon: "fa-star",
        groups: [
          { name: "Pectoral", exercises: ["pressPlano", "crucePoleas", "pressInclinado"] },
          { name: "Tríceps", exercises: ["extensionesVariantes", "fondos", "patadaBurroVariantes"] },
          { name: "Hombros", exercises: ["lateralesVariantes", "frontalesVariantes", "posterioresVariantes"] },
          { name: "Pierna Frontal", exercises: ["sentadillaHammer", "sentadillaSissy", "sentadilla"] },
          { name: "Abs", exercises: ["absVariantes"] }
        ]
      }
    }
  }
};



