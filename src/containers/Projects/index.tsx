import Project from '../../components/Project'
import Title from '../../components/Title'
import { List } from './styles'

const Projects = () => (
  <section>
    <Title fontSize={16}>Meus Projetos</Title>
    <List>
      <li>
        <Project
          title="imc-react"
          description="Aplicação em React para calcular o IMC, praticando componentes, estados e organização de pastas."
          url="https://github.com/LuisMullerV/imc-react"
        />
      </li>
      <li>
        <Project
          title="React-perfil"
          description="Página de perfil desenvolvida em React para treinar criação de layouts responsivos e reutilização de componentes."
          url="https://github.com/LuisMullerV/React-perfil"
        />
      </li>
      <li>
        <Project
          title="VueJs"
          description="Exercícios e experimentos com Vue.js, explorando diretivas, eventos e comunicação entre componentes."
          url="https://github.com/LuisMullerV/VueJs"
        />
      </li>
      <li>
        <Project
          title="Loja-Bordados"
          description="Landing page focada em produtos de bordado, combinando HTML, CSS e boas práticas de semântica."
          url="https://github.com/LuisMullerV/Loja-Bordados"
        />
      </li>
      <li>
        <Project
          title="conversor-moeda"
          description="Projeto para converter valores entre moedas, reforçando lógica de programação e manipulação de DOM."
          url="https://github.com/LuisMullerV/conversor-moeda"
        />
      </li>
      <li>
        <Project
          title="React-perfil"
          description="Página de perfil em React com layout responsivo e componentes reutilizáveis."
          url="https://github.com/LuisMullerV/React-perfil"
        />
      </li>
    </List>
  </section>
)

export default Projects
