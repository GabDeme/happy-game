"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "../shared/Button";

const fieldMessages = {
  nome: "Informe seu nome para sabermos como te chamar.",
  email: "Digite um e-mail válido, como nome@exemplo.com.",
  assunto: "Informe o assunto, por exemplo: dúvida sobre um jogo.",
  mensagem: "Escreva sua mensagem para que possamos responder.",
};

export default function ContactForm() {
  const router = useRouter();
  const [values, setValues] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });
  const [touched, setTouched] = useState({});
  const isValid = (name, value) =>
    name === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      : value.trim().length > 0;
  const field = (name, label, placeholder, multiline = false) => {
    const invalid = touched[name] && !isValid(name, values[name]);
    const valid = touched[name] && !invalid;
    const common = {
      id: name,
      name,
      placeholder,
      required: true,
      value: values[name],
      onChange: (event) =>
        setValues((current) => ({ ...current, [name]: event.target.value })),
      onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
      "aria-invalid": Boolean(invalid),
      "aria-describedby": invalid ? `${name}-error` : undefined,
      className: `mt-1 w-full border bg-pureWhite px-5 text-lg text-space outline-none focus:ring-2 focus:ring-comet ${invalid ? "border-validationError" : valid ? "border-validationSuccess" : "border-comet"} ${multiline ? "h-[200px] rounded-[40px] py-4" : "h-[60px] rounded-full"}`,
    };
    return (
      <div className={multiline ? "min-h-[270px]" : "min-h-[112px]"} key={name}>
        <label htmlFor={name} className="block">
          {label}
        </label>
        {multiline ? (
          <textarea {...common} />
        ) : (
          <input {...common} type={name === "email" ? "email" : "text"} />
        )}
        <p
          id={`${name}-error`}
          className="min-h-6 text-sm text-validationText"
          role={invalid ? "alert" : undefined}
        >
          {invalid ? fieldMessages[name] : ""}
        </p>
      </div>
    );
  };
  function submit(event) {
    event.preventDefault();
    setTouched({ nome: true, email: true, assunto: true, mensagem: true });
    if (Object.entries(values).every(([name, value]) => isValid(name, value)))
      router.push("/feedback");
  }
  return (
    <form noValidate onSubmit={submit}>
      {field("nome", "Nome", "Ex.: Ana Souza")}
      {field("email", "E-mail", "nome@exemplo.com")}
      {field("assunto", "Assunto", "Ex.: Dúvida sobre Lumenfall")}
      {field(
        "mensagem",
        "Mensagem",
        "Escreva aqui o que gostaria de nos contar",
        true,
      )}
      <Button className="mt-10 h-[60px] w-full" type="submit">
        Enviar mensagem
      </Button>
    </form>
  );
}
