import styles from "../styles/Not-found.module.css"
import Image from 'next/image';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <Image
                src="/img/not-found.png"
                alt="Página não encontrada"
                width={200}
                height={200}
                className={styles.image}
            />
            <h1>Página não encontrada</h1>
            <p>Desculpe, a página que você está procurando não existe.</p>
            <a href="/" className={styles.link}>
                Voltar para a página inicial
            </a>

        </div>
    );
}