export const getSteps = (pageType) => [
    {
        title: "Elige tu tipo de página",
        description: "¿Qué quieres crear para tu negocio?",
        label: "Tipo de página",
    },
    {
        title: "Cuéntanos sobre tu marca",
        description: "Esta información ayudará a personalizar tu página.",
        label: "Tu marca",
    },
    {
        title: "Conecta con tus clientes",
        description: "Agrega tus medios de contacto y redes sociales.",
        label: "Contacto",
    },
    pageType === "ecommerce"
        ? {
            title: "Agrega tus productos",
            description: "Comienza a construir tu catálogo digital.",
            label: "Productos",
        }
        : {
            title: "Personaliza tus enlaces",
            description: "Agrega el contenido principal de tu landing.",
            label: "Contenido",
        },
    {
        title: "Dale personalidad a tu página",
        description: "Ajusta los últimos detalles antes de publicarla.",
        label: "Diseño",
    },
];