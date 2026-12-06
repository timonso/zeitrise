export const dateToDecade = (date: Date) => {
    const year = date.getFullYear();
    return Math.floor(year / 10) * 10;
};

export const parseDateParam = (dateParam: string | null): Date | null => {
    if (!dateParam) return null;
    const dateArray = dateParam.split('-');

    if (dateArray.length === 1 && dateArray[0].toUpperCase().endsWith('X')) {
        dateArray[0] = dateArray[0].replace(/X|x/g, '0');
    }

    const year = Number(dateArray[0]);
    const month = Number(dateArray[1] ? dateArray[1] : 1);
    const day = Number(dateArray[2] ? dateArray[2] : 1);

    const parsedDate = new Date(year, month - 1, day);

    if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
    ) {
        return null;
    }

    return parsedDate;
};

export const formatDateParam = (date: Date): string => {
    const year = String(date.getFullYear()).padStart(4, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};
