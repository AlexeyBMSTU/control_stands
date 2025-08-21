export const convertToReadable = (iso?: string) => {
  if (!iso) {
    return;
  }
  const dateObject = new Date(iso);
  const readableDate = dateObject.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const readableTime = dateObject.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return [readableDate, ' ', readableTime];
};
