import Avatar from '../../components/Avatar'
import Paragraph from '../../components/Paragraph'
import Title from '../../components/Title'

import { Description, ThemeButton, SidebarContainer } from './styles'

type Props = {
  changeTheme: () => void
}

const Sidebar = (props: Props) => (
  <aside>
    <SidebarContainer>
      <Avatar />
      <Title fontSize={20}>Luis Muller Venturin Navarro</Title>
      <Paragraph type="secondary" fontSize={16}>
        LuisMullerV
      </Paragraph>
      <Description type="principal" fontSize={12}>
        Estudante de Desenvolvimento Full Stack com foco em Python
      </Description>
      <ThemeButton onClick={props.changeTheme}>Dark &amp; Light</ThemeButton>
    </SidebarContainer>
  </aside>
)

export default Sidebar
