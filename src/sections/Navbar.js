import styled from "styled-components";
import { Button } from "antd";
import { useState } from "react";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
const Nav = styled.nav`
  width: 100%;
  min-height: 90px;
  padding: 0 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
  padding: 0 20px;
  height: 80px;
}
`;
const Logo = styled.h1`
  font-size: 34px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -1px;
  cursor: pointer;

  span { 
  color: #8b5cf6;
  }

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 42px;

  @media (max-width: 768px) {
    position: fixed;
    top: 80px;
    right: ${({ open }) => (open ? "0" : "-300px")};

    width: 280px;
    height: calc(100vh - 80px);

    background: #050816;

    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;

    padding: 30px;
    gap: 24px;

    transition: right 0.3s ease;
    z-index: 999;

    border-left: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.4);
  }
`;

const NavItem = styled.a`
  color: #9ca3af;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    color: #ffffff;
  }

  &:focus,
  &:active,
  &:visited {
    text-decoration: none;
  }
  @media (max-width: 768px) {
  font-size: 18px;
  width: 100%;
}
`;

const ResumeButton = styled(Button)`
  height: 50px !important;
  padding: 0 30px !important;
  border-radius: 16px !important;
  border: 1px solid rgba(124, 92, 255, 0.2) !important;
  background: linear-gradient(
    135deg,
    #7c5cff,
    #6949ff
  ) !important;
  font-size: 15px;
  font-weight: 600;
  color: white !important;
  box-shadow: 0 12px 30px rgba(124, 92, 255, 0.25);

  &:hover {
    transform: translateY(-2px);
    background: linear-gradient(
      135deg,
      #8a6cff,
      #7454ff
    ) !important;
  }
      @media (max-width: 768px) {
    height: 40px !important;
    padding: 0 18px !important;
    font-size: 14px;
  }
`;
const MenuButton = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    color: white;
    font-size: 24px;
    cursor: pointer;
    z-index: 1001;
  }
`;
const ResumeLink = styled.a`
  text-decoration: none;

  &:hover,
  &:focus,
  &:active,
  &:visited {
    text-decoration: none;
  }
`;

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <Nav>
      <Logo>
        Port<span>folio</span>
      </Logo>
<MenuButton
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? (
    <CloseOutlined />
  ) : (
    <MenuOutlined />
  )}
</MenuButton>
          <NavLinks open={menuOpen}>
        <NavItem  href="#home"  onClick={() => setMenuOpen(false)}>
          Home</NavItem>

        <NavItem href="#about"  onClick={() => setMenuOpen(false)}>About</NavItem>

        <NavItem href="#skills"  onClick={() => setMenuOpen(false)}>Skills</NavItem>

        <NavItem href="#projects"  onClick={() => setMenuOpen(false)}>
          Projects
        </NavItem>

        <NavItem href="#experience"  onClick={() => setMenuOpen(false)}>
          Experience
        </NavItem>
<NavItem href="#contact"  onClick={() => setMenuOpen(false)}>
  Contact
</NavItem>
      <ResumeLink
  href="/Nidhi_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  <ResumeButton type="primary">
    Resume
  </ResumeButton>
</ResumeLink>
      </NavLinks>
    </Nav>
  );
}