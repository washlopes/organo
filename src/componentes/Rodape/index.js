import './Rodape.css';

const Rodape = () => {
    return (
        <footer className='rodape'>
            <div className='redes-sociais'>
                <a href="https://www.facebook.com/washlopes" target="_blank" rel="noreferrer"><img src="./imagens/fb.png" alt="Logo do Facebook"/></a>
                <a href="https://www.instagram.com/in/washlopes/" target="_blank" rel="noreferrer"><img src="/imagens/ig.png" alt="Logo do Instagram"/></a>
                <a href="https://www.twitter.com/in/washlopes/" target="_blank" rel="noreferrer"><img src="/imagens/tw.png" alt="Logo do Twitter"/></a>
            </div>
            <div className='logo'>
                <img src="/imagens/logo.png" alt="Logo do Organo"/>
            </div>
            <p>
                Desenvolvido por <strong>Washington Lopes</strong> durante o curso da Alura
            </p>
        </footer>
    );
}

export default Rodape;