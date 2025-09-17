import { Text, TextInput, Button, Paper } from "@mantine/core";
import { useForm } from "@mantine/form";
export default function Login() {
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });
  return (
    <Paper withBorder p="lg">
      <Text align="center" mb="md">
        {" "}
        Reset your password
      </Text>
      <form onSubmit={form.onSubmit((values) => console.log(values))}>
        <TextInput
          withAsterisk
          label="Email"
          placeholder="your@email.com"
          key={form.key("email")}
          {...form.getInputProps("email")}
        />

        <Button type="submit" fullWidth mt="md">
          Reset password
        </Button>
      </form>
    </Paper>
  );
}
