"use client";
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "../shared/Button";

<<<<<<< Updated upstream
const fieldMessages = {
  nome: "Informe seu nome para sabermos como te chamar.",
  email: "Digite um e-mail válido, como nome@exemplo.com.",
  assunto: "Informe o assunto, por exemplo: dúvida sobre um jogo.",
  mensagem: "Escreva sua mensagem para que possamos responder.",
};

=======
>>>>>>> Stashed changes
export default function ContactForm() {
  const router = useRouter();
  const [values, setValues] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });
  const [touched, setTouched] = useState({});
<<<<<<< Updated upstream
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
=======

  function isValid(name) {
    const value = values[name].trim();
    if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    return value.length > 0;
  }

  function changeValue(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  function touchField(event) {
    setTouched({ ...touched, [event.target.name]: true });
  }

  function submit(event) {
    event.preventDefault();
    setTouched({ nome: true, email: true, assunto: true, mensagem: true });
    if (
      isValid("nome") &&
      isValid("email") &&
      isValid("assunto") &&
      isValid("mensagem")
    )
      router.push("/feedback");
  }

  const inputClass = (name) => {
    if (!touched[name]) return "border-comet";
    return isValid(name)
      ? "border-validationSuccess"
      : "border-validationError";
  };

  return (
    <form noValidate onSubmit={submit}>
      <div className="min-h-[112px]">
        <label htmlFor="nome" className="block">
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          placeholder="Ex.: Ana Souza"
          value={values.nome}
          onChange={changeValue}
          onBlur={touchField}
          required
          className={`mt-1 h-[60px] w-full rounded-full border bg-pureWhite px-5 text-lg text-space outline-none focus:ring-2 focus:ring-comet ${inputClass("nome")}`}
        />
        {touched.nome && !isValid("nome") && (
          <p className="min-h-6 text-sm text-validationText">
            Informe seu nome para sabermos como te chamar.
          </p>
        )}
      </div>
      <div className="min-h-[112px]">
        <label htmlFor="email" className="block">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="nome@exemplo.com"
          value={values.email}
          onChange={changeValue}
          onBlur={touchField}
          required
          className={`mt-1 h-[60px] w-full rounded-full border bg-pureWhite px-5 text-lg text-space outline-none focus:ring-2 focus:ring-comet ${inputClass("email")}`}
        />
        {touched.email && !isValid("email") && (
          <p className="min-h-6 text-sm text-validationText">
            Digite um e-mail válido, como nome@exemplo.com.
          </p>
        )}
      </div>
      <div className="min-h-[112px]">
        <label htmlFor="assunto" className="block">
          Assunto
        </label>
        <input
          id="assunto"
          name="assunto"
          type="text"
          placeholder="Ex.: Dúvida sobre Lumenfall"
          value={values.assunto}
          onChange={changeValue}
          onBlur={touchField}
          required
          className={`mt-1 h-[60px] w-full rounded-full border bg-pureWhite px-5 text-lg text-space outline-none focus:ring-2 focus:ring-comet ${inputClass("assunto")}`}
        />
        {touched.assunto && !isValid("assunto") && (
          <p className="min-h-6 text-sm text-validationText">
            Informe o assunto, por exemplo: dúvida sobre um jogo.
          </p>
        )}
      </div>
      <div className="min-h-[270px]">
        <label htmlFor="mensagem" className="block">
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          placeholder="Escreva aqui o que gostaria de nos contar"
          value={values.mensagem}
          onChange={changeValue}
          onBlur={touchField}
          required
          className={`mt-1 h-[200px] w-full rounded-[40px] border bg-pureWhite px-5 py-4 text-lg text-space outline-none focus:ring-2 focus:ring-comet ${inputClass("mensagem")}`}
        />
        {touched.mensagem && !isValid("mensagem") && (
          <p className="min-h-6 text-sm text-validationText">
            Escreva sua mensagem para que possamos responder.
          </p>
        )}
      </div>
>>>>>>> Stashed changes
      <Button className="mt-10 h-[60px] w-full" type="submit">
        Enviar mensagem
      </Button>
    </form>
  );
}
