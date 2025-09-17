import { Title, Container, Divider } from "@mantine/core";
import { CardWithStats } from "./cards/CardWithStats";

export default function Dashboard() {
  return (
    <Container fluid>
      <Title>Dashboard</Title>
      <Divider my="md" />
      <CardWithStats />
    </Container>
  );
}
