// Doğrulama hata mesajlarını ilgili form alanlarına dağıtır.
// Mesajlar validation.ts'ten gelir; eşleşmeyenler formun üstünde genel hata olarak gösterilir.

const FIELD_BY_MESSAGE: Record<string, string> = {
  "Başlık boş olamaz.": "title",
  "Geçerli bir tarih girin.": "date",
  "Etkinlik tarihi bugünden önce olamaz.": "date",
  "Yer boş olamaz.": "location",
  "Kontenjan 1 veya daha büyük bir tam sayı olmalı.": "capacity",
  "Açıklama en fazla 500 karakter olabilir.": "description",
  "Ad soyad boş olamaz.": "fullName",
  "E-posta boş olamaz.": "email",
  "Geçerli bir e-posta adresi girin.": "email",
};

export interface GroupedErrors {
  fields: Record<string, string>;
  general: string[];
}

export function groupErrors(errors: string[]): GroupedErrors {
  const grouped: GroupedErrors = { fields: {}, general: [] };
  for (const error of errors) {
    const field = FIELD_BY_MESSAGE[error];
    if (field && !grouped.fields[field]) grouped.fields[field] = error;
    else if (!field) grouped.general.push(error);
  }
  return grouped;
}
