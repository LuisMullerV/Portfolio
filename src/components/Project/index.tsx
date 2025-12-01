import Paragraph from '../Paragraph'
import Title from '../Title'
import { Card, LinkButton } from './styles'

type Props = {
  title: string
  description: string
  url: string
}

const Project = ({ title, description, url }: Props) => (
  <Card>
    <Title>{title}</Title>
    <Paragraph type="secondary">{description}</Paragraph>
    <LinkButton href={url} target="_blank" rel="noreferrer">
      Ver no GitHub
    </LinkButton>
  </Card>
)

export default Project
