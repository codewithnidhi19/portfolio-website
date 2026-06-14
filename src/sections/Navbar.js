import styled from "styled-components";
import { Button } from "antd";

const Nav = styled.nav`
  width: 100%;
  height: 90px;
  padding: 0 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(5, 8, 22, 0.92);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);

  @media (max-width: 992px) {
    padding: 0 40px;
  }

  @media (max-width: 768px) {
    height: 80px;
    padding: 0 20px;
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
    display: none;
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
  return (
    <Nav>
      <Logo>
        Port<span>folio</span>
      </Logo>

      <NavLinks>
        <NavItem href="#home">Home</NavItem>

        <NavItem href="#about">About</NavItem>

        <NavItem href="#skills">Skills</NavItem>

        <NavItem href="#projects">
          Projects
        </NavItem>

        <NavItem href="#experience">
          Experience
        </NavItem>
<NavItem href="#contact">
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