"use strict";

// Español es el idioma inicial. Los textos originales permanecen en el DOM para
// poder volver a ellos sin reconstruir las animaciones ni las fichas abiertas.
window.PortfolioI18n = (() => {
  const normalize = (value) => value.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  const pairs = [
    // Navegación, portada y marquesina.
    ["Idioma", "Language"],
    ["Español", "Spanish"],
    ["Abrir menú", "Open menu"],
    ["Cerrar menú", "Close menu"],
    ["Identidad", "Identity"],
    ["Concepto", "Concept"],
    ["Historia", "Story"],
    ["Proyectos", "Projects"],
    ["Contacto", "Contact"],
    ["01 Portada", "01 Home"],
    ["02 Identidad", "02 Identity"],
    ["03 Concepto", "03 Concept"],
    ["05 Proyectos", "05 Projects"],
    ["06 Contacto", "06 Contact"],
    ["Diseñadora gráfica | Ilustradora", "Graphic designer | Illustrator"],
    ["A través de marcas, imágenes e historias,", "Through brands, images and stories,"],
    ["te comparto mi manera de diseñar.", "I share my way of designing."],
    ["¡Hola!", "Hello!"],
    ["Ver proyectos", "View projects"],
    ["Diseño gráfico", "Graphic design"],
    ["Branding", "Branding"],
    ["Ilustración", "Illustration"],
    ["Ideas con intención", "Ideas with intention"],

    // Identidad, concepto, historia y contacto.
    ["Identidad de marca", "Brand identity"],
    ["Una marca con mi nombre", "A brand that bears my name"],
    ["Erika Polanco es una marca personal construida a partir de mi propia identidad como diseñadora gráfica e ilustradora. Utilizar mi nombre representa una decisión consciente de vincular directamente mi trabajo, mis valores y mi trayectoria profesional.", "Erika Polanco is a personal brand built around my identity as a graphic designer and illustrator. Using my name is a conscious choice to connect my work, values and professional journey."],
    ["La marca busca consolidar una identidad auténtica y reconocible que evolucione conmigo, permitiéndome explorar diferentes disciplinas creativas sin perder una voz propia.", "The brand aims to establish an authentic, recognizable identity that evolves with me, allowing me to explore different creative disciplines while keeping a voice of my own."],
    ["Erika de niña, en estampilla", "Erika as a child, in a postage stamp"],
    ["Concepto de marca", "Brand concept"],
    ["El diseño como herramienta para comunicar", "Design as a tool for communication"],
    ["Entiendo el diseño como una herramienta para comunicar ideas, resolver necesidades y construir conexiones significativas. Cada proyecto requiere una mirada particular, capaz de comprender su contexto y transformar conceptos en soluciones visuales.", "I see design as a tool for communicating ideas, meeting needs and building meaningful connections. Each project calls for a distinct perspective that understands its context and turns concepts into visual solutions."],
    ["No busco definir mi trabajo mediante un único estilo, sino a través de la intención que sostiene cada decisión.", "I do not define my work by a single style, but by the intention behind each decision."],
    ["Principio", "Principle"],
    ["Versatilidad", "Versatility"],
    ["Cada proyecto pide una mirada particular, no una fórmula.", "Each project calls for its own perspective, not a formula."],
    ["Exploración", "Exploration"],
    ["Comprender el contexto antes de transformarlo en imagen.", "Understanding the context before turning it into an image."],
    ["Criterio creativo", "Creative judgment"],
    ["Una razón detrás de cada propuesta.", "A reason behind every idea."],
    ["Una identidad en constante evolución", "An identity in constant evolution"],
    ["Mi trayectoria en el diseño gráfico ha sido un proceso de exploración y aprendizaje. La curiosidad me ha llevado a trabajar con diferentes disciplinas, desde la ilustración y el diseño editorial hasta la identidad visual y el packaging.", "My journey in graphic design has been a process of exploration and learning. Curiosity has led me to work across disciplines, from illustration and editorial design to visual identity and packaging."],
    ["Con el tiempo, he comprendido que ser versátil no significa carecer de una identidad propia. Al contrario, mi identidad se encuentra en la manera en que observo, investigo, experimento y tomo decisiones.", "Over time, I have learned that versatility does not mean lacking an identity. My identity lies in the way I observe, research, experiment and make decisions."],
    ["Erika Polanco representa ese recorrido: una diseñadora que continúa aprendiendo, transformándose y construyendo una práctica creativa donde cada proyecto tiene un propósito.", "Erika Polanco represents that journey: a designer who keeps learning, evolving and building a creative practice in which every project has a purpose."],
    ["No me define un solo estilo, sino mi manera de entender y resolver el diseño.", "A single style does not define me; the way I understand and solve design challenges does."],
    ["Conoce algunos de mis", "Explore some of my"],
    ["IDENTIDAD VISUAL, ILUSTRACIÓN, DISEÑO EDITORIAL, DE INFORMACIÓN Y PACKAGING", "VISUAL IDENTITY, ILLUSTRATION, EDITORIAL AND INFORMATION DESIGN, AND PACKAGING"],
    ["Escríbeme", "Get in touch"],
    ["Desarrollemos", "Let's develop"],
    ["tus ideas", "your ideas"],
    ["Información legal", "Legal information"],
    ["Escarabajo en ASCII", "ASCII beetle"],

    // Disciplinas, colecciones y fichas de proyecto.
    ["Cuatro disciplinas · Una identidad", "Four disciplines · One identity"],
    ["Diferentes formas,", "Different forms,"],
    ["funciones extraordinarias.", "extraordinary functions."],
    ["Cada escarabajo representa una dimensión de mi práctica. Elige uno para entrar en su colección.", "Each beetle represents a dimension of my practice. Choose one to explore its collection."],
    ["Diseño para", "Design for"],
    ["el aprendizaje", "learning"],
    ["la experiencia de producto", "the product experience"],
    ["la construcción de identidad", "building identity"],
    ["la expresión narrativa", "narrative expression"],
    ["Ilustración educativa, señalética, diseño de información y recursos visuales para transmitir conocimientos.", "Educational illustration, signage, information design and visual resources that share knowledge."],
    ["Packaging, diseño de empaques, presentación de productos y construcción de experiencias visuales alrededor de un producto.", "Packaging, product presentation and visual experiences built around a product."],
    ["Branding, identidad visual, sistemas gráficos, construcción de marcas y comunicación visual.", "Branding, visual identity, graphic systems, brand building and visual communication."],
    ["Ilustración aplicada, creación de personajes, narrativa visual, exploración gráfica y expresión artística.", "Applied illustration, character creation, visual storytelling, graphic exploration and artistic expression."],
    ["Entrar", "Explore"],
    ["Las cuatro disciplinas", "All four disciplines"],
    ["Cambiar de disciplina", "Switch discipline"],
    ["Ver proyecto", "View project"],
    // Descripciones de los proyectos.
    ["Diseñé Garras y Bigotes, un libro infantil que comienza con los grandes felinos y termina con el gato doméstico. La secuencia lleva al lector del león, el tigre, la chita y el puma a un animal que quizá ve todos los días. A medida que pasan las páginas, las ilustraciones ayudan a descubrir semejanzas en sus posturas, gestos y hábitos.", "I designed Garras y Bigotes, a children's book that begins with the big cats and ends with the house cat. The sequence takes the reader from the lion, the tiger, the cheetah and the puma to an animal they may see every day. As the pages turn, the illustrations reveal similarities in their postures, gestures and habits."],
    ["Usé esa comparación para que la fascinación por los felinos salvajes se extendiera a los gatos comunes. Frente al abandono y la sobrepoblación de gatos, el libro propone acercarse a ellos con más empatía y respeto, incluidos los que viven en la calle.", "I used that comparison so that the fascination with wild cats would extend to ordinary cats. In the face of cat abandonment and overpopulation, the book invites readers to approach them with more empathy and respect, including those that live on the street."],
    ["Desarrollé el branding de Imborrable, una exposición infantil itinerante del Ministerio de Cultura con el apoyo del PNUD. El proyecto buscaba acercar a los niños a la cultura salvadoreña y ofrecerles una manera de explorar sus tradiciones a través de imágenes.", "I developed the branding for Imborrable, a traveling children's exhibition by El Salvador's Ministry of Culture with support from UNDP. The project aimed to bring children closer to Salvadoran culture and give them a way to explore its traditions through images."],
    ["Ilustré distintos elementos culturales, entre ellos las máscaras de los historiantes. Me interesaba que los niños se detuvieran en los rostros, observaran sus rasgos y se preguntaran quién usa esas máscaras y de dónde viene la tradición. Esos detalles se convirtieron en un punto de entrada para hablar de memoria cultural.", "I illustrated various cultural elements, including the masks of the historiantes. I wanted children to stop at the faces, observe their features and wonder who wears those masks and where the tradition comes from. Those details became an entry point for talking about cultural memory."],
    ["Realicé ilustraciones científicas para las carteleras educativas del Jardín Botánico La Laguna. Mi reto fue representar las especies que el jardín protege con imágenes que llamaran la atención y que, a la vez, conservaran sus rasgos distintivos.", "I created scientific illustrations for the educational signs at Jardín Botánico La Laguna. My challenge was to depict the species the garden protects with images that would catch the eye while preserving their distinctive features."],
    ["En cada ilustración procuré que se pudieran observar las formas y los detalles que ayudan a identificar la especie. La cartelera permite conocerla mediante la imagen y la información escrita, y el recorrido ofrece la posibilidad de reconocerla al verla en el propio jardín.", "In each illustration I made sure the shapes and details that help identify the species could be observed. The sign introduces each species through image and written information, and the walk through the garden offers the chance to recognize it in person."],
    ["Rediseñé el empaque de Tuareg Coco a partir del concepto «el lado más cremoso del coco». Quería conservar el reconocimiento del producto y darle al coco un papel más claro en la experiencia de apertura. Para lograrlo, trasladé al empaque el contraste entre la cáscara marrón y la pulpa blanca.", "I redesigned the Tuareg Coco packaging around the concept “the creamiest side of coconut.” I wanted to keep the product recognizable and give the coconut a clearer role in the unboxing experience. To do this, I brought the contrast between the brown shell and the white flesh into the packaging."],
    ["El exterior marrón prepara el contraste que aparece al abrirlo. El interior blanco recuerda la pulpa recién descubierta y anticipa la cremosidad del producto. Así, el concepto se comunica también con el gesto de abrir el empaque.", "The brown exterior sets up the contrast that appears when it is opened. The white interior recalls freshly revealed coconut flesh and anticipates the creaminess of the product. In this way, the concept is also communicated through the act of opening the package."],
    ["Diseñé un empaque para un kit de matcha que introduce el ritual desde el momento de abrirlo. Tomé como referencia el furoshiki, la tradición japonesa de envolver con tela. Me interesó su manera de presentar un objeto como un regalo y de darle importancia al gesto de desenvolverlo.", "I designed packaging for a matcha kit that introduces the ritual from the moment it is opened. I took inspiration from furoshiki, the Japanese tradition of wrapping with cloth. I was drawn to the way it presents an object as a gift and gives importance to the act of unwrapping it."],
    ["Llevé esa idea a la experiencia del kit. Al abrir el empaque, la persona descubre los elementos que va a usar para preparar el té. Ese primer contacto marca la transición entre recibir el kit y empezar la preparación.", "I brought that idea to the kit experience. On opening the package, the person discovers the items they will use to prepare the tea. That first contact marks the transition between receiving the kit and beginning the preparation."],
    ["Partí de la idea de una explosión de sabor para desarrollar una pieza desplegable inspirada en Arizona Watermelon Vibes. Elegí el linograbado porque sus trazos marcados y sus contrastes me permitían expresar la intensidad del sabor a sandía mediante la ilustración.", "I started from the idea of a burst of flavor to develop a fold-out piece inspired by Arizona Watermelon Vibes. I chose linocut because its bold strokes and contrasts let me express the intensity of the watermelon flavor through illustration."],
    ["La apertura forma parte de la composición. Al desplegar la pieza, los trazos y el color se extienden y la imagen gana presencia. Ese cambio de escala convierte la explosión de sabor en algo que la persona puede descubrir con sus propias manos.", "The opening is part of the composition. As the piece unfolds, the strokes and color spread out and the image gains presence. That change of scale turns the burst of flavor into something the person can discover with their own hands."],
    ["Creé Umbra con el apoyo de Se Emprende para darles una segunda vida a prendas que todavía podían aprovecharse. Me encargué de la curaduría de ropa de segunda mano para personas que querían vestirse de manera formal en la oficina y conservar su estilo personal.", "I created Umbra with support from Se Emprende to give a second life to garments that could still be worn. I curated secondhand clothing for people who wanted to dress formally for the office while keeping their personal style."],
    ["Diseñé una identidad visual limpia para generar confianza entre quienes suelen comprar fast fashion y tienen poca experiencia comprando ropa usada. Elegí el escarabajo como distintivo porque me atraía su belleza poco común, la misma cualidad que buscaba en las prendas que seleccionaba.", "I designed a clean visual identity to build trust among people who usually buy fast fashion and have little experience buying used clothing. I chose the beetle as its emblem because I was drawn to its uncommon beauty, the same quality I looked for in the garments I selected."],
    ["Renové la identidad visual de Machio, una tienda de ropa vintage y de segunda mano. Conservé los rasgos reconocibles de su logotipo para mantener la conexión con quienes ya conocían la tienda y desarrollé ilustraciones que ampliaran sus posibilidades de comunicación.", "I refreshed the visual identity of Machio, a vintage and secondhand clothing store. I kept the recognizable features of its logo to maintain the connection with those who already knew the store, and developed illustrations that broadened its ways of communicating."],
    ["Tomé como punto de partida la personalidad de las prendas. Quería que ese carácter se percibiera también en las piezas de la marca y que la identidad ayudara a presentar la compra de segunda mano como una opción cercana y confiable.", "I took the personality of the garments as my starting point. I wanted that character to come through in the brand's pieces as well, and for the identity to help present secondhand shopping as an approachable and trustworthy option."],
    ["Diseñé la identidad visual de Ambú, una revista que explora distintas comunidades y formas de vivir a través de la comida. La publicación cambia de tema entre números, lo que permite pasar, por ejemplo, de la comida cruda a las recetas a base de hojas.", "I designed the visual identity of Ambú, a magazine that explores different communities and ways of living through food. The publication changes theme from issue to issue, moving, for example, from raw food to leaf-based recipes."],
    ["El reto fue construir una identidad que pudiera acompañar esos cambios. Busqué que cada edición tuviera una personalidad acorde con su tema y que el lector pudiera reconocer a Ambú desde la portada, incluso al encontrarse con una edición completamente distinta a la anterior.", "The challenge was to build an identity that could keep up with those changes. I wanted each issue to have a personality suited to its theme, and for readers to recognize Ambú from the cover, even when they came across an issue completely different from the last."],
    ["Reinterpreté la leyenda salvadoreña de Los Cadejos como la historia de dos hermanos guardianes. Partí de mis ilustraciones para desarrollar a los personajes y exploré cómo sus posturas podían expresar distintas maneras de proteger, con la sensibilidad del Blanco y la actitud desafiante del Negro.", "I reimagined the Salvadoran legend of Los Cadejos as the story of two guardian brothers. I started from my illustrations to develop the characters and explored how their postures could express different ways of protecting, with the sensitivity of the White one and the defiant attitude of the Black one."],
    ["Fue mi primer proyecto en Maya 3D. Al pasar del dibujo al modelado, pude revisar cómo se leían las siluetas y los gestos desde distintos ángulos. El proyecto me permitió llevar mis ilustraciones del papel a otra dimensión y contar la historia a través del volumen.", "It was my first project in Maya 3D. Moving from drawing to modeling, I could check how the silhouettes and gestures read from different angles. The project let me take my illustrations from paper into another dimension and tell the story through volume."],
    ["Reinterpreté al personaje de Pollo Bonanza para una propuesta de campaña de guerrilla que anunciaba su llegada a PedidosYa. Como el público ya reconocía al personaje, el reto era aprovechar esa familiaridad y darle un papel que comunicara la novedad de inmediato.", "I reimagined the Pollo Bonanza character for a guerrilla campaign proposal announcing its arrival on PedidosYa. Since the audience already recognized the character, the challenge was to build on that familiarity and give it a role that would communicate the news immediately."],
    ["En el equipo le pusimos Bonzo y lo ilustré como repartidor. El casco y la moto ayudan a reconocer la acción, mientras que la mochila de PedidosYa conecta al personaje con el servicio que se quería promocionar.", "Our team named him Bonzo, and I illustrated him as a delivery rider. The helmet and motorbike make the action easy to recognize, while the PedidosYa backpack connects the character to the service being promoted."],
    ["Ilustré elementos de flora y fauna para las ediciones especiales Honey y Pacamara de Coffee Nest. El empaque ya tenía una ilustración de base que formaba parte de su identidad, así que trabajé a partir de ese lenguaje visual para integrar los nuevos elementos.", "I illustrated flora and fauna for Coffee Nest's Honey and Pacamara special editions. The packaging already had a base illustration that was part of its identity, so I worked from that visual language to integrate the new elements."],
    ["Mi reto fue darle a cada variedad una escena propia. Usé la flora y la fauna para introducir diferencias entre ambas ediciones y cuidé que las nuevas ilustraciones convivieran con el estilo que ya hacía reconocible al empaque.", "My challenge was to give each variety a scene of its own. I used flora and fauna to set the two editions apart and made sure the new illustrations sat comfortably with the style that already made the packaging recognizable."],
    ["Ilustré los personajes del empaque de Café Criollo para que el público salvadoreño pudiera reconocerse en ellos. Trabajé sus gestos a partir de la cercanía que se crea al encontrarse con alguien y compartir un café.", "I illustrated the characters on the Café Criollo packaging so that Salvadoran audiences could see themselves in them. I shaped their gestures around the closeness that comes from meeting someone and sharing a coffee."],
    ["Me interesaba que los personajes le dieran al empaque una manera de hablar de esa costumbre. Sus expresiones y gestos sugieren el trato familiar de esos encuentros y le dan al café un contexto que resulta cercano para quien lo elige.", "I wanted the characters to give the packaging a way to speak about that custom. Their expressions and gestures suggest the familiar warmth of those encounters and give the coffee a context that feels close to whoever chooses it."],
    ["Diseñé una propuesta de portada para El amante japonés, la novela de Isabel Allende. Elegí las cartas como elemento central porque podían sugerir un vínculo entre los personajes y despertar curiosidad por lo que se cuenta a través de ellas.", "I designed a cover proposal for The Japanese Lover, the novel by Isabel Allende. I chose the letters as the central element because they could suggest a bond between the characters and spark curiosity about what is told through them."],
    ["Mi decisión fue dejar esa relación abierta en la imagen. Al ver la portada, el lector encuentra una pista y puede preguntarse quién escribió esas cartas, a quién iban dirigidas y qué lugar ocupan en la historia. La ilustración funciona como una invitación a abrir el libro.", "I decided to leave that relationship open in the image. Looking at the cover, readers find a clue and may wonder who wrote those letters, who they were addressed to and what place they hold in the story. The illustration works as an invitation to open the book."],
    ["Diseñé un afiche publicitario inspirado en un comercial de Doritos Dinamita para el Super Bowl. Usé los personajes que ya aparecían en la campaña y trabajé la composición para trasladar la energía del comercial a una sola imagen.", "I designed an advertising poster inspired by a Doritos Dinamita Super Bowl commercial. I used the characters already featured in the campaign and worked the composition to carry the commercial's energy into a single image."],
    ["Exageré la escala de los personajes dentro del afiche para darles una presencia que acompañara la intensidad del producto. El reto fue reunir al producto y a los personajes en una composición en la que ambos expresaran la misma idea de sabor intenso.", "I exaggerated the scale of the characters within the poster to give them a presence that matched the intensity of the product. The challenge was to bring the product and the characters together in a composition where both expressed the same idea of intense flavor."],
    ["Retroceder más rápido", "Move back faster"],
    ["Avanzar más rápido", "Move forward faster"],
    ["Cerrar", "Close"],
    ["Otros proyectos de la disciplina", "Other projects in this discipline"],
    ["← Anterior", "← Previous"],
    ["Siguiente →", "Next →"],
    ["Ilustración · Diseño educativo", "Illustration · Educational design"],
    ["Identidad visual · Ilustración", "Visual identity · Illustration"],
    ["Diseño de información", "Information design"],
    ["Packaging · Producto", "Packaging · Product"],
    ["Packaging · Experiencia", "Packaging · Experience"],
    ["Ilustración · Gráfica aplicada", "Illustration · Applied graphics"],
    ["Branding · Identidad", "Branding · Identity"],
    ["Gestión de identidad", "Identity management"],
    ["Editorial · Identidad", "Editorial · Identity"],
    ["Personajes · 3D", "Characters · 3D"],
    ["Ilustración · Packaging", "Illustration · Packaging"],
    ["Ilustración · Editorial", "Illustration · Editorial"],
    ["Doce especies, una historia", "Twelve species, one story"],
    ["Memorias que permanecen", "Memories that endure"],
    ["Naturaleza para descubrir", "Nature to discover"],
    ["El lado más cremoso", "The creamier side"],
    ["Un ritual para los sentidos", "A ritual for the senses"],

    // Pie de página, cookies y documentos legales.
    ["Términos y condiciones", "Terms and conditions"],
    ["Propiedad intelectual / Copyright", "Intellectual property / Copyright"],
    ["Política de privacidad", "Privacy policy"],
    ["Política de cookies", "Cookie policy"],
    ["Preferencias de cookies", "Cookie preferences"],
    ["política de cookies", "cookie policy"],
    ["Tu privacidad", "Your privacy"],
    ["Uso cookies de Google Analytics para entender cómo se visita este sitio y mejorarlo. Solo se activan si las aceptas. Más información en la", "I use Google Analytics cookies to understand how this site is used and improve it. They are enabled only if you accept them. Learn more in the"],
    ["Rechazar", "Reject"],
    ["Aceptar", "Accept"],
    ["Aviso de cookies", "Cookie notice"],
    ["Última actualización: noviembre de 2026", "Last updated: November 2026"],
    ["© 2026 Erika Polanco. Todos los derechos reservados.", "© 2026 Erika Polanco. All rights reserved."],
  ];
  const legalPairs = [
    ["1. Quién es la titular", "1. Who owns this site"],
    ["Este sitio web es el portafolio profesional de Erika Polanco, diseñadora gráfica e ilustradora. Al navegarlo aceptas estos términos; si no estás de acuerdo con ellos, te pedimos que no lo uses.", "This website is the professional portfolio of Erika Polanco, graphic designer and illustrator. By browsing it, you accept these terms. If you disagree with them, please do not use the site."],
    ["2. Finalidad del sitio", "2. Purpose of the site"],
    ["El sitio muestra proyectos de identidad visual, ilustración, diseño editorial y packaging con fines informativos y de presentación profesional. Nada en él constituye una oferta vinculante ni un contrato. Cualquier servicio se acuerda por separado y por escrito.", "This site presents visual identity, illustration, editorial design and packaging projects for information and professional presentation. Nothing here constitutes a binding offer or contract. Any services are agreed separately and in writing."],
    ["3. Uso permitido", "3. Permitted use"],
    ["Puedes consultar el sitio y compartir sus enlaces. No está permitido copiar, descargar con fines comerciales, modificar, redistribuir ni usar su contenido para entrenar sistemas automáticos sin autorización previa y por escrito. Tampoco puedes interferir con el funcionamiento del sitio ni intentar acceder a áreas no públicas.", "You may browse this site and share its links. You may not copy, download for commercial purposes, modify, redistribute or use its content to train automated systems without prior written permission. You may not interfere with the site or try to access non-public areas."],
    ["4. Contenido de terceros", "4. Third-party content"],
    ["Algunos proyectos incluyen marcas, logotipos o productos de sus respectivos titulares. Se muestran únicamente como muestra del trabajo realizado y no implican patrocinio ni respaldo de esas marcas hacia este sitio.", "Some projects feature brands, logos or products owned by their respective holders. They are shown solely as examples of completed work and do not imply sponsorship or endorsement of this site."],
    ["5. Exactitud de la información", "5. Accuracy of information"],
    ["Me esfuerzo por que la información sea correcta y esté al día, pero se ofrece «tal cual», sin garantías de que esté libre de errores o de interrupciones. Puedo modificar o retirar contenidos sin previo aviso.", "I strive to keep the information accurate and current, but it is provided as is, without any guarantee that it is free of errors or interruptions. I may change or remove content without notice."],
    ["6. Enlaces externos", "6. External links"],
    ["El sitio puede enlazar a páginas o redes sociales de terceros. No controlo su contenido ni sus políticas y no me hago responsable de ellas.", "This site may link to third-party websites or social media. I do not control their content or policies and am not responsible for them."],
    ["7. Limitación de responsabilidad", "7. Limitation of liability"],
    ["En la medida permitida por la ley, no respondo por daños derivados del uso del sitio o de la imposibilidad de usarlo.", "To the extent permitted by law, I am not liable for damages arising from using this site or being unable to use it."],
    ["8. Cambios y ley aplicable", "8. Changes and applicable law"],
    ["Estos términos pueden actualizarse; la versión vigente es la publicada aquí. Se rigen por la legislación aplicable en el lugar de residencia de la titular.", "These terms may be updated; the current version is the one published here. They are governed by the law applicable in the owner's place of residence."],
    ["9. Privacidad y cookies", "9. Privacy and cookies"],
    ["El tratamiento de datos personales y el uso de cookies se explican en la política de privacidad y en la política de cookies de este sitio.", "The handling of personal data and use of cookies are explained in this site's privacy policy and cookie policy."],
    ["10. Contacto", "10. Contact"],
    ["Para cualquier consulta sobre estos términos, usa los datos de la sección Contacto de este sitio.", "For questions about these terms, use the details in this site's Contact section."],

    ["1. Quién trata tus datos", "1. Who handles your data"],
    ["La responsable es Erika Polanco, titular de este sitio web. Puedes contactarla con los datos de la sección Contacto de este sitio para cualquier asunto relacionado con tus datos personales.", "Erika Polanco, the owner of this website, is responsible for handling your data. You can contact her using the details in this site's Contact section about any matter involving your personal data."],
    ["2. Qué datos se tratan", "2. What data is handled"],
    ["Este sitio no tiene formularios, cuentas de usuario ni comentarios. Si me escribes por correo, trataré tu nombre, tu dirección de correo y el contenido del mensaje solo para responderte. Si aceptas las cookies de analítica, Google Analytics recoge datos de uso como las páginas que visitas, el tiempo de visita, el tipo de dispositivo y navegador, el idioma y tu ubicación aproximada. No se recogen datos que te identifiquen directamente.", "This site has no forms, user accounts or comments. If you email me, I will use your name, email address and message only to reply. If you accept analytics cookies, Google Analytics collects usage data such as pages visited, visit duration, device and browser type, language and approximate location. Data that directly identifies you is not collected."],
    ["3. Para qué se usan y con qué base", "3. How and why the data is used"],
    ["• Responder a tus mensajes: es necesario para atender tu solicitud. • Medir y mejorar el sitio con estadísticas de uso: solo con tu consentimiento, que puedes retirar en cualquier momento. • Mantener la seguridad y el funcionamiento técnico del sitio: interés legítimo.", "• Reply to your messages: necessary to handle your request.\n• Measure and improve the site with usage statistics: only with your consent, which you may withdraw at any time.\n• Maintain the site's security and technical operation: legitimate interest."],
    ["4. Con quién se comparten", "4. Who receives the data"],
    ["Google (Google Analytics) recibe los datos de uso únicamente si aceptas las cookies de analítica y puede tratarlos en servidores fuera de tu país, incluidos los de Estados Unidos, bajo las garantías que Google ofrece. Al cargar el sitio, tu navegador también solicita algunas bibliotecas técnicas a una red de distribución de contenidos (unpkg.com), por lo que ese proveedor puede recibir tu dirección IP. Las tipografías se sirven desde este mismo sitio. No vendo tus datos ni los uso con fines publicitarios.", "Google (Google Analytics) receives usage data only if you accept analytics cookies and may process it on servers outside your country, including in the United States, under the safeguards Google provides. When the site loads, your browser also requests some technical libraries from a content delivery network (unpkg.com), so that provider may receive your IP address. Fonts are served from this site. I do not sell your data or use it for advertising."],
    ["5. Cuánto tiempo se conservan", "5. How long data is kept"],
    ["Los mensajes de correo se conservan mientras dure la conversación y durante el tiempo necesario para atender obligaciones legales. Los datos de analítica se conservan durante el periodo configurado en Google Analytics, que no supera los 14 meses.", "Email messages are kept for the duration of the conversation and as long as needed to meet legal obligations. Analytics data is kept for the period configured in Google Analytics, which does not exceed 14 months."],
    ["6. Tus derechos", "6. Your rights"],
    ["Según la normativa de protección de datos que te sea aplicable (por ejemplo, el RGPD en la Unión Europea), puedes solicitar el acceso a tus datos, su rectificación o supresión, la limitación o la oposición al tratamiento y la portabilidad. Puedes retirar tu consentimiento en cualquier momento desde «Preferencias de cookies» en el pie de página. Para ejercer tus derechos, contáctala desde la sección Contacto de este sitio. Si consideras que no se han respetado, puedes presentar una reclamación ante la autoridad de protección de datos de tu país.", "Under the data protection rules that apply to you (for example, the GDPR in the European Union), you may request access to, correction or deletion of your data, restrictions or objections to processing, and data portability. You can withdraw consent at any time using Cookie preferences in the footer. To exercise your rights, contact Erika through this site's Contact section. If you believe your rights have not been respected, you may complain to your country's data protection authority."],
    ["7. Menores", "7. Children"],
    ["El sitio no está dirigido a menores de edad y no recoge conscientemente sus datos.", "This site is not intended for children and does not knowingly collect their data."],
    ["8. Cambios en esta política", "8. Changes to this policy"],
    ["Puedo actualizar esta política. La versión vigente es siempre la publicada aquí, con su fecha de actualización.", "I may update this policy. The current version is always the one published here, with its update date."],

    ["¿Qué son las cookies?", "What are cookies?"],
    ["Son pequeños archivos que un sitio guarda en tu navegador para recordar información. Algunas son imprescindibles y otras sirven para medir el uso del sitio.", "Cookies are small files a site stores in your browser to remember information. Some are essential; others help measure how the site is used."],
    ["Cookies técnicas (necesarias)", "Technical cookies (necessary)"],
    ["Este sitio guarda en tu navegador una única preferencia, «ep-cookies», para recordar si aceptaste o rechazaste las cookies de analítica. No requiere consentimiento porque es imprescindible para respetar tu decisión. Dura 12 meses.", "This site stores one preference in your browser, ep-cookies, to remember whether you accepted or rejected analytics cookies. It does not require consent because it is necessary to respect your choice. It lasts 12 months."],
    ["Cookies de analítica (opcionales)", "Analytics cookies (optional)"],
    ["Solo se instalan si pulsas «Aceptar». Las usa Google Analytics, un servicio de Google, para saber cuántas personas visitan el sitio y qué secciones consultan, de forma agregada. • _ga — distingue usuarios únicos. Duración: hasta 2 años. • _ga_<ID> — conserva el estado de la sesión. Duración: hasta 2 años.", "They are set only if you select Accept. Google Analytics uses them to measure, in aggregate, how many people visit the site and which sections they view.\n\n• _ga — distinguishes unique users. Duration: up to 2 years.\n• _ga_<ID> — stores session state. Duration: up to 2 years."],
    ["Cómo gestionar tu elección", "How to manage your choice"],
    ["Al entrar por primera vez verás un aviso para aceptar o rechazar las cookies de analítica. Rechazar es tan fácil como aceptar y el sitio funciona igual. Puedes cambiar tu decisión en cualquier momento con «Preferencias de cookies» en el pie de página. También puedes borrar las cookies desde la configuración de tu navegador.", "On your first visit, you will see a notice to accept or reject analytics cookies. Rejecting is as easy as accepting, and the site works either way. You can change your choice at any time using Cookie preferences in the footer. You can also clear cookies in your browser settings."],
    ["Más información", "More information"],
    ["Consulta la política de privacidad para saber cómo se tratan tus datos, o usa los datos de la sección Contacto de este sitio.", "Read the privacy policy to learn how your data is handled, or use the details in this site's Contact section."],

    ["Obras protegidas", "Protected works"],
    ["Las ilustraciones, identidades visuales, logotipos, piezas editoriales, diseños de packaging, fotografías, textos, tipografía aplicada y la composición general de este sitio son obras creadas por Erika Polanco y están protegidas por las leyes de propiedad intelectual y derechos de autor.", "The illustrations, visual identities, logos, editorial pieces, packaging designs, photographs, text, typography and overall composition of this site are works created by Erika Polanco and are protected by intellectual property and copyright laws."],
    ["Titularidad", "Ownership"],
    ["Salvo indicación expresa, los derechos de autor de estas obras pertenecen a Erika Polanco. Verlas en este sitio no transfiere ningún derecho de uso, reproducción, distribución ni transformación.", "Unless otherwise stated, Erika Polanco owns the copyright in these works. Viewing them on this site does not transfer any right to use, reproduce, distribute or alter them."],
    ["Marcas y trabajos para terceros", "Brands and work for third parties"],
    ["Los nombres, marcas y logotipos de terceros que aparecen en los proyectos pertenecen a sus respectivos titulares y se exhiben solo como parte de un portafolio profesional. Los derechos sobre los trabajos realizados por encargo se rigen por el acuerdo con cada cliente.", "Third-party names, brands and logos shown in projects belong to their respective owners and appear only as part of a professional portfolio. Rights in commissioned work are governed by the agreement with each client."],
    ["Usos que requieren autorización", "Uses that require permission"],
    ["Cualquier reproducción, publicación, modificación, venta o uso comercial —total o parcial— de los contenidos de este sitio requiere autorización previa y por escrito. Esto incluye redes sociales, impresiones, productos y el uso de las imágenes para entrenar sistemas de inteligencia artificial.", "Any reproduction, publication, modification, sale or commercial use of this site's content, in whole or in part, requires prior written permission. This includes social media, prints, products and using the images to train artificial intelligence systems."],
    ["Cómo solicitar un permiso o reportar un uso indebido", "How to request permission or report misuse"],
    ["Contáctala desde la sección Contacto de este sitio indicando qué obra deseas usar y con qué fin, o la dirección donde viste un uso no autorizado.", "Contact Erika through this site's Contact section, specifying the work you wish to use and why, or the address where you saw unauthorized use."],
  ];
  const en = new Map([...pairs, ...legalPairs].map(([source, target]) => [normalize(source), target]));
  const textStates = new WeakMap();
  const attributeStates = new WeakMap();
  const attrs = ["aria-label", "title", "alt", "data-screen-label"];
  let language = "en";
  let root;
  let observer;

  function english(source) {
    const direct = en.get(source);
    if (direct) return direct;
    let match = source.match(/^(.+), imagen (\d+): abrir imagen ampliada$/);
    if (match) return match[1] + ", image " + match[2] + ": open enlarged image";
    match = source.match(/^(\d+) imágenes$/);
    if (match) return match[1] + " images";
    if (source.startsWith("Proyectos de ")) {
      return "Projects: " + (english(source.slice(13)) || source.slice(13));
    }
    const replacements = [
      ["Diseño para", "Design for"],
      ["el aprendizaje", "learning"],
      ["la experiencia de producto", "the product experience"],
      ["la construcción de identidad", "building identity"],
      ["la expresión narrativa", "narrative expression"],
    ];
    let translated = source;
    replacements.forEach(([es, target]) => {
      translated = translated.replace(es, target);
    });
    return translated === source ? null : translated;
  }

  function translateText(node) {
    if (!node.nodeValue.trim() || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentElement?.tagName || "")) return;
    const current = node.nodeValue;
    let state = textStates.get(node);
    if (!state || state.rendered !== current) {
      state = { es: current, rendered: current };
      textStates.set(node, state);
    }
    const target = english(normalize(state.es));
    if (!target) return;
    const leading = state.es.match(/^\s*/)[0];
    const trailing = state.es.match(/\s*$/)[0];
    const next = language === "en" ? leading + target + trailing : state.es;
    state.rendered = next;
    if (current !== next) node.nodeValue = next;
  }

  function translateAttributes(element) {
    let states = attributeStates.get(element);
    if (!states) {
      states = new Map();
      attributeStates.set(element, states);
    }
    attrs.forEach((attr) => {
      if (!element.hasAttribute(attr)) return;
      const current = element.getAttribute(attr);
      let state = states.get(attr);
      if (!state || state.rendered !== current) {
        state = { es: current, rendered: current };
        states.set(attr, state);
      }
      const translated = english(normalize(state.es));
      if (!translated) return;
      const next = language === "en" ? translated : state.es;
      state.rendered = next;
      if (current !== next) element.setAttribute(attr, next);
    });
  }

  function translateTree(start) {
    if (start.nodeType === Node.TEXT_NODE) {
      translateText(start);
      return;
    }
    if (start.nodeType !== Node.ELEMENT_NODE) return;
    translateAttributes(start);
    const walker = document.createTreeWalker(start, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) translateText(node);
      else translateAttributes(node);
    }
  }

  function setLanguage(next) {
    if (next !== "es" && next !== "en") return;
    language = next;
    document.documentElement.lang = next;
    document.title = next === "en"
      ? "Erika Polanco | Graphic design and illustration"
      : "Erika Polanco | Diseño gráfico e ilustración";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = next === "en"
      ? "Erika Polanco's portfolio: visual identity, illustration, editorial design and packaging."
      : "Portafolio de Erika Polanco: identidad visual, ilustración, diseño editorial y packaging.";
    if (root) {
      root.querySelectorAll("[data-lang]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.lang === next));
      });
      translateTree(root);
    }
  }

  function init(container) {
    root = container;
    setLanguage("en");
    const onClick = (event) => {
      const button = event.target.closest("[data-lang]");
      if (button && root.contains(button)) setLanguage(button.dataset.lang);
    };
    root.addEventListener("click", onClick);
    observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "childList") {
          record.addedNodes.forEach(translateTree);
        } else if (record.type === "characterData") {
          translateText(record.target);
        } else {
          translateAttributes(record.target);
        }
      });
    });
    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: attrs,
    });
    return () => {
      root.removeEventListener("click", onClick);
      observer.disconnect();
    };
  }

  return { init, setLanguage, getLanguage: () => language, translateTree };
})();
