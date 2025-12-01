import Title from '../../components/Title'
import Paragraph from '../../components/Paragraph'
// import { GithubSection } from './styles'

const About = () => (
  <section>
    <Title fontSize={16}>About me</Title>
    <Paragraph type="principal">
      Estudante de desenvolvimento Full Stack com foco em Python, apaixonado por
      tecnologia e por transformar ideias em aplicações reais. Estou construindo
      uma base sólida em lógica de programação, APIs REST, testes automatizados
      e integrações com o frontend, sempre buscando escrever código limpo,
      organizado e bem documentado. Gosto de aprender na prática, criando
      projetos que resolvem problemas do dia a dia e exploram novas ferramentas.
    </Paragraph>

    {/* <GithubSection>
      <img
        src="https://github-readme-stats.vercel.app/api?username=LuisMullerV&show_icons=true&theme=dracula&include_all_commits=true&count_private=true"
        alt="GitHub stats"
      />
      <img
        src="https://github-readme-stats.vercel.app/api/top-langs/?username=LuisMullerV&layout=compact&langs_count=7&theme=dracula"
        alt="Linguagens mais usadas por Luis Muller no GitHub"
      />
    </GithubSection> */}
  </section>
)

export default About
