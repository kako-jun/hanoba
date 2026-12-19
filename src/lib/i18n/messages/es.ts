// Catálogo en español (#147 etapa 1).
//
// `Partial<Record<MessageKey, string>>` = **no impone obligación de completitud** (prioriza la flexibilidad · #147).
// Las claves sin traducir hacen fallback a ja en t.ts = aunque la traducción tenga huecos, no se rompe.
//
// Los textos del mundo de ficción no se traducen literalmente, sino con sentido (se preserva el aire de la marca):
// - 「育てて、見せる。」→ "Cultívala. Muéstrala."
// - 「みんなの植物 / あなたの植物」→ "Plantas de todos / Tus plantas"

import type { MessageKey } from "./ja.ts";

export const es: Partial<Record<MessageKey, string>> = {
  "nav.discover": "Plantas de todos",
  "nav.me": "Tus plantas",
  "nav.compose": "Publicar",
  "nav.ranking": "Censo municipal",
  "nav.vote": "Urna ciudadana",
  "nav.gazette": "Gaceta Municipal",
  "nav.menu.open": "Abrir menú",
  "nav.menu.close": "Cerrar menú",
  "nav.home.aria": "Inicio de Hanōba",

  "footer.nav.aria": "Navegación del pie de página",
  "footer.tagline":
    "Hanōba: una ciudad imaginaria de amantes de las plantas, cultivada entre todos.",

  "scrollToTop.aria": "Volver arriba",

  "install.title": "Añadir a la pantalla de inicio",
  "install.ios":
    "Toca {arrow} en el menú de compartir y elige «Añadir a pantalla de inicio» para abrirla como una app.",
  "install.tagline": "Se abre como una app.",
  "install.keySafety": "Añadirla a la pantalla de inicio ayuda a evitar que se borre la clave de tu cuenta.",
  "install.add": "Añadir",
  "install.later": "Más tarde",

  "update.restarting": "Nueva versión disponible. Reiniciando…",

  "common.close": "Cerrar",
  "common.retry": "Reintentar",

  "time.justNow": "ahora mismo",
  "time.minutesAgo": "hace {n} min",
  "time.hoursAgo": "hace {n} h",
  "time.daysAgo": "hace {n} d",

  "card.photo.zoom": "Ampliar foto",
  "card.photos.count": "{n}",
  "card.author.profile": "Perfil de {name}",
  "card.author.profileWithId": "Perfil de {name} ({id})",
  "author.unnamed": "Viajero",
  "card.readMore": "Leer más",
  "card.engagement.like": "Añadir una flor",
  "card.engagement.comment": "Comentar",
  "reaction.likes.aria": "{n} flores",
  "reaction.comments.aria": "{n} comentarios",
  "fuda.search.title": "Buscar {label}",
  "filter.remove.aria": "Quitar «{tag}»",

  "feed.error": "No se pudo cargar el feed.",
  "feed.empty": "Todavía no hay publicaciones.",
  "feed.error.short": "No se pudo cargar.",
  "feed.filter.clear": "Quitar filtro",
  "feed.tag.empty": "Aún no hay publicaciones para «#{tag}».",
  "feed.loadMore": "Ver más",
  "feed.loadingMore": "Cargando…",
  "discover.loading": "Buscando «{summary}»…",
  "discover.empty":
    "No se encontraron publicaciones para «{summary}». Prueba con otra variedad.",

  "my.subject": "tú",
  "my.empty": "Todavía no has colocado ninguna planta.",
  "my.edit.aria": "Editar esta publicación",
  "my.delete.aria": "Eliminar esta publicación",
  "my.edit.done":
    "Publicación editada (republicada como una nueva publicación).",
  "my.delete.photoUnconfirmed":
    "Se eliminó la publicación, pero no pudimos confirmar que la foto se haya quitado (puede desaparecer en unos minutos).",
  "my.delete.failed": "No se pudo eliminar. Inténtalo de nuevo más tarde.",
  "my.firstPost": "Coloca tu primera",
  "my.loading.sr": "Cargando tus plantas…",
  "my.delete.confirm.q": "¿Eliminar esto, fotos incluidas?",
  "my.delete.confirm.note": "(No se puede deshacer)",
  "my.delete.confirm.yes": "Eliminar",
  "my.delete.confirm.no": "Cancelar",
  "my.delete.deleting": "Eliminando…",

  "home.hero.title": "Cultívala. Muéstrala.",
  "home.hero.lead":
    "Un feed social para fotos de plantas. Más rápido y sencillo que Instagram: basta con añadir una palabra. Cultivos de campo, platyceriums, plántulas: todo en un solo lugar.",
  "home.hero.sub":
    "Esta es la cronología de las plantas guardadas en Hanōba. Para ver las plantas de todo Nostr, visita {link}.",
  "home.hero.sub.link": "Plantas de todos",

  "fab.compose.aria": "Publicar",

  "site.description":
    "Un feed social para fotos de plantas. Más rápido y sencillo que Instagram: basta con añadir una palabra.",

  "meta.about.title": "Acerca de Hanōba: una ciudad imaginaria de plantas",
  "meta.about.description":
    "Hanōba es un feed social para fotos de plantas: una ciudad imaginaria de amantes de las plantas que cultivamos entre todos.",
  "meta.compose.title": "Publicar — Hanōba",
  "meta.discover.title": "Plantas de todos — Hanōba",
  "meta.discover.description":
    "Explora las plantas de todo Nostr (#plantstr) junto con las publicaciones de Hanōba.",
  "meta.me.title": "Tus plantas — Hanōba",
  "meta.me.description":
    "Las plantas que has colocado en Hanōba. Aquí puedes eliminar publicaciones (fotos incluidas).",
  "meta.ranking.title": "Censo municipal — Hanōba",
  "meta.ranking.description":
    "Las variedades de moda ahora, contadas semanalmente a partir de las publicaciones de Hanōba, con la variación respecto a la semana anterior (↑↓, NEW, RE).",
  "meta.u.title": "Perfil de ciudadano — Hanōba",
  "meta.u.description":
    "El perfil público de un ciudadano de Hanōba: las plantas que ha colocado y sus estadísticas de actividad (publicaciones, fotos, variedades cultivadas, días de residencia).",
  "meta.vote.title": "Voto de los residentes — Ayuntamiento de Hanōba",
  "meta.vote.description":
    "El voto de los residentes del Ayuntamiento de Hanōba. Orden de las variedades, peticiones de funciones e informes de errores: deja una nota en los tablones. El nombre es opcional.",
  "meta.gazette.title": "Gaceta Municipal — Hanōba",
  "meta.gazette.description":
    "Notas del Alcalde Botanics von Hanōba sobre las novedades de la ciudad: nuevas ventanillas cívicas, funciones y mejoras, relatadas como una gaceta.",

  "discover.lead":
    "Explora las plantas de todo Nostr (#plantstr) junto con las publicaciones de Hanōba.",
  "me.lead":
    "Las que has colocado. Elimina una y la publicación y sus fotos se van juntas.",
  "ranking.lead":
    "Ejem. Esta es la oficina del censo. Las variedades de moda ahora se cuentan semanalmente a partir de las publicaciones de los ciudadanos, con la variación respecto a la semana anterior (↑↓, NEW, RE) indicada junto a ellas. Cada publicación de un ciudadano mueve este mismo gráfico.",

  "vote.h1": "Voto de los residentes",
  "vote.intro":
    "Ejem. Esta es la urna de los residentes. Ciudadanos con algo que decir sobre los asuntos de la ciudad: hablad con libertad. Un voto cuenta aunque no lleve firma. El Alcalde lee cada uno de ellos.",
  "vote.note":
    "* Cada sección es un tablón de mensajes. Escribe con libertad (el nombre es opcional).",
  "vote.board.aria": "Voto de los residentes — {title}",
  "vote.board.requests.title": "Peticiones de variedades",
  "vote.board.requests.intro":
    "Todo deseo sobre variedades va aquí: el orden, las variedades que faltan en el registro, lo que sea. No hace falta contenerse. El Alcalde las lee todas.",
  "vote.board.features.title": "Peticiones de funciones",
  "vote.board.features.intro":
    "Solicita cualquier mecanismo que esta ciudad debería tener. El Alcalde se ocupará de ello (quizá).",
  "vote.board.bugs.title": "Informes de errores",
  "vote.board.bugs.intro":
    "¿Encontraste un fallo en la ciudad? Repórtalo aquí. La cuadrilla de reparación saldrá de inmediato.",

  "citizen.level.traveler": "Viajero",
  "citizen.level.citizen": "Ciudadano",

  "stats.subject.default": "este ciudadano",
  "stats.activity.heading": "Actividad de {subject}",
  "stats.posts.label": "Publicaciones",
  "stats.posts.unit": "",
  "stats.photos.label": "Fotos",
  "stats.photos.unit": "",
  "stats.varieties.label": "Variedades",
  "stats.varieties.unit": "",
  "stats.tenure.label": "Residencia",
  "stats.tenure.unit": "d",
  "stats.varieties.grown": "Variedades cultivadas",
  "stats.variety.filterTitle": "Filtrar las plantas de todos por {label}",
  // Paginación horizontal de las variedades cultivadas (#388: deslizamiento de cuaderno + cambio de página con desenfoque, 10 por página).
  "stats.varieties.pager.aria": "Pasar las páginas de variedades cultivadas",
  "stats.varieties.pager.prev": "Página anterior",
  "stats.varieties.pager.next": "Página siguiente",
  "stats.varieties.pager.indicator": "{page} / {total}",

  "green.heading": "Verde que {subject} añadió a la ciudad",
  "green.cumulative.label": "fotos 100% verdes",
  "green.cumulative.value": "≈{equivalent}",
  "green.measuring": "(midiendo el verde…)",

  "activity.heading": "Hierba de fotos",
  "activity.heading.note": "(últimas {weeks} semanas)",
  "activity.streak.current": "Racha actual",
  "activity.streak.longest": "Más larga",
  "activity.streak.days": "d",
  "activity.legend.low": "Bajo",
  "activity.legend.high": "Alto",

  "profile.subject.default": "Ciudadano",
  "profile.subject.withId": "{name} ({id})",
  "profile.notFound": "No se pudo encontrar el perfil de este ciudadano.",
  "profile.toDiscover": "A Plantas de todos",
  "profile.isMe": "Este es tu perfil público (a Tus plantas)",
  "profile.favorites": "Variedades favoritas",
  "profile.loading.sr": "Cargando las plantas de este ciudadano…",
  "profile.empty": "Este ciudadano todavía no tiene plantas.",

  "compose.account.prompt":
    "Encantado de conocerte. ¿Cuál es tu nombre de usuario?",
  "compose.photos.heading": "Fotos",
  "compose.photos.count": "{count}/{max}",
  "compose.photos.limitNotice":
    "Hasta 4 fotos. Se añadieron todas las que cupieron.",
  "compose.photos.thumbAlt": "Foto {n}",
  "compose.reorder.left.aria": "Mover la foto seleccionada a la izquierda",
  "compose.reorder.left": "Izquierda",
  "compose.reorder.right.aria": "Mover la foto seleccionada a la derecha",
  "compose.reorder.right": "Derecha",
  "compose.reorder.counter": "Foto {index} / {total}",
  "compose.undo": "Deshacer",
  "compose.undo.aria":
    "Deshacer la última edición de imagen (rotación, filtro, recorte, fecha de la foto)",
  "compose.filter.heading": "Filtros",
  "compose.shotDate.heading": "Fecha de captura",
  "compose.shotDate.auto": "Detectada automáticamente.",
  "compose.shotDate.input.aria": "Fecha en que se tomó esta foto",
  "compose.shotDate.exclude": "No incluir la fecha",
  "compose.shortfall.name": "un nombre de usuario",
  "compose.shortfall.photo": "una foto",
  "compose.shortfall.caption": "una palabra",
  "compose.shortfall.lead": "Añade ",
  "compose.shortfall.trail": "para publicar",
  "compose.action.removeOne": "Quitar esta foto",
  "compose.action.resetImage": "Elegir otra foto",
  "compose.submit.uploading": "Enviando fotos {done}/{total}",
  "compose.submit.publishing": "Publicando…",
  "compose.submit": "Publicar",
  "compose.done": "Publicado. Yendo a Tus plantas…",
  // Aviso de copia de seguridad de nsec tras la primera publicación (#558 Layer2). La advertencia reutiliza account.profile.nsec.*.
  "compose.nsecPrompt.title": "Guarda una copia de tu clave",
  "compose.nsecPrompt.body":
    "Ya has publicado. Esta cuenta existe solo gracias a una clave guardada en este dispositivo. Si no guardas una copia, la perderás para siempre al cambiar de dispositivo o si se borran los datos del navegador.",
  "compose.nsecPrompt.restoreHint": "Para usar otro dispositivo o restaurar tu cuenta, pegas esta clave (nsec).",
  "compose.nsecPrompt.saved": "La guardé",
  "compose.nsecPrompt.later": "Más tarde",
  "compose.error.notConfirmed":
    "No se pudo confirmar la publicación. Inténtalo de nuevo con mejor conexión (tu borrador se conserva).",
  "compose.error.generic": "Falló la publicación.",
  "compose.error.imageLoad": "No se pudo cargar la imagen.",

  "crop.image.alt": "Foto para recortar",
  "crop.rotate.label": "Rotar",
  "crop.rotate.left90.aria": "Rotar la foto 90° a la izquierda",
  "crop.rotate.left90": "90° izq.",
  "crop.rotate.fineLeft.aria": "0,5° a la izquierda",
  "crop.rotate.fineRight.aria": "0,5° a la derecha",
  "crop.rotate.slider.aria": "Ajuste fino del ángulo (pasos de 0,5°)",
  "crop.rotate.right90.aria": "Rotar la foto 90° a la derecha",
  "crop.rotate.right90": "90° der.",
  "crop.dragHint": "Arrastra el marco para colocarlo.",

  "caption.label": "Una palabra",
  "caption.placeholder":
    "Sobre tu planta. Una palabra, o más. Añade etiquetas como #agave también.",
  "caption.suggest.aria": "Sugerencias de hashtags",

  "filter.strength.none": "Apagado",
  "filter.strength.weak": "Bajo",
  "filter.strength.medium": "Medio",
  "filter.strength.strong": "Alto",
  "filter.group.aria": "Superponer filtros",
  "filter.chip.aria": "{name} ({strength})",

  "picker.shoot": "Cámara",
  "picker.album": "Álbum",
  "picker.hint": "Toma una foto de tu planta o elige una del álbum. Hasta 4.",
  "picker.error.notImage":
    "Elige un archivo de imagen (no se pueden publicar vídeos).",
  "picker.error.limit": "Hasta 4 fotos.",
  "picker.add.aria": "Añadir una foto",
  "picker.camera.aria": "Tomar con la cámara",
  "picker.gallery.aria": "Elegir del álbum",

  "tag.heading.filter": "Filtrar por variedad",
  "tag.heading.compose": "Elegir etiquetas",
  "tag.fromPlants": "Elegir entre las plantas",
  "tag.breadcrumb.root": "Plantas",
  "tag.group.recent": "Recientes",
  "tag.group.popular": "Populares",
  "tag.overflow.button": "Más",
  "tag.overflow.aria": "Más etiquetas de {label}",
  "tag.overflow.count": "{label} ({n} más)",
  "tag.overflow.dialog.aria": "Etiquetas de {label}",
  "tag.overflow.close.aria": "Cerrar la lista de etiquetas",
  "tag.request": "Esta planta no está aquí → solicítala",
  "tag.back.aria": "Volver un paso atrás",
  "tag.back": "‹ Atrás",
  "tag.close.aria": "Cerrar el desglose",
  "tag.search.aria": "Buscar etiquetas",
  "tag.search.placeholder": "Busca variedades y géneros (p. ej. Titanota)",
  "tag.dict.loading": "Cargando diccionario…",
  "tag.dict.error": "No se pudo cargar el diccionario. Inténtalo de nuevo.",
  "tag.noResults": "Sin coincidencias",
  "tag.category.label": "Categoría",
  "tag.useFreeform": "Usar #{tag} tal cual",
  "tag.useCategory": "Usar #{label} tal cual",
  "tag.useGenus": "Usar #{name} tal cual",

  "account.handle.unset": "Nombre de usuario sin definir",
  "account.name.clear": "Borrar lo escrito",
  "account.name.import.label": "Continuar con una cuenta que ya tengas",
  "account.name.import.placeholder": "Pega nsec1…",
  "account.name.import.aria": "clave secreta nsec",
  "account.name.import.error.invalid":
    "Ese nsec no es válido. Pega una clave «nsec1…».",
  "account.name.import.help":
    "Puedes continuar con una cuenta que uses en mypace y otros sitios. Tu información se guarda solo en este dispositivo.",
  "account.name.import.cancel": "Cancelar",
  "account.name.import.submitting": "Comprobando…",
  "account.name.import.submit": "Continuar",
  "account.name.edit.placeholder":
    "Nombre de usuario (puedes cambiarlo después)",
  "account.name.edit.aria": "Nombre de usuario",
  "account.name.edit.save": "Guardar",
  "account.name.edit.hint":
    "Define un nombre de usuario y podrás publicar, no solo explorar.",
  "account.name.edit.haveAccount": "¿Ya tienes una cuenta?",
  "account.name.edit.newAccountNotice":
    "Si ya usabas esta aplicación, primero introduce tu nsec desde «¿Ya tienes una cuenta?». Si solo eliges un nombre y continúas, se creará una cuenta nueva.",
  "account.name.set": "Definir un nombre de usuario",
  "account.name.change": "Cambiar el nombre de usuario",
  "account.name.changeAccount": "Cambiar de cuenta",

  "account.profile.heading": "Perfil",
  "account.profile.sub": "Icono, biografía, sitios",
  "account.profile.edit": "Editar",
  "account.profile.editHint": "Primero define un nombre de usuario.",
  "account.profile.icon.label": "Icono",
  "account.profile.icon.uploading": "Subiendo…",
  "account.profile.icon.pick": "Elegir una imagen",
  "account.profile.icon.remove": "Quitar",
  "account.profile.icon.urlPlaceholder":
    "O pega la URL de una imagen (https://…)",
  "account.profile.icon.urlAria": "URL de la imagen del icono",
  "account.profile.icon.uploadError":
    "No se pudo subir la imagen. Inténtalo de nuevo más tarde.",
  "account.profile.about.label": "Biografía",
  "account.profile.about.placeholder":
    "Tus plantas, variedades favoritas, etc.",
  "account.profile.sites.label": "Sitios y redes sociales",
  "account.profile.sites.hint":
    "Aparecen como iconos en la zona del autor de las fotos ampliadas. Cada persona puede guiar a los visitantes a su propio sitio.",
  "account.profile.sites.urlPlaceholder": "https://…",
  "account.profile.sites.urlAria": "URL del sitio {n}",
  "account.profile.sites.clearAria": "Borrar el sitio {n}",
  "account.profile.sites.moveUpAria": "Subir el sitio {n}",
  "account.profile.sites.moveDownAria": "Bajar el sitio {n}",
  "account.profile.sites.removeAria": "Quitar el sitio {n}",
  "account.profile.sites.add": "＋ Añadir un sitio",
  "account.profile.nameMissing": "Primero define un nombre de usuario arriba.",
  "account.profile.saved": "Guardado.",
  "account.profile.saveError":
    "No se pudo guardar (está guardado en este dispositivo).",
  "account.profile.saving": "Guardando…",
  "account.profile.save": "Guardar",
  "account.profile.nsec.label": "Clave secreta (copia de seguridad)",
  "account.profile.nsec.warning":
    "Si no conservas esta clave, nunca podrás recuperar tu cuenta una vez que cambies de dispositivo o borres los datos del navegador. Además, cualquiera que conozca esta clave puede controlar todas tus publicaciones. No se la muestres a nadie ni la pegues en ningún sitio.",
  "account.profile.nsec.codeAria": "Clave secreta (nsec)",
  "account.profile.nsec.hideAria": "Ocultar la clave secreta",
  "account.profile.nsec.showAria": "Mostrar la clave secreta",
  "account.profile.nsec.hide": "Ocultar",
  "account.profile.nsec.show": "Mostrar",
  "account.profile.nsec.copyAria": "Copiar la clave secreta",
  "account.profile.nsec.copy": "Copiar",
  "account.profile.nsec.copied": "Copiada",

  "account.favorites.hint":
    "Aparecen en tu perfil. Encuentra a otras personas a quienes les gustan las mismas variedades.",
  "account.favorites.removeAria": "Quitar {name} de las variedades favoritas",
  "account.favorites.search.aria": "Buscar variedades",
  "account.favorites.dict.empty": "—",
  "account.favorites.useFreeform": "Añadir «{freeform}» tal cual",

  "detail.dialog.aria": "Detalles de la publicación",
  "detail.photo.alt": "{caption} ({n})",
  "detail.photo.prev": "Foto anterior",
  "detail.photo.next": "Foto siguiente",
  "detail.photo.goto": "Mostrar la foto {n}",
  "detail.fuda.heading": "Plantas de esta publicación",
  "detail.translate": "Traducir",
  "detail.translate.original": "Ver original",
  "detail.translate.busy": "Traduciendo…",
  "detail.likes.loading": "cargando",
  "detail.likes.like.label": "Añadir una flor",
  "detail.likes.unlike.label": "Flor añadida",
  "detail.likes.like.aria": "{n} flores. Toca para añadir una flor.",
  "detail.likes.unlike.aria": "{n} flores. Ya añadiste una flor. Toca de nuevo para retirarla.",
  "detail.likes.sending": "Añadiendo una flor",
  "detail.likes.unsending": "Retirando tu flor",
  "detail.likes.error": "No se pudo añadir la flor. Inténtalo de nuevo.",
  "detail.likes.unlike.error": "No se pudo retirar tu flor. Inténtalo de nuevo.",
  "detail.share.aria": "Compartir en X",
  "detail.share.split.aria": "Compartir en X (dividido)",
  "detail.share.whole": "Texto completo",

  "comment.section.aria": "Comentarios",
  "comment.heading": "Comentarios",
  "comment.sort.toNew": "Ordenar de más nuevo a más antiguo",
  "comment.sort.toOld": "Ordenar de más antiguo a más nuevo",
  "comment.sort.old": "Más antiguos primero",
  "comment.sort.new": "Más nuevos primero",
  "comment.loading": "Cargando…",
  "comment.error.submit":
    "No se pudo enviar tu comentario. Espera un momento e inténtalo de nuevo.",
  "comment.error.remove": "No se pudo eliminar el comentario.",
  "comment.empty": "Todavía no hay comentarios",
  "comment.delete.aria": "Eliminar este comentario",
  "comment.delete.label": "Eliminar",
  "comment.delete.confirm.q": "¿Eliminar esto?",
  "comment.delete.confirm.no": "Cancelar",
  "comment.deleting": "Eliminando…",
  "comment.input.aria": "Escribir un comentario",
  "comment.input.clear": "Borrar el comentario",
  "comment.input.placeholder": "Escribe un comentario…",
  "comment.submit": "Comentar",
  "comment.submit.posting": "Publicando…",

  "edit.dialog.aria": "Editar publicación",
  "edit.heading": "Editar publicación",
  "edit.caption.label": "Texto",
  "edit.caption.placeholder":
    "Una palabra (también puedes escribir #etiquetas en el texto)",
  "edit.error": "No se pudo editar. Espera un poco e inténtalo de nuevo.",
  "edit.confirm.lead": "Editar ",
  "edit.confirm.repost": "republica esto como una nueva publicación",
  "edit.confirm.mid": ", y ",
  "edit.confirm.has.prefix": "los ",
  "edit.confirm.has.counts":
    "{likes} flores y {comments} comentarios de esta publicación",
  "edit.confirm.has.suffix": " no se conservarán.",
  "edit.confirm.none":
    "Las flores y comentarios de la publicación original no se conservarán.",
  "edit.confirm.q": "¿Estás seguro?",
  "edit.back": "Atrás",
  "edit.confirm.submit": "Editar y republicar",
  "edit.cancel": "Cancelar",
  "edit.saving": "Republicando…",
  "edit.update": "Actualizar",

  "ranking.board.loading": "Cargando…",
  "ranking.board.error": "No se pudieron cargar los rankings.",
  "ranking.board.reload": "Recargar",
  "ranking.board.empty":
    "Todavía no hay suficientes publicaciones para mostrar un ranking.",
  "ranking.board.firstPost": "Publica la primera maceta",
  "ranking.board.demo":
    "Vista previa de desarrollo (?demo): datos sintéticos, no publicaciones reales.",
  "ranking.board.firstWeek":
    "Esta es la primera semana de conteo. La comparación con la semana anterior (↑↓) empieza la próxima semana.",
  "ranking.board.count.unit": "",
  "ranking.board.chart.loading": "Cargando el gráfico…",
  "ranking.board.delta.new": "nueva entrada",
  "ranking.board.delta.re": "reentrada",
  "ranking.board.delta.same": "sin cambios",
  "ranking.board.delta.up": "sube {by}",
  "ranking.board.delta.down": "baja {by}",
  "ranking.board.rowSummary": "n.º {rank} {sci} {count} publicaciones {delta}",

  "ranking.chart.sparse":
    "El gráfico de tendencia aparece cuando se acumulan dos o más semanas.",
  "ranking.chart.caption":
    "Progreso (movimiento): conteo semanal de publicaciones. Consulta la tabla de arriba para ver los rangos exactos.",
  "ranking.chart.summary":
    "Un gráfico del conteo semanal de publicaciones de las variedades más populares ({names}). Consulta la tabla de arriba para más detalles.",

  "dilution.stop.none": "Ninguno",
  "dilution.trigger.idle": "Ajustar cómo aparece {name}",
  "dilution.trigger.active": "Reduciendo {name} a 1/{n}",
  "dilution.heading": "Mostrar menos publicaciones de {name} en el feed",
  "dilution.slider.aria":
    "Cuánto reducir las publicaciones de {name} en el feed",

  "input.clear": "Borrar lo escrito",
  "input.resizeHandle.aria": "Ajustar la altura del campo de entrada",

  "feed.skeleton.loading.sr": "Cargando plantas…",

  // Etiqueta de Acerca de (aboutLabel.ts · #262). Visitante = la puerta al mundo; ciudadano = tu propio libro.
  "about.label.visitor": "Acerca de Hanōba",
  "about.label.citizen": "Manual del ciudadano",

  // Manual del ciudadano de Hanōba (cityHall.ts / CityHallBook · #163). Narrado por el Alcalde Botanics von Hanōba.
  "cityHall.book.title": "El manual del ciudadano de Hanōba",
  "cityHall.mayor.name": "Botanics von Hanōba",
  "cityHall.mayor.shortName": "Botanics",
  // P1 Bienvenida (el discurso de saludo del Alcalde).
  "cityHall.welcome.title": "Una invitación a establecerse",
  "cityHall.welcome.0":
    "Ejem. Soy el Alcalde de Hanōba, Botanics von Hanōba. Bienvenido a la ciudad verde.",
  "cityHall.welcome.1":
    "En mi ciudad no se paga alquiler por la tierra. Mientras cultives una planta, tu parcela es tuya, gratis y para siempre. Solo hay una cosa que hacer: planta una sola maceta tuya en una parcela cuadrada y añade una palabra. Con eso, tú también eres un ciudadano de pleno derecho. Solo fotografías de plantas (a las personas y mascotas, llévalas a otra ciudad).",
  "cityHall.welcome.2":
    "La crónica de la ciudad, sus ordenanzas, sus exposiciones florales: todo puede consultarse desde este ayuntamiento. Vamos, ocúpate de los trámites para establecerte. Decide un nombre que te guste y el asunto queda zanjado. No se exige un nombre verdadero: basta con que seas tú mismo.",
  "cityHall.welcome.3":
    "* Hanōba es una red social de fotos solo de plantas. Una foto cuadrada + una palabra, solo plantas. Registra un nombre para publicar.",
  // P2 Mapa de la ciudad (la página-recompensa temprana del libro-catálogo; al pie, las ventanillas cívicas).
  "cityHall.map.title": "Mapa de la ciudad",
  "cityHall.map.lead":
    "Ejem. He aquí el mapa de nuestra ciudad. Hanōba se extiende como una sola hoja, a lo largo del Río de las Venas.",
  "cityHall.map.landmark.0.name": "El Río de las Venas",
  "cityHall.map.landmark.0.text":
    "La columna vertebral de la ciudad. Cada parcela comparte el agua que mana de sus venas.",
  "cityHall.map.landmark.1.name": "Las parcelas cuadradas",
  "cityHall.map.landmark.1.text":
    "Una regla del primer alcalde. Todo jardín es igualmente cuadrado. Grande o pequeño, para esta ciudad todos son tesoros.",
  "cityHall.map.landmark.2.name": "El Ayuntamiento",
  "cityHall.map.landmark.2.text":
    "Donde os halláis ahora. Las ventanillas cívicas están justo debajo.",
  "cityHall.map.note":
    "El escudo y nuestras especialidades figuran en una página posterior. Consúltalos junto con este mapa durante tu paseo.",
  "cityHall.map.placeholder": "Mapa en preparación",
  "cityHall.map.civic.heading": "Ventanillas cívicas",
  "cityHall.map.civic.0.label": "Urna ciudadana",
  "cityHall.map.civic.1.label": "Exposición floral (Concurso)",
  "cityHall.map.civic.2.label": "Gaceta Municipal",
  "cityHall.map.civic.3.label": "Censo municipal",
  "cityHall.map.comingSoon": "Próxima apertura",
  "cityHall.districts.title": "Guía de distritos",
  "cityHall.districts.lead":
    "Ejem. Plantas distintas prefieren hogares distintos. Permitidme mostraros el barrio digno de vuestra maceta.",
  "cityHall.districts.0.name": "Barrio de los invernaderos",
  "cityHall.districts.0.text":
    "Una ciudad de cristal, luz y humedad para plantas de interior y orquídeas.",
  "cityHall.districts.0.note": "La mañana comienza leyendo la luz tras el cristal; al mediodía, los pulverizadores llenan las calles.",
  "cityHall.districts.1.name": "Distrito de los huertos",
  "cityHall.districts.1.text":
    "Parcelas cuadradas de verduras y hierbas comparten las aguas del Río de las Venas.",
  "cityHall.districts.1.note": "Los vecinos acuerdan cuándo abrir los canales y comparten las cestas de cosecha bajo el pabellón.",
  "cityHall.districts.2.name": "Colina de los frutales",
  "cityHall.districts.2.text":
    "Cítricos y árboles frutales cambian de flores y aroma con cada estación.",
  "cityHall.districts.2.note": "Las laderas altas reciben la brisa. Se ayudan con la polinización y, después, con la cosecha.",
  "cityHall.districts.3.name": "Callejón de los semilleros",
  "cityHall.districts.3.text":
    "Un callejón para amantes de semillas y brotes. La maceta más pequeña guarda el mayor futuro.",
  "cityHall.districts.3.note": "Las etiquetas anotan la fecha de siembra; las semillas sobrantes van a la caja de intercambio.",
  "cityHall.districts.4.name": "Calle de los cuidados",
  "cityHall.districts.4.text":
    "Un vivero común donde se comparten saberes de trasplante, poda y riego.",
  "cityHall.districts.4.note": "Mesas y herramientas son comunes. Traed una maceta débil y algún saber acudirá en su ayuda.",
  // P3 Crónica. Abre con el preámbulo del Alcalde (toda página encabeza con la voz del Alcalde · #469 cambio B).
  "cityHall.guide.vista": "Vista de la ciudad",
  "cityHall.guide.landmarks": "Río de las Venas y lugares",
  "cityHall.guide.crest": "Escudo cívico",
  "cityHall.guide.crest.text": "Un fondo marfil, dos pilares verdes y una barra rosa forman la letra H: la bandera y emblema cívico de Hanōba.",
  "cityHall.guide.specialties": "Especialidades locales",
  "cityHall.guide.specialties.text": "Follaje, cosechas, frutales, semillas y brotes, y herramientas de cuidado: el orgullo de cinco distritos.",
  "cityHall.nav.jumpBack": "Retroceder 5 páginas",
  "cityHall.nav.jumpForward": "Avanzar 5 páginas",
  "book.nav.first": "Primera página",
  "book.nav.last": "Última página",
  "cityHall.nav.toc": "Índice",
  "cityHall.chronicle.title": "Crónica",
  "cityHall.chronicle.lead":
    "Ejem. Permitidme contaros un poco de cómo llegó a ser nuestra ciudad.",
  "cityHall.chronicle.entry.0.era": "Año Uno, Primavera",
  "cityHall.chronicle.entry.0.text":
    "El primer alcalde, Botanics von Hanōba, planta la primera maceta sobre el páramo. El día en que aparece el brote se decreta como el nacimiento de la ciudad.",
  "cityHall.chronicle.entry.1.era": "Año Uno, Verano",
  "cityHall.chronicle.entry.1.text":
    "El Alcalde proclama: «No existe planta alguna llamada mala hierba». Se prohíbe para siempre dictar cualquier ordenanza que sitúe a una por encima de otra.",
  "cityHall.chronicle.entry.2.era": "Año Uno, Otoño",
  "cityHall.chronicle.entry.2.text":
    "Las aguas del río Nervadura nutren por primera vez el barrio de los invernaderos.",
  "cityHall.chronicle.entry.3.era": "Año Uno, Invierno",
  "cityHall.chronicle.entry.3.text":
    "Se decreta que todas las parcelas sean cuadradas. El motivo queda registrado únicamente como «porque es hermoso».",
  "cityHall.chronicle.note":
    "Cada vez que llega un ciudadano, esta crónica se sigue escribiendo.",
  // P4 Ordenanzas de la ciudad (la Carta de Hanōba, cada artículo con el comentario del Alcalde). Abre con el preámbulo del Alcalde (#469 cambio B).
  "cityHall.ordinance.title": "Ordenanzas de la ciudad",
  "cityHall.ordinance.lead":
    "Ejem. He aquí la carta de nuestra ciudad. Solemne, sí, pero cada artículo es una norma hecha para las plantas.",
  "cityHall.ordinance.0.article": "Artículo I (Tierra)",
  "cityHall.ordinance.0.text":
    "El alquiler de la tierra en la Ciudad de Hanōba será gratuito, mientras se cultive una planta.",
  "cityHall.ordinance.0.commentary":
    "La voluntad de cultivar es en sí misma tu alquiler. Regar, contemplar una hoja: con eso ya has pagado por completo.",
  "cityHall.ordinance.1.article": "Artículo II (Parcela)",
  "cityHall.ordinance.1.text":
    "A cada parcela se añadirá una fotografía cuadrada y una palabra.",
  "cityHall.ordinance.1.commentary":
    "Las parcelas son cuadradas, y solo cuadradas. ¿Por qué? Porque son hermosas. Razón más que suficiente.",
  "cityHall.ordinance.2.article": "Artículo III (Residente)",
  "cityHall.ordinance.2.text":
    "Quien haya dado un nombre será considerado ciudadano.",
  "cityHall.ordinance.2.commentary":
    "Dar un nombre es presentar la solicitud de residencia. No tiene por qué ser tu nombre verdadero. Basta con que seas tú mismo.",
  "cityHall.ordinance.3.article": "Artículo IV (Igualdad)",
  "cityHall.ordinance.3.text":
    "La ciudad ama a todas las plantas por igual. En esta ciudad no existe planta alguna con el nombre de mala hierba.",
  "cityHall.ordinance.3.commentary":
    "El musgo en la sombra, la suculenta junto al alero: todos son tesoros de la ciudad. Jamás se promulgará una ordenanza que las ordene por rango.",
  "cityHall.ordinance.4.article": "Artículo V (Fotografía)",
  "cityHall.ordinance.4.text":
    "Las fotografías que se exhiban en esta ciudad serán únicamente de plantas.",
  "cityHall.ordinance.4.commentary":
    "Que las personas y las mascotas brillen cada una en su propia ciudad. Esta es una ciudad de plantas.",
  // La breve palabra del Alcalde que se añade al subir de nivel.
  "cityHall.flavor.citizen":
    "Tu residencia queda debidamente recibida. Bienvenidos, ciudadanos.",
  "cityHall.flavor.tenured":
    "Ejem. Ahora eres un viejo amigo de la ciudad. He dejado abiertas las salas interiores para ti.",
  // Elementos de la interfaz de CityHallBook.
  "cityHall.mayorTitle": "Alcalde {name}",
  "book.nav.aria": "Pasar la página",
  "book.nav.prev": "Página anterior",
  "book.nav.prev.label": "Atrás",
  "book.nav.next": "Página siguiente",
  "book.nav.next.label": "Siguiente",
  "book.nav.indicator": "{page} / {total}",

  // Gaceta Municipal (gazette.ts / GazetteBook · #164). Un historial de cambios estático narrado con
  // la voz del Alcalde Botanics von Hanōba. Comparte el mismo paginador de libro (BookPager) que el
  // manual del ciudadano. Los artículos se numeran del más antiguo al más reciente; sin página guardada
  // la primera visita abre la última página, la más reciente (#533).
  "gazette.book.title": "La Gaceta Municipal de Hanōba",
  // Artículo 0: la revisión del manual del ciudadano (#137).
  "gazette.articles.0.heading": "El manual del ciudadano, revisado por completo",
  "gazette.articles.0.body.0":
    "Ejem. He revisado por completo el manual del ciudadano. Las guías de cada distrito, la crónica de la ciudad, las ordenanzas: todo lo que un viajero querría saber, reunido de nuevo en un solo volumen.",
  "gazette.articles.0.body.1":
    "Tómalo, hojéalo, y los orígenes y las reglas de Hanōba quedarán claros de un vistazo. Ya no habrá lugar para perderse.",
  "gazette.articles.0.closing": "Llévate este volumen como compañero de viaje.",
  "gazette.articles.0.link.0.label": "Abrir el manual del ciudadano",
  // Artículo 1: soporte multilingüe del idioma de visualización (#147).
  "gazette.articles.1.heading": "Nuestro idioma se abre al mundo",
  "gazette.articles.1.body.0":
    "Ejem. He cambiado el idioma predeterminado de Hanōba al inglés y he puesto en marcha, como es debido, el soporte multilingüe. El cambio está disponible desde cualquier página.",
  "gazette.articles.1.body.1":
    "Las palabras difieren, pero el corazón de quien cultiva es uno solo. Recibir a los amantes de las plantas de cada rincón del mundo: esa es la medida de nuestra ciudad.",
  "gazette.articles.1.closing": "A los amigos que llegan de lejos, se les da la misma bienvenida que a ti.",
  // Artículo 2: apertura de la urna ciudadana y el censo municipal (#160 · #162).
  "gazette.articles.2.heading": "Dos ventanillas cívicas, abiertas a la vez",
  "gazette.articles.2.body.0":
    "Ejem. He abierto la urna ciudadana y una ventanilla para ver el impulso de popularidad de las variedades. La primera recoge tu voz; la segunda muestra qué variedades están en auge ahora mismo en esta ciudad.",
  "gazette.articles.2.body.1":
    "Por fin contamos con un modo adecuado de reflejar en la vida municipal tanto la voz de los ciudadanos como el impulso de las variedades.",
  "gazette.articles.2.closing": "No pierdo de vista ni tu voto ni el auge de una variedad.",
  "gazette.articles.2.link.0.label": "Ir a la urna ciudadana",
  "gazette.articles.2.link.1.label": "Ir al censo municipal",
  // Artículo 3 (el más antiguo): "Tus plantas" une nombre y perfil (#104).
  "gazette.articles.3.heading": "«Tus plantas», ahora en una sola tarjeta",
  "gazette.articles.3.body.0":
    "Ejem. He revisado la pantalla de «Tus plantas» y he unido tu nombre y tu perfil en una sola tarjeta.",
  "gazette.articles.3.body.1":
    "Ahora, con solo mirar esa tarjeta, se sabe qué clase de ciudadano eres.",
  "gazette.articles.3.closing": "Tu tarjeta también será, sin duda, motivo de orgullo.",
  "gazette.articles.3.link.0.label": "Ver tus plantas",
  // Artículo 4: apertura de las reacciones (flores) y los comentarios (#529 · #530 · #142 · #537).
  "gazette.articles.4.heading": "Una flor para regalar, una palabra para compartir",
  "gazette.articles.4.body.0":
    "Ejem. He hecho posible enviar una flor amarilla en señal de aprecio a una publicación, y añadir además unas palabras propias. Y si cambias de parecer, toca de nuevo esa flor y el obsequio queda retirado: el alcalde no guarda rencor.",
  "gazette.articles.4.body.1":
    "Volcar el corazón hacia la maceta de otro, e intercambiar palabras: eso también forma parte de la labor de cultivo de esta ciudad.",
  "gazette.articles.4.closing":
    "Ni una sola de tus flores, ni una sola palabra, se perderán: todas se convierten en sustento para el cultivo.",
  "gazette.articles.4.link.0.label": "Ver las plantas de todos",
  // Artículo 5 (el más reciente): «Ver más» abre la vista más allá del límite de 100 macetas (#554).
  "gazette.articles.5.heading": "Cada maceta, ahora a tu alcance",
  "gazette.articles.5.body.0":
    "Ejem. Hasta ahora, solo podía contemplarse un centenar de macetas a la vez. Lo que cultivabais más allá de la centésima maceta ha preocupado al alcalde todo este tiempo.",
  "gazette.articles.5.body.1":
    "Así que he colocado un «Ver más» en cada una de las tres ventanillas: la entrada, las plantas de todos y tus plantas. Pulsa, y podrás caminar hasta las macetas que aguardan más adentro.",
  "gazette.articles.5.closing":
    "Ninguna maceta que hayáis cultivado se olvida. Id hasta el fondo y contempladlas todas.",
  "gazette.articles.5.link.0.label": "Ver las plantas de todos",
  "gazette.articles.5.link.1.label": "Ver tus plantas",
};
