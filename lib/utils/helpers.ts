export const cloudinaryImage = (filename: string, folder: string) => {
  return `https://res.cloudinary.com/meyoron-aghogho/image/upload/${folder}/${filename}`;
};

cloudinaryImage.dartCodeshot = (filename: string) => {
  return cloudinaryImage(filename, 'projects/codeshots/dart');
};

cloudinaryImage.goCodeshot = (filename: string) => {
  return cloudinaryImage(filename, 'projects/codeshots/go');
};

cloudinaryImage.jsCodeshot = (filename: string) => {
  return cloudinaryImage(filename, 'projects/codeshots/js');
};

cloudinaryImage.people = (filename: string) => {
  return cloudinaryImage(filename, 'people');
};

cloudinaryImage.portfolio = (filename: string) => {
  return cloudinaryImage(filename, 'projects/portfolios');
};

cloudinaryImage.project = (filename: string) => {
  return cloudinaryImage(filename, 'projects');
};

cloudinaryImage.book = (filename: string) => {
  return cloudinaryImage(filename, 'books');
};

/** 'https://www.pocketa.mlabs.ng/' to 'pocketa.mlabs.ng' */
export const siteName = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** '2021 to 2026', '2026 to now', or '2020' when it began and ended in one year */
export const formatYears = (start: string, end: string | null) => {
  const from = start.slice(0, 4);
  const to = end?.slice(0, 4) ?? 'now';
  return from === to ? from : `${from} to ${to}`;
};
