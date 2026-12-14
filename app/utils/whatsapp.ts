const WHATSAPP_NUMBER = "+5521989309034"; //

export function getWhatsAppUrl(serviceName?: string): string{
    const message = serviceName
        ? `Olá Izabela! Gostaria de saber mais detalhes e disponibilidade para o procedimento de  ${serviceName}.`
        : "Olá Izabela! Vim pelo site e gostaria de agendar uma avaliação estética.";
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}