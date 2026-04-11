import logo from "@/assets/logo-piocepse.png";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const sections = [
  {
    title: "1. Aceitação dos Termos",
    content: "Ao acessar e utilizar a plataforma digital da Piocepse, o usuário declara ter lido, compreendido e concordado integralmente com os presentes Termos de Uso, comprometendo-se a respeitar todas as disposições aqui estabelecidas, bem como a legislação vigente da República Federativa do Brasil.",
  },
  {
    title: "2. Objeto",
    content: "A Piocepse disponibiliza, por meio de seu site, a comercialização de produto consistente em shampoo, sendo responsável pela gestão da plataforma e pela intermediação da relação comercial com seus usuários. A empresa poderá, a seu critério, modificar, suspender ou descontinuar funcionalidades do site, mediante comunicação prévia quando aplicável.",
  },
  {
    title: "3. Cadastro e Informações do Usuário",
    content: "Para a realização de compras, o usuário deverá fornecer informações verídicas, completas e atualizadas, sendo responsável pela exatidão dos dados informados, especialmente no que se refere ao endereço de entrega e aos meios de contato, não se responsabilizando a Piocepse por prejuízos decorrentes de informações incorretas ou desatualizadas fornecidas pelo usuário.",
  },
  {
    title: "4. Preços e Disponibilidade",
    content: "Os preços, descrições e disponibilidade dos produtos poderão ser alterados a qualquer momento, sem aviso prévio. Em caso de erro evidente de natureza técnica ou operacional, como falhas grosseiras de precificação, a Piocepse se reserva o direito de corrigir tais informações, podendo, inclusive, cancelar o pedido, mediante comunicação ao usuário e restituição integral dos valores eventualmente pagos.",
  },
  {
    title: "5. Pagamento",
    content: "O processamento de pagamentos poderá ser realizado por meio de plataformas terceiras, responsáveis pela intermediação financeira. A Piocepse não tem acesso a dados sensíveis de pagamento, como números completos de cartões, os quais são tratados diretamente pelos respectivos provedores, de acordo com suas políticas de segurança e privacidade.",
  },
  {
    title: "6. Entrega",
    content: "Os prazos de entrega serão informados no momento da compra e poderão variar conforme a localidade do usuário e a modalidade de envio escolhida. A Piocepse não se responsabiliza por atrasos decorrentes de fatores externos, como falhas logísticas, greves, eventos de força maior ou indisponibilidade dos serviços de transporte, sem prejuízo dos direitos assegurados ao consumidor pela legislação aplicável.",
  },
  {
    title: "7. Garantia e Defeitos",
    content: "Em caso de produto com defeito ou vício, o usuário deverá entrar em contato por meio do e-mail contato@piocepse.com.br, apresentando informações e, quando necessário, evidências do problema relatado. Constatada a procedência da reclamação, a Piocepse providenciará a substituição do produto ou outra solução adequada, nos termos da legislação vigente, sendo assegurada a garantia legal de 30 (trinta) dias para vícios aparentes ou de fácil constatação.",
  },
  {
    title: "8. Direito de Arrependimento",
    content: "Nos termos da legislação vigente, o usuário poderá exercer o direito de arrependimento no prazo de até 7 (sete) dias corridos, contados a partir do recebimento do produto, devendo formalizar sua solicitação por meio do e-mail contato@piocepse.com.br. Nessa hipótese, o produto deverá ser devolvido sem indícios de uso excessivo ou inadequado, e a Piocepse providenciará o reembolso dos valores pagos, conforme a forma de pagamento utilizada na compra.",
  },
  {
    title: "9. Canais de Atendimento",
    content: "A Piocepse poderá disponibilizar canais de atendimento ao usuário por meio de aplicativos de mensagens, como o WhatsApp, com a finalidade de facilitar a comunicação. O uso desses canais é facultativo e poderá envolver o tratamento de dados como número de telefone e conteúdo das mensagens, nos termos da Política de Privacidade.",
  },
  {
    title: "10. Obrigações do Usuário",
    content: "O usuário compromete-se a utilizar a plataforma de forma ética, lícita e em conformidade com estes Termos de Uso, abstendo-se de praticar quaisquer atos que possam comprometer a segurança do sistema, violar direitos de terceiros ou utilizar o site para fins fraudulentos, ilegais ou não autorizados.",
  },
  {
    title: "11. Propriedade Intelectual",
    content: "Todo o conteúdo disponibilizado na plataforma, incluindo, mas não se limitando a textos, imagens, logotipos, marcas, layout e demais elementos visuais, é de propriedade exclusiva da Piocepse ou de seus licenciadores, sendo protegido pela legislação aplicável, sendo vedada sua reprodução, distribuição ou utilização sem autorização prévia e expressa.",
  },
  {
    title: "12. Limitação de Responsabilidade",
    content: "A Piocepse não se responsabiliza por danos indiretos, lucros cessantes ou prejuízos decorrentes de falhas atribuíveis a terceiros, tais como serviços de pagamento, instituições financeiras, operadores logísticos ou provedores de internet, sendo sua responsabilidade apurada nos termos da legislação aplicável, com respeito aos direitos do consumidor.",
  },
  {
    title: "13. Privacidade",
    content: "Os dados pessoais dos usuários serão tratados em conformidade com a Política de Privacidade da Piocepse, elaborada nos termos da legislação vigente, a qual integra estes Termos de Uso para todos os fins.",
  },
  {
    title: "14. Alterações",
    content: "A Piocepse poderá, a qualquer tempo, revisar e atualizar os presentes Termos de Uso, sendo recomendada a sua consulta periódica pelo usuário, produzindo efeitos a partir de sua publicação no site.",
  },
  {
    title: "15. Foro",
    content: "Fica eleito o foro do domicílio do usuário para dirimir quaisquer controvérsias oriundas destes Termos de Uso, salvo disposição legal em contrário.",
  },
];

const TermsOfUse = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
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
              Termos de Uso
            </h1>
            <div className="w-16 h-1 bg-primary rounded-full" />
          </div>
        </div>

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

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Última atualização: 11/04/2026</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
