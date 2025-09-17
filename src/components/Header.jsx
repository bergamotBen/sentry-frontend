import styled from "styled-components";
import { Group } from "@mantine/core";
import { IconLogout } from "@tabler/icons-react";
import { IconLogin } from "@tabler/icons-react";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Avatar } from "@mantine/core";
const HeaderBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  height: 60px;
  padding: 0 6px;
  margin: 0;
`;

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <HeaderBar>
      <Group justify="space-between">
        <p>Sentry</p>
        <Group justify="right">
          {user && (
            <>
              <Avatar />
              <IconLogout
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              />
            </>
          )}
          {!user && <IconLogin onClick={() => navigate("/login")} />}
        </Group>
      </Group>
    </HeaderBar>
  );
}
