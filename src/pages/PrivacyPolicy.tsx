import logo from "@/assets/logo-piocepse.png";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const sections = [
  {
    title: "1. Introdução",
    content: "A Piocepse, comprometida com a transparência, a segurança e a proteção dos dados pessoais de seus clientes e usuários, estabelece a presente Política de Privacidade com o objetivo de esclarecer, de forma clara e acessível, como ocorre a coleta, utilização, armazenamento e proteção das informações pessoais tratadas no âmbito de sua plataforma digital, em conformidade com a Lei Geral de Proteção de Dados Pessoais.",
  },
  {
    title: "2. Dados Coletados",
    content: "Na condição de controladora dos dados pessoais, a Piocepse realiza o tratamento das informações fornecidas diretamente pelo titular no momento da finalização de compras em seu site, limitando-se aos dados estritamente necessários para a consecução de suas finalidades legítimas, em observância ao princípio da necessidade, previsto no art. 6º, inciso III, da LGPD. Dentre os dados coletados, incluem-se, de forma exemplificativa, nome completo, endereço de e-mail, telefone e endereço para entrega, podendo também ocorrer a coleta automática de determinadas informações de navegação, como endereço de IP, tipo de dispositivo, navegador utilizado e páginas acessadas, por meio de tecnologias como cookies.",
  },
  {
    title: "3. Finalidade do Tratamento",
    content: "Os dados pessoais são tratados com a finalidade de viabilizar a execução da relação contratual estabelecida com o usuário, especialmente para o processamento de pedidos, confirmação de compras e entrega dos produtos adquiridos, bem como para garantir o adequado funcionamento do site, incluindo funcionalidades essenciais como o carrinho de compras. Adicionalmente, mediante o consentimento livre, informado e inequívoco do titular, nos termos do art. 7º, inciso I, e art. 8º da LGPD, os dados poderão ser utilizados para o envio de comunicações institucionais e promocionais, incluindo campanhas de marketing direto (e-mail marketing), sendo assegurado ao titular o direito de revogar tal consentimento a qualquer tempo.",
  },
  {
    title: "4. Cookies e Tecnologias Semelhantes",
    content: "A Piocepse utiliza cookies e tecnologias semelhantes para melhorar a experiência do usuário em sua plataforma, permitindo o reconhecimento de preferências, a manutenção de funcionalidades essenciais e a obtenção de informações estatísticas sobre a utilização do site. Tais tecnologias podem incluir cookies necessários ao funcionamento do site, cookies analíticos e, quando aplicável, cookies de marketing. O usuário poderá, a qualquer momento, configurar seu navegador para bloquear ou excluir cookies, ciente de que determinadas funcionalidades do site poderão ser afetadas.",
  },
  {
    title: "5. Compartilhamento de Dados",
    content: "Para a adequada prestação de seus serviços, a Piocepse poderá compartilhar dados pessoais com terceiros estritamente necessários à execução das atividades operacionais, tais como intermediadores de pagamento, serviços logísticos e ferramentas tecnológicas utilizadas para viabilizar o funcionamento da plataforma, os quais poderão realizar o tratamento de dados de acordo com suas próprias políticas de privacidade e padrões de segurança, não sendo a Piocepse responsável pelo tratamento realizado por tais terceiros fora de seu ambiente.",
  },
  {
    title: "6. Segurança e Armazenamento",
    content: "A Piocepse adota medidas técnicas e administrativas aptas a proteger os dados pessoais contra acessos não autorizados, situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou qualquer forma de tratamento inadequado ou ilícito, em conformidade com o disposto no art. 46 da LGPD. Os dados serão armazenados pelo período necessário ao cumprimento das finalidades para as quais foram coletados, bem como para o atendimento de obrigações legais, regulatórias ou exercício regular de direitos.",
  },
  {
    title: "7. Direitos do Titular",
    content: "Nos termos do art. 18 da LGPD, o titular dos dados pessoais possui o direito de obter, a qualquer momento e mediante requisição, a confirmação da existência de tratamento, o acesso aos dados, a correção de informações incompletas, inexatas ou desatualizadas, a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a legislação, bem como a portabilidade dos dados, quando aplicável, e a revogação do consentimento previamente concedido.",
  },
  {
    title: "8. Encarregado de Dados (DPO)",
    content: "Nos termos da legislação aplicável, a Piocepse indica como encarregado pelo tratamento de dados pessoais o Sr. Pedro Novais Harte, que atua como Project Manager, sendo o responsável por atuar como canal de comunicação entre a Piocepse, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD). Para o exercício de seus direitos ou em caso de dúvidas sobre esta Política de Privacidade, o titular poderá entrar em contato por meio do seguinte canal: contato@piocepse.com.br.",
  },
  {
    title: "9. Alterações",
    content: "A presente Política de Privacidade poderá ser alterada a qualquer momento, a critério da Piocepse, especialmente para adequação a mudanças legislativas, regulatórias ou operacionais, sendo recomendada a sua revisão periódica pelo usuário, produzindo efeitos a partir de sua disponibilização no site.",
  },
  {
    title: "10. Legislação Aplicável",
    content: "Esta Política é regida pela legislação da República Federativa do Brasil, em especial pela Lei nº 13.709/2018 (LGPD), e deve ser interpretada em conjunto com os demais documentos legais da plataforma.",
  },
];

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Header */}
        <div className="mb-10">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-8 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao início
          </Button>

          <div className="flex flex-col items-center text-center gap-6">
            <img src={logo} alt="Piocepse" className="h-20" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Política de Privacidade
            </h1>
            <div className="w-16 h-1 bg-primary rounded-full" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Última atualização: 11/04/2026</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
