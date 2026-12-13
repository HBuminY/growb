"use client";

import { startTransition, useActionState, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2Icon,
  Loader2Icon,
  MessageSquareIcon,
  SendIcon,
} from "lucide-react";

import {
  submitContactRequest,
  type ContactFormState,
} from "@/app/iletisim/actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { status: "idle" };

const packageOptions = [
  "Tek sayfa (₺15.000 + KDV)",
  "İlk kurulum + 3 aylık yönetim",
  "Geniş kurulum + 6 aylık büyüme",
  "Temel Petek (₺39.900 + KDV)",
  "Büyüme Kovanı (₺89.900 + KDV)",
  "Altın Kovan (₺169.900 + KDV)",
] as const;

const timeSlots = [
  "Sabah (09:00–12:00)",
  "Öğle (12:00–15:00)",
  "Öğleden sonra (15:00–19:00)",
] as const;

const selectClassName =
  "h-10 w-full min-w-0 rounded-[4px] border border-input bg-background px-3 py-2 text-base text-foreground transition-[border-color,background-color,box-shadow] outline-none focus-visible:border-onyx focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactRequest,
    initialState,
  );
  const [service, setService] = useState("");
  const [sector, setSector] = useState("");
  const [phone, setPhone] = useState("");
  const [timeSlot, setTimeSlot] = useState<string>(timeSlots[0]);
  const [kvkkChecked, setKvkkChecked] = useState(false);

  if (state.status === "success" && state.submitted) {
    const waText = encodeURIComponent(
      `Merhaba, ön görüşme talep ediyorum.\nKonu: ${state.submitted.service}\nSektör: ${state.submitted.sector}\nTelefon: ${state.submitted.phone}\nUygun zaman: ${state.submitted.timeSlot}`,
    );
    const waHref = `https://wa.me/${site.phoneTel.replace("+", "")}?text=${waText}`;

    return (
      <div aria-live="polite" className="flex flex-col gap-4">
        <Alert className="border-l-4 border-l-leaf bg-background/60">
          <CheckCircle2Icon className="text-leaf" aria-hidden="true" />
          <AlertTitle className="font-heading font-semibold">
            Görüşme talebiniz kaydedildi
          </AlertTitle>
          <AlertDescription className="flex flex-col gap-3 pt-1">
            <p>{state.message}</p>
            <dl className="grid gap-2 rounded-lg border border-border bg-card/70 p-3 text-xs text-foreground sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Konu</dt>
                <dd className="font-medium">{state.submitted.service}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Sektör</dt>
                <dd className="font-medium">{state.submitted.sector}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Telefon</dt>
                <dd className="font-medium tabular-nums">
                  {state.submitted.phone}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Zaman</dt>
                <dd className="font-medium">{state.submitted.timeSlot}</dd>
              </div>
            </dl>
          </AlertDescription>
        </Alert>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "default", size: "default" }))}
          >
            <MessageSquareIcon data-icon="inline-start" aria-hidden="true" />
            <span>WhatsApp üzerinden hemen yazın</span>
          </a>
        </div>
      </div>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div aria-live="polite">
        {state.status === "error" && state.message ? (
          <Alert variant="destructive">
            <AlertTitle className="font-heading font-semibold">
              Form gönderilemedi
            </AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        ) : null}
      </div>

      <FieldGroup>
        <Field data-invalid={!!state.errors?.service}>
          <FieldLabel htmlFor="contact-service">Hizmet veya paket</FieldLabel>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            aria-invalid={!!state.errors?.service}
            className={selectClassName}
          >
            <option value="" disabled>
              Seçim yapın…
            </option>
            <optgroup label="Paketler">
              {packageOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </optgroup>
            <optgroup label="Hizmetler">
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </optgroup>
          </select>
          <FieldError>
            {state.errors?.service}
          </FieldError>
        </Field>

        <Field data-invalid={!!state.errors?.sector}>
          <FieldLabel htmlFor="contact-sector">Sektörünüz</FieldLabel>
          <Input
            id="contact-sector"
            name="sector"
            type="text"
            autoComplete="organization-title"
            placeholder="Ör. Nakliyat, klinik, butik otel…"
            value={sector}
            onChange={(event) => setSector(event.target.value)}
            aria-invalid={!!state.errors?.sector}
          />
          <FieldError>{state.errors?.sector}</FieldError>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!state.errors?.phone}>
            <FieldLabel htmlFor="contact-phone">Telefon numaranız</FieldLabel>
            <Input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="05XX XXX XX XX…"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={!!state.errors?.phone}
            />
            <FieldError>{state.errors?.phone}</FieldError>
          </Field>

          <Field data-invalid={!!state.errors?.timeSlot}>
            <FieldLabel htmlFor="contact-time">Arama zamanı</FieldLabel>
            <select
              id="contact-time"
              name="timeSlot"
              value={timeSlot}
              onChange={(event) => setTimeSlot(event.target.value)}
              aria-invalid={!!state.errors?.timeSlot}
              className={selectClassName}
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <FieldError>{state.errors?.timeSlot}</FieldError>
          </Field>
        </div>

        <Field orientation="horizontal" data-invalid={!!state.errors?.kvkk}>
          <Checkbox
            id="contact-kvkk"
            name="kvkk"
            value="on"
            checked={kvkkChecked}
            onCheckedChange={(checked) => setKvkkChecked(checked === true)}
            aria-invalid={!!state.errors?.kvkk}
          />
          <FieldContent>
            <FieldLabel htmlFor="contact-kvkk" className="font-normal">
              <span>
                <Link
                  href="/kvkk-aydinlatma-metni"
                  className="font-medium underline decoration-leaf underline-offset-4 hover:decoration-foreground"
                >
                  KVKK aydınlatma metnini
                </Link>{" "}
                okudum, iletişim kurulmasını onaylıyorum.
              </span>
            </FieldLabel>
            <FieldDescription>
              Onay olmadan talep gönderilmez.
            </FieldDescription>
            <FieldError>{state.errors?.kvkk}</FieldError>
          </FieldContent>
        </Field>
      </FieldGroup>

      <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-fit">
        {isPending ? (
          <>
            <Loader2Icon
              data-icon="inline-start"
              className="animate-spin"
              aria-hidden="true"
            />
            <span>Gönderiliyor…</span>
          </>
        ) : (
          <>
            <SendIcon data-icon="inline-start" aria-hidden="true" />
            <span>Görüşme isteği gönder</span>
          </>
        )}
      </Button>
    </form>
  );
}
