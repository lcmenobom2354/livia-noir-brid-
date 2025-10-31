import { useState } from "react";
import PixModal from "../PixModal";
import { Button } from "@/components/ui/button";

export default function PixModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-7">
      <Button onClick={() => setIsOpen(true)}>Abrir Modal PIX</Button>
      <PixModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
