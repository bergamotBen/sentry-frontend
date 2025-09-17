import { Text, TextInput, Button, Paper, PasswordInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState(false);
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length < 6 ? "Password must be at least 6 characters" : null,
    },
  });

  const handleLogin = (values) => {
    const isSuccess = login(values.email, values.password);
    if (isSuccess) {
      navigate("/dashboard");
    } else {
      setPasswordError(true);
    }
  };

  return (
    <Paper withBorder p="lg">
      <Text align="center" mb="md">
        Log in
      </Text>
      <form onSubmit={form.onSubmit(handleLogin)}>
        <TextInput
          withAsterisk
          label="Email"
          placeholder="your@email.com"
          key={form.key("email")}
          {...form.getInputProps("email")}
        />
        <PasswordInput
          withAsterisk
          label="Password"
          placeholder="password"
          type="password"
          key={form.key("password")}
          {...form.getInputProps("password")}
        />
        <Button type="submit" fullWidth mt="md">
          Log in
        </Button>
        {passwordError && (
          <Text color="red" size="sm" mt="sm">
            Incorrect email or password.
          </Text>
        )}
        <Text align="center" mt="md" size="sm">
          Forgot your password? <a href="/forgot-password">Reset it.</a>
        </Text>
      </form>
    </Paper>
  );
}
