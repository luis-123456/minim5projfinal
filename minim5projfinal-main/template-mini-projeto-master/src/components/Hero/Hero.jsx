import { useState } from "react";
import styles from "./Hero.module.css";


export default function Hero() {
  const [mostrarEmail, setMostrarEmail] = useState(false);

  function mostrarOuEsconderEmail() {
    setMostrarEmail(!mostrarEmail);
  }

  return (
    <section id="sobre" className={styles.hero}>
     
      <div className={styles.content}>
        <h2 className={styles.subtitle}>Olá, eu sou</h2>
        <img src="/fenrir.jpg" alt="The Luisinho" className={styles.image} />
        <h1 className={styles.title}>Luis Henrique</h1>
        <p className={styles.role}>Frontend Developer</p>

        <p className={styles.description}>
          Estudante de desenvolvimento web. 
          Cursando PdA (programadores do amanhâ), e talves pretendo ser caminhoneiro ou quem sabe um futuro programador
        </p>

       
        <div className={styles.buttons}>
          <button 
            onClick={mostrarOuEsconderEmail} 
            className={styles.primaryBtn}
          >
            {mostrarEmail ? "Esconder email" : "Fale comigo"}
          </button>

          <a href="#projetos" className={styles.secondaryBtn}>
            Projetos
          </a>
        </div>

       
        {mostrarEmail && (
          <p className={styles.emailText}>
            Meu E-mail: ferreiraluishenrique00@gmail.com
          </p>
        )}
      </div>

      
      <div className={styles.imageWrapper}>
      
      </div>
    </section>
  );
}