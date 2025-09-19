import { Title, Container, Divider } from "@mantine/core";
import { CardWithStats } from "./cards/CardWithStats";
import { useMantineTheme } from "@mantine/core";
export default function Dashboard() {
  const theme = useMantineTheme();
  return (
    <Container
      fluid
      style={{
        paddingTop: 60,
        backgroundColor: theme.colors.slightlyPurple[3],
        minHeight: "100vh",
      }}
    >
      <Title>Dashboard</Title>
      <Divider my="md" color="slightlyPurple.6" />
      <CardWithStats />
    </Container>
  );
}
