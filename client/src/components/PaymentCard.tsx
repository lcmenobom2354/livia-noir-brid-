import { useState } from "react";
import { Button } from "@/components/ui/button";
import preview1 from "@assets/preview1.jpg_1761949271928.jpg";
import preview2 from "@assets/preview2.jpg_1761949271929.jpg";
import preview3 from "@assets/preview3.jpg_1761949866581.jpg";
import preview4 from "@assets/preview4.jpg_1761949271923.jpg";
import PixModal from "./PixModal";

export default function PaymentCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full max-w-[460px] bg-card rounded-xl p-7 shadow-[0_10px_30px_rgba(16,24,40,0.08)]">
        <div className="flex flex-col items-center text-center">
          <img
            src={preview3}
            alt="Conteúdo Exclusivo"
            className="w-full max-w-[280px] rounded-lg object-cover mb-4"
            data-testid="img-hero"
          />

          <h1 className="text-[28px] font-bold text-foreground mb-1 tracking-wide font-['Montserrat']" data-testid="text-title">
            ACESSO EXCLUSIVO
          </h1>

          <p className="text-[30px] font-bold text-primary my-1.5 font-['Poppins']" data-testid="text-price">
            R$ <span>29,90</span>
          </p>

          <section className="w-full my-[18px] text-left">
            <h2 className="text-lg font-semibold text-foreground mb-2.5 font-['Poppins']" data-testid="text-preview-title">
              Prévia do Conteúdo 🔥
            </h2>
            <div className="flex flex-col gap-2.5">
              <img
                src={preview1}
                alt="Prévia 1"
                className="w-full rounded-lg border border-[#e5e7eb] object-cover"
                data-testid="img-preview-1"
              />
              <img
                src={preview2}
                alt="Prévia 2"
                className="w-full rounded-lg border border-[#e5e7eb] object-cover"
                data-testid="img-preview-2"
              />
              <img
                src={preview4}
                alt="Prévia 3"
                className="w-full rounded-lg border border-[#e5e7eb] object-cover"
                data-testid="img-preview-3"
              />
            </div>
          </section>

          <p className="text-[15px] text-muted-foreground leading-relaxed my-3" data-testid="text-description">
            Clique abaixo para gerar o código PIX e fazer o pagamento de{" "}
            <strong className="text-foreground">R$29,90</strong>. Após o
            pagamento, envie o comprovante para receber o link do grupo.
          </p>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="w-full min-h-[50px] text-[17px] font-bold rounded-lg"
            data-testid="button-generate-pix"
          >
            Gerar código PIX
          </Button>

          <p className="text-muted-foreground mt-3.5 text-[15px]" data-testid="text-after-payment">
            Após o pagamento, envie o comprovante para liberação do link do
            grupo:{" "}
            <a
              href="https://t.me/liviaketlynbrid?start=Oi%2C+fiz+o+pagamento%21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold no-underline hover-elevate"
              data-testid="link-whatsapp"
            >
              Enviar Comprovante
            </a>
          </p>

          <small className="block mt-2.5 text-[#9b9bb0] text-xs" data-testid="text-note">
            Este site apenas exibe sua chave PIX — o pagamento é feito no seu
            app bancário.
          </small>
        </div>
      </div>

      <PixModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
