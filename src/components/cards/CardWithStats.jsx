import { Card, Group, Image, RingProgress, Text } from "@mantine/core";
import classes from "./CardWithStats.module.css";
import { useMantineTheme } from "@mantine/core";

const stats = [
  { title: "Balance", value: "£11" },
  { title: "Employer", value: "1%" },
  { title: "Employee", value: "18%" },
];

export function CardWithStats() {
  const theme = useMantineTheme();
  const items = stats.map((stat) => (
    <div key={stat.title}>
      <Text size="xs" color="dimmed">
        {stat.title}
      </Text>
      <Text fw={500} size="sm">
        {stat.value}
      </Text>
    </div>
  ));

  return (
    <Card
      withBorder
      padding="lg"
      radius="md"
      className={classes.card}
      style={{ backgroundColor: theme.colors.slightlyPurple[1] }}
    >
      <Card.Section>
        <Image
          src="https://plus.unsplash.com/premium_photo-1661722534401-18d918a7a898?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVuc2lvbnxlbnwwfHwwfHx8MA%3D%3D"
          alt="Calculating pension"
          height={100}
          style={{ borderRadius: "var(--mantine-radius-sm)" }}
        />
      </Card.Section>

      <Group justify="space-between" mt="lg">
        <Text className={classes.title}>Pension Provider Name</Text>
        <Group gap={5}>
          <Text fz="xs" c="dimmed">
            35 years left
          </Text>
          <RingProgress
            size={18}
            thickness={2}
            sections={[{ value: 80, color: "blue" }]}
          />
        </Group>
      </Group>
      <Text mt="sm" mb="md" c="dimmed" fz="xs">
        Status of pension.
      </Text>
      <Card.Section className={classes.footer}>{items}</Card.Section>
    </Card>
  );
}
