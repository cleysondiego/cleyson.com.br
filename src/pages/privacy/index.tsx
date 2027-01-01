import { Head } from '../../components/Head';
import { Layout } from '../../components/Layout';

import styles from './styles.module.scss';

export default function Privacy() {
  return (
    <Layout>
      <Head title='Privacy Policy | Cleyson Diego' />

      <article className={styles.privacy}>
          <h1>Privacy Policy</h1>
          <time>January 1, 2027</time>

          <div className={styles.privacyContent}>
            <p>A sua privacidade é importante para nós.</p>
            <p>É política do cleyson.com respeitar a sua privacidade em relação a qualquer informação que possamos vir a coletar através dos nossos aplicativos.</p>
            <p>Podemos solicitar informações pessoais apenas quando estritamente necessárias para fornecer o serviço. Fazemos por meios legais, com o seu conhecimento e consentimento. Também informamos o motivo da coleta e como os dados serão utilizados.</p>
            <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos os dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>
            <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei ou nos casos descritos nesta política, como a exibição de anúncios pelo Google AdMob.</p>
            <p>O nosso aplicativo pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não nos responsabilizamos por suas respectivas políticas de privacidade.</p>
            <p>Você é livre para recusar a nossa solicitação de informações pessoais, quando solicitado, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>
            <p>O uso continuado de nosso aplicativo será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco.</p>
            <h2>CryptoPrices: anúncios e consentimento</h2>
            <p>O aplicativo CryptoPrices (br.com.cleyson.cryptoprices) exibe anúncios fornecidos pelo Google AdMob. Para exibir e medir anúncios e prevenir fraudes, o Google pode coletar e tratar dados como o ID de publicidade do Android, o endereço IP (que pode indicar a localização aproximada), informações do dispositivo, interações com o aplicativo e os anúncios e dados de diagnóstico.</p>
            <p>O ID de publicidade é um identificador do dispositivo que pode ser redefinido ou excluído pelo usuário. Conforme o seu consentimento e a legislação aplicável, ele pode ser usado para personalizar anúncios. Sem a personalização, você ainda poderá ver anúncios, mas eles serão menos relevantes.</p>
            <p>Como mudar sua escolha:</p>
            <p>- No aplicativo: na tela inicial, toque no ícone de privacidade no topo (Opções de privacidade dos anúncios) para rever ou retirar o consentimento. O ícone aparece quando essa opção está disponível na sua região;</p>
            <p>- No Android: abra as configurações do sistema e procure Privacidade &gt; Anúncios para redefinir ou excluir o ID de publicidade. O caminho pode variar conforme o aparelho.</p>
            <p>Saiba mais em <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer">Como o Google usa informações de sites ou apps que usam nossos serviços</a> e na <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener noreferrer">Política de Privacidade do Google</a>.</p>
            <p>Dúvidas: <a href="mailto:cleyson7@hotmail.com">cleyson7@hotmail.com</a>.</p>
            <h2>Compromisso do Usuário</h2>
            <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que os nossos aplicativos oferece e com caráter enunciativo, mas não limitativo:</p>
            <p>- Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</p>
            <p>- Não divulgar conteúdo ou propaganda de natureza racista, xenofóbica, casas de apostas online, pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</p>
            <p>- Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou sobre cassinos, apostas desportiva (ex.: Betano), jogos de sorte e azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</p>
            <p>- Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) dos aplicativos do cleyson.com, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos anteriormente mencionados.</p>
          </div>
      </article>
    </Layout>
  )
}