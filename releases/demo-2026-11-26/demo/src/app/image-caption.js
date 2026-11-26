// Preserve ordinary credits verbatim; translate the established AI/date caption.
export function localizeImageCaption(caption, guiLanguage) {
    const match = /^AI-generiert · (\d{2})\.(\d{2})\.(\d{4})$/.exec(caption);
    if (!match || !guiLanguage.startsWith('en')) return caption;
    const [, day, month, year] = match;
    const date = new Date(`${year}-${month}-${day}T00:00:00Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== `${year}-${month}-${day}`) return caption;
    return `AI-generated · ${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)}`;
}
