const questions = [

{
id: 1,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Cómo se denomina la fase anterior a la cirugía?",
options: ["Postoperatorio","Preoperatorio","Intraoperatorio","Reanimación"],
correct: 1
},

{
id: 2,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué fase ocurre durante la intervención quirúrgica?",
options: ["Postoperatorio","Preoperatorio","Intraoperatorio","Alta médica"],
correct: 2
},

{
id: 3,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué fase sucede después de la cirugía?",
options: ["Diagnóstica","Intraoperatoria","Preoperatoria","Postoperatoria"],
correct: 3
},

{
id: 4,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Dónde se realizan los procedimientos quirúrgicos hospitalarios?",
options: ["Consulta externa","Domicilio","Quirófano","Laboratorio"],
correct: 2
},

{
id: 5,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué tipo de cirugía suele realizarse con anestesia local?",
options: ["Mayor","Torácica","Menor ambulatoria","Cardíaca"],
correct: 2
},

{
id: 6,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía puede aplazarse sin riesgo inmediato?",
options: ["Urgente","Electiva","Séptica","Inmediata"],
correct: 1
},

{
id: 7,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía se realiza para conservar la vida del paciente?",
options: ["Electiva","Estética","Urgente","Ambulatoria"],
correct: 2
},

{
id: 8,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía busca mejorar la autoestima del paciente?",
options: ["Curativa","Urgente","Exploratoria","Electiva"],
correct: 3
},

{
id: 9,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Cómo se clasifica una cirugía destinada a extirpar un órgano enfermo?",
options: ["Paliativa","Curativa","Constructiva","Diagnóstica"],
correct: 1
},

{
id: 10,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía restaura tejidos dañados?",
options: ["Exploratoria","Reparadora","Séptica","Urgente"],
correct: 1
},

{
id: 11,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué tipo de cirugía tiene mayor riesgo de infección?",
options: ["Limpia","Séptica","Electiva","Constructiva"],
correct: 1
},

{
id: 12,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía se usa para aliviar síntomas sin curar la enfermedad?",
options: ["Curativa","Paliativa","Diagnóstica","Estética"],
correct: 1
},

{
id: 13,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué cirugía se realiza para confirmar un diagnóstico?",
options: ["Paliativa","Constructiva","Diagnóstica","Curativa"],
correct: 2
},

{
id: 14,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Cómo se llama la cirugía que explora estructuras internas?",
options: ["Exploratoria","Electiva","Ambulatoria","Séptica"],
correct: 0
},

{
id: 15,
category: "Perioperatorio",
difficulty: "easy",
q: "¿Qué ejemplo corresponde a cirugía necesaria?",
options: ["Cirugía estética","Extracción dental","Cataratas","Tatuaje"],
correct: 2
},

{
id: 16,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué asistencia incluye todos los cuidados del paciente quirúrgico?",
options: ["Atención primaria","Asistencia perioperatoria","Rehabilitación","Hospitalización"],
correct: 1
},

{
id: 17,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía se considera limpia-contaminada?",
options: ["Sin apertura de vísceras","Con apertura controlada","Con pus","Con necrosis"],
correct: 1
},

{
id: 18,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía incluye reconstrucciones corporales?",
options: ["Constructiva","Exploratoria","Séptica","Electiva"],
correct: 0
},

{
id: 19,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía se realiza en un corto periodo de tiempo?",
options: ["Electiva","Ambulatoria","Urgente","Diagnóstica"],
correct: 2
},

{
id: 20,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía puede requerir atención en 24-30 horas?",
options: ["Urgencia mediata","Electiva","Curativa","Plástica"],
correct: 0
},

{
id: 21,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía controla una hemorragia interna inmediata?",
options: ["Electiva","Urgencia inmediata","Ambulatoria","Exploratoria"],
correct: 1
},

{
id: 22,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué clasificación depende del riesgo de infección?",
options: ["Urgente","Limpia","Curativa","Electiva"],
correct: 1
},

{
id: 23,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía pertenece a la zona corporal hepatobiliar?",
options: ["Tiroides","Hígado","Ojo","Piel"],
correct: 1
},

{
id: 24,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué tipo de anestesia se usa habitualmente en cirugía menor?",
options: ["General","Raquídea","Local","Epidural"],
correct: 2
},

{
id: 25,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué cirugía puede realizarse en régimen ambulatorio?",
options: ["Neurocirugía","Cirugía menor","Trasplante","Cardíaca"],
correct: 1
},

{
id: 26,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué intervención busca eliminar un tumor?",
options: ["Paliativa","Ablativa","Estética","Exploratoria"],
correct: 1
},

{
id: 27,
category: "Perioperatorio",
difficulty: "medium",
q: "¿Qué tipo de cirugía incluye trasplantes?",
options: ["Finalidad general","Riesgo séptico","Urgencia","Localización"],
correct: 0
},

{
id: 28,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué cirugía tiene como finalidad restaurar funciones alteradas?",
options: ["Reparadora","Urgente","Contaminada","Diagnóstica"],
correct: 0
},

{
id: 29,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué cirugía se realiza para estudiar órganos internos?",
options: ["Exploratoria","Paliativa","Electiva","Curativa"],
correct: 0
},

{
id: 30,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué tipo de cirugía implica contaminación importante?",
options: ["Limpia","Contaminada","Electiva","Constructiva"],
correct: 1
},

{
id: 31,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué cirugía incluye eliminación de cicatrices?",
options: ["Curativa","Paliativa","Reparadora","Exploratoria"],
correct: 2
},

{
id: 32,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué clasificación quirúrgica contempla la cirugía vascular?",
options: ["Tiempo","Finalidad","Zona corporal","Riesgo"],
correct: 2
},

{
id: 33,
category: "Perioperatorio",
difficulty: "hard",
q: "¿Qué cirugía busca aliviar síntomas en enfermedades avanzadas?",
options: ["Curativa","Paliativa","Exploratoria","Séptica"],
correct: 1
},

{
id: 34,
category: "Drenajes",
difficulty: "easy",
q: "¿Cuál es la finalidad principal de un drenaje quirúrgico?",
options: ["Aumentar sangrado","Eliminar líquidos","Cerrar heridas","Reducir anestesia"],
correct: 1
},

{
id: 35,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje funciona por gravedad?",
options: ["Redón","Penrose","Jackson Pratt","Aspirativo"],
correct: 1
},

{
id: 36,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje se considera pasivo?",
options: ["Redón","Aspirativo","Penrose","Vacuum"],
correct: 2
},

{
id: 37,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje utiliza presión negativa?",
options: ["Penrose","Tejadillo","Redón","Gasa"],
correct: 2
},

{
id: 38,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué material suele utilizarse en drenajes Penrose?",
options: ["Metal","Látex","Vidrio","Madera"],
correct: 1
},

{
id: 39,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje permite salida de secreciones al exterior?",
options: ["Activo","Pasivo","Cerrado","Interno"],
correct: 1
},

{
id: 40,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué debe vigilar el TCAE en un drenaje?",
options: ["Color cabello","Cantidad drenada","Altura paciente","Edad familiar"],
correct: 1
},

{
id: 41,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje se usa frecuentemente tras cirugía abdominal?",
options: ["Penrose","Redón","Tubo endotraqueal","Mascarilla"],
correct: 1
},

{
id: 42,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje funciona mediante aspiración continua?",
options: ["Pasivo","Capilar","Activo","Simple"],
correct: 2
},

{
id: 43,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué aspecto debe registrarse en un drenaje?",
options: ["Cantidad","Peinado","Peso bata","Temperatura ambiente"],
correct: 0
},

{
id: 44,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje pleural evacua aire o líquido torácico?",
options: ["Redón","Torácico","Penrose","Tejadillo"],
correct: 1
},

{
id: 45,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué drenaje utiliza el sistema cerrado?",
options: ["Redón","Gasas","Penrose","Tejadillo"],
correct: 0
},

{
id: 46,
category: "Drenajes",
difficulty: "easy",
q: "¿Qué característica tiene un drenaje pasivo?",
options: ["Necesita motor","Funciona por gravedad","Usa batería","Produce vacío"],
correct: 1
},

{
id: 47,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje se usa en cirugía biliar?",
options: ["Kher","Redón","Penrose","Robinson"],
correct: 0
},

{
id: 48,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué debe evitarse al manipular drenajes?",
options: ["Asepsia","Tirones","Registro","Observación"],
correct: 1
},

{
id: 49,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje puede obstruirse por coágulos?",
options: ["Todos","Solo Penrose","Solo gasas","Ninguno"],
correct: 0
},

{
id: 50,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué sistema utiliza botella colectora?",
options: ["Redón","Gasa","Tejadillo","Penrose"],
correct: 0
},

{
id: 51,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué color puede indicar hemorragia activa en drenaje?",
options: ["Rojo intenso","Blanco","Transparente","Verde claro"],
correct: 0
},

{
id: 52,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje permite salida continua sin aspiración?",
options: ["Pasivo","Activo","Vacuum","Eléctrico"],
correct: 0
},

{
id: 53,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué complicación puede causar un drenaje obstruido?",
options: ["Acumulación líquidos","Hipotermia","Miopía","Bradicardia"],
correct: 0
},

{
id: 54,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje suele colocarse en heridas profundas?",
options: ["Redón","Gasa","Esparadrapo","Compresa"],
correct: 0
},

{
id: 55,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué debe comprobarse en un drenaje aspirativo?",
options: ["Vacío","Color uñas","Pulso radial","Peso paciente"],
correct: 0
},

{
id: 56,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje funciona mediante capilaridad?",
options: ["Penrose","Tejadillo","Activo","Vacuum"],
correct: 1
},

{
id: 57,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje evacua secreciones postquirúrgicas?",
options: ["Nasal","Quirúrgico","Auditivo","Ocular"],
correct: 1
},

{
id: 58,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué debe mantenerse por debajo de la herida?",
options: ["Recolector","Cabecero","Monitor","Guantes"],
correct: 0
},

{
id: 59,
category: "Drenajes",
difficulty: "medium",
q: "¿Qué drenaje puede ser tubular?",
options: ["Kher","Venda","Compresa","Esparadrapo"],
correct: 0
},

{
id: 60,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué drenaje se emplea frecuentemente tras mastectomía?",
options: ["Redón","Penrose","Tejadillo","Gasa"],
correct: 0
},

{
id: 61,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué signo puede indicar infección en drenaje?",
options: ["Secreción purulenta","Líquido claro","Aire","Vacío correcto"],
correct: 0
},

{
id: 62,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué función tiene el drenaje pleural?",
options: ["Aumentar presión","Eliminar aire","Cerrar bronquios","Reducir pulso"],
correct: 1
},

{
id: 63,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué drenaje puede conectarse a aspiración externa?",
options: ["Activo","Pasivo","Capilar","Simple"],
correct: 0
},

{
id: 64,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué actuación favorece prevención infecciones?",
options: ["Técnica aséptica","Manipular sin guantes","Abrir sistema","Desconectar drenaje"],
correct: 0
},

{
id: 65,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué debe valorarse además de cantidad drenada?",
options: ["Color y olor","Peinado","Altura","Peso bata"],
correct: 0
},

{
id: 66,
category: "Drenajes",
difficulty: "hard",
q: "¿Qué drenaje utiliza tubo en T en vía biliar?",
options: ["Kher","Penrose","Redón","Robinson"],
correct: 0
},

{
id: 67,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué glándula se conoce como glándula maestra?",
options: ["Tiroides","Hipófisis","Páncreas","Suprarrenal"],
correct: 1
},

{
id: 68,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona regula la glucosa en sangre?",
options: ["Insulina","Melatonina","TSH","Oxitocina"],
correct: 0
},

{
id: 69,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué glándula produce insulina?",
options: ["Tiroides","Hipófisis","Páncreas","Pineal"],
correct: 2
},

{
id: 70,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona favorece entrada de glucosa en células?",
options: ["Cortisol","Insulina","Adrenalina","TSH"],
correct: 1
},

{
id: 71,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué glándula produce hormonas tiroideas?",
options: ["Pineal","Hipófisis","Tiroides","Paratiroides"],
correct: 2
},

{
id: 72,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona participa en el parto?",
options: ["Oxitocina","Glucagón","TSH","ACTH"],
correct: 0
},

{
id: 73,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona aumenta glucosa en sangre?",
options: ["Insulina","Glucagón","Melatonina","Oxitocina"],
correct: 1
},

{
id: 74,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué estructura controla la hipófisis?",
options: ["Colon","Hipotálamo","Pulmón","Riñón"],
correct: 1
},

{
id: 75,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona regula el crecimiento corporal?",
options: ["GH","TSH","ADH","ACTH"],
correct: 0
},

{
id: 76,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona disminuye eliminación de agua?",
options: ["ADH","Glucagón","Tiroxina","Insulina"],
correct: 0
},

{
id: 77,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué glándulas se sitúan sobre los riñones?",
options: ["Pineales","Tiroides","Suprarrenales","Salivales"],
correct: 2
},

{
id: 78,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona regula metabolismo basal?",
options: ["Tiroxina","Insulina","Progesterona","GH"],
correct: 0
},

{
id: 79,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona produce la glándula pineal?",
options: ["Melatonina","Insulina","TSH","ACTH"],
correct: 0
},

{
id: 80,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué hormona se relaciona con estrés?",
options: ["Cortisol","Insulina","Oxitocina","Progesterona"],
correct: 0
},

{
id: 81,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona estimula la tiroides?",
options: ["TSH","GH","ADH","LH"],
correct: 0
},

{
id: 82,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona produce la neurohipófisis?",
options: ["ADH","Insulina","Cortisol","T3"],
correct: 0
},

{
id: 83,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona estimula corteza suprarrenal?",
options: ["ACTH","TSH","GH","PRL"],
correct: 0
},

{
id: 84,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona participa en lactancia?",
options: ["Prolactina","Cortisol","ADH","Tiroxina"],
correct: 0
},

{
id: 85,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona sexual masculina producen testículos?",
options: ["Estrógeno","Progesterona","Testosterona","TSH"],
correct: 2
},

{
id: 86,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona femenina prepara útero para embarazo?",
options: ["Progesterona","Insulina","ACTH","ADH"],
correct: 0
},

{
id: 87,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona regula equilibrio hídrico?",
options: ["ADH","GH","TSH","FSH"],
correct: 0
},

{
id: 88,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué órgano endocrino regula calcio sanguíneo?",
options: ["Paratiroides","Colon","Hígado","Bazo"],
correct: 0
},

{
id: 89,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué alteración produce déficit de insulina?",
options: ["Hipotiroidismo","Diabetes","Anemia","Hipotensión"],
correct: 1
},

{
id: 90,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona aumenta durante situaciones de alarma?",
options: ["Adrenalina","Melatonina","Insulina","Progesterona"],
correct: 0
},

{
id: 91,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona regula crecimiento óseo?",
options: ["GH","TSH","ACTH","LH"],
correct: 0
},

{
id: 92,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué glándula controla ritmos sueño-vigilia?",
options: ["Pineal","Tiroides","Hipófisis","Suprarrenal"],
correct: 0
},

{
id: 93,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué hormona pancreática tiene efecto opuesto a insulina?",
options: ["TSH","Glucagón","ADH","GH"],
correct: 1
},

{
id: 94,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué glándula secreta cortisol?",
options: ["Suprarrenal","Tiroides","Páncreas","Hipófisis"],
correct: 0
},

{
id: 95,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué sistema coordina hormonas y funciones corporales?",
options: ["Digestivo","Endocrino","Respiratorio","Locomotor"],
correct: 1
},

{
id: 96,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué hormona favorece reabsorción renal de agua?",
options: ["ADH","TSH","ACTH","FSH"],
correct: 0
},

{
id: 97,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué hormona interviene en contracciones uterinas?",
options: ["Oxitocina","Insulina","Melatonina","GH"],
correct: 0
},

{
id: 98,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué glándula participa en metabolismo energético?",
options: ["Tiroides","Bazo","Colon","Apéndice"],
correct: 0
},

{
id: 99,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué hormona se libera ante hipoglucemia?",
options: ["Glucagón","Insulina","Progesterona","TSH"],
correct: 0
},

{
id: 100,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué hormona hipofisaria estimula ovarios y testículos?",
options: ["Gonadotropinas","Melatonina","Cortisol","Insulina"],
correct: 0
}

];






