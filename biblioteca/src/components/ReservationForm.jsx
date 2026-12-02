import { useState } from "react";
import { emit } from "../lib/eventBus";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";

/**
 * Confere se o e-mail tem "@" e um ponto depois dele.
 */
function isValidEmail(value) {
  const at = value.indexOf("@");
  const dot = value.lastIndexOf(".");
  return at > 0 && dot > at + 1 && dot < value.length - 1;
}

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");

  function handleChange(event) {
    setEmail(event.target.value); // input controlado
    setError(""); // o erro some quando o usuário corrige
  }

  function handleSubmit(event) {
    event.preventDefault(); // evita recarregar a página
    const cleanEmail = email.trim(); // tira espaços

    if (cleanEmail === "" || !isValidEmail(cleanEmail)) {
      setConfirmation("");
      setError("Digite seu e-mail para continuar.");
      return;
    }

    setError("");
    setConfirmation(`Reserva registrada para ${cleanEmail}.`);
    setEmail("");
    emit(`Reserva enviada: ${cleanEmail}`);
  }

  return (
    <Card>
      <CardContent>
        <h2 className="mb-3 font-semibold">Reservar por e-mail</h2>

        {/* noValidate: a validação é a nossa, não a do navegador */}
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <Input
            type="text"
            value={email}
            onChange={handleChange}
            placeholder="nome@exemplo.com"
            className="focus:ring-2 focus:ring-amber-500"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          {confirmation && <p className="text-sm text-green-700">{confirmation}</p>}
          <Button type="submit" size="sm">
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}