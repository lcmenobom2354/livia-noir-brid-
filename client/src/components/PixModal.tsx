import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface PixModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PIX_KEY =
  "00020126580014BR.GOV.BCB.PIX0136f3e23246-6efe-426b-ade1-f62fbbb9017b520400005303986540529.905802BR5918Lucas Vilar Araujo6009SAO PAULO62140510zORvytE3uL6304561D";

export default function PixModal({ isOpen, onClose }: PixModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      prompt("Copie a chave PIX abaixo:", PIX_KEY);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[rgba(8,10,20,0.45)] flex items-center justify-center p-5 z-50"
      onClick={handleBackdropClick}
      data-testid="modal-backdrop"
    >
      <div className="w-full max-w-[460px] bg-card p-5 rounded-xl relative shadow-[0_20px_40px_rgba(2,6,23,0.35)]">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 border-0 bg-transparent text-lg cursor-pointer hover-elevate p-1 rounded"
          aria-label="Fechar"
          data-testid="button-close-modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-semibold text-center text-foreground mb-2" data-testid="text-modal-title">
          Chave PIX
        </h2>

        <p className="text-muted-foreground text-center mt-0 mb-4" data-testid="text-modal-subtitle">
          Use essa chave no seu aplicativo bancário para pagar{" "}
          <strong className="text-foreground">R$29,90</strong>
        </p>

        <div className="flex flex-col gap-2 items-center my-4">
          <code
            className="inline-block py-3 px-3.5 rounded-lg bg-[#f3f4f8] dark:bg-secondary border border-[#eaecf3] dark:border-secondary-border min-w-[220px] text-center font-mono text-foreground break-words text-sm w-full"
            data-testid="text-pix-key"
          >
            {PIX_KEY}
          </code>
          <Button
            onClick={handleCopy}
            variant="secondary"
            className="w-full"
            data-testid="button-copy-pix"
          >
            {copied ? "Copiado!" : "Copiar"}
          </Button>
        </div>

        <p className="text-muted-foreground text-center mt-2 text-sm" data-testid="text-modal-instruction">
          Depois de pagar, envie o comprovante para:{" "}
          <a
            href="https://t.me/liviaketlynbrid?start=Oi%2C+fiz+o+pagamento%21"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold no-underline hover-elevate"
            data-testid="link-modal-whatsapp"
          >
            Enviar Comprovante
          </a>
          .
        </p>
      </div>
    </div>
  );
}
