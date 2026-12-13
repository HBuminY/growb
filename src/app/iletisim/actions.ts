"use server";

export type ContactFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: {
    service?: string;
    sector?: string;
    phone?: string;
    timeSlot?: string;
    kvkk?: string;
  };
  submitted?: {
    service: string;
    sector: string;
    phone: string;
    timeSlot: string;
  };
};

export async function submitContactRequest(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const service = String(formData.get("service") ?? "").trim();
  const sector = String(formData.get("sector") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const timeSlot = String(formData.get("timeSlot") ?? "").trim();
  const kvkk = formData.get("kvkk") === "on";

  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (!service) {
    errors.service = "Lütfen ilgilendiğiniz hizmeti veya paketi seçin.";
  }

  if (sector.length < 2) {
    errors.sector = "Lütfen işletmenizin sektörünü kısaca yazın.";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Lütfen geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).";
  }

  if (!timeSlot) {
    errors.timeSlot = "Lütfen uygun olduğunuz zaman aralığını seçin.";
  }

  if (!kvkk) {
    errors.kvkk = "Devam etmek için KVKK aydınlatma metnini onaylamanız gerekir.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Eksik veya hatalı alanları kontrol edin.",
      errors,
    };
  }

  return {
    status: "success",
    message:
      "Talebiniz alındı. Çalışma saatleri içinde Mehmet Elma’nın hattından dönüş yapılacaktır.",
    submitted: {
      service,
      sector,
      phone,
      timeSlot,
    },
  };
}
