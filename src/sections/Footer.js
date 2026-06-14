import styled from "styled-components";
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  InstagramOutlined,
} from "@ant-design/icons";

const FooterWrapper = styled.footer`
  background: #040816;

padding: 40px 0 15px;

  border-top: 1px solid rgba(255,255,255,.05);
`;

const Container = styled.div`
  max-width: 1280px;
  margin: auto;
  padding: 0 40px;
`;

const Grid = styled.div`
  display: grid;

 grid-template-columns: 1.5fr 1fr 1fr;
align-items: start;

  gap: 45px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;

    gap: 40px;
  }
`;

const Logo = styled.h2`
  color: white;

  font-size: 32px;

  font-weight: 800;

  margin-bottom: 18px;

  span {
    color: #8b5cf6;
  }
`;
const Description = styled.p`
  color: #b8c0d0;

  line-height: 1.6;

  font-size: 14px;

  max-width: 340px;

  margin-bottom: 20px;
`;

const ConnectButton = styled.button`
height: 42px;
padding: 0 18px;

  border-radius: 14px;

  border: 1px solid #8b5cf6;

  background: transparent;

  color: white;

  font-size: 14px;

  font-weight: 600;

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 10px;

  box-shadow: 0 0 18px rgba(139,92,246,.12);

  transition: .3s;

  &:hover{
    transform: translateY(-2px);
  }
`;
const Heading = styled.h3`
  color: white;

  font-size: 22px;

  font-weight: 700;

margin-bottom: 6px;
font-size: 20px;
`;

const PurpleLine = styled.div`
  width: 34px;

  height: 3px;

  background: #8b5cf6;

  border-radius: 30px;

  margin-bottom: 20px;
`;

const NavList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 14px;
`;

const NavItem = styled.a`
  color: #d6dbe6;

  text-decoration: none;

  font-size: 15px;

  transition: .3s;

  &:hover {
    color: #8b5cf6;
    padding-left: 4px;
  }
`;
const ConnectText = styled.p`
  color: #b8c0d0;

  line-height: 1.8;

  font-size: 14px;

  max-width: 250px;

  margin-bottom: 24px;
`;
const Socials = styled.div`
  display: flex;

  gap: 14px;
`;

const SocialCard = styled.a`
width: 54px;
height: 54px;
font-size: 22px;
  border-radius: 16px;

  background: rgba(255,255,255,.02);

  border: 1px solid rgba(255,255,255,.08);

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;

  position: relative;

  transition: .3s;

  &:after {
    content: "";

    position: absolute;

    bottom: 0;

    left: 14px;

    right: 14px;

    height: 3px;

    background: #8b5cf6;

    border-radius: 20px;
  }

  &:hover {
    border-color: #8b5cf6;

    transform: translateY(-3px);
  }
`;
const Bottom = styled.div`

margin-top: 25px;
padding-top: 15px;
  border-top: 1px solid rgba(255,255,255,.06);

  display: flex;

  justify-content: space-between;

  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;

    gap: 12px;
  }
`;
const Copyright = styled.p`
  color: #9aa4b5;

  font-size: 13px;
`;

const Passion = styled.p`
  color: #9aa4b5;

  font-size: 13px;

  span {
    color: #8b5cf6;
  }
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <Container>

        <Grid>

          <div>
            <Logo>
              Nidhi<span>.</span>
            </Logo>

            <Description>
              Frontend Developer passionate about
              building modern, responsive and
              user-friendly web applications using
              React.js and Next.js.
            </Description>

            <ConnectButton>
              <MailOutlined />
              Let's Connect
            </ConnectButton>
          </div>

          <div>
            <Heading>Navigation</Heading>

            <PurpleLine />

            <NavList>
              <NavItem href="#about">About</NavItem>
              <NavItem href="#skills">Skills</NavItem>
              <NavItem href="#projects">Projects</NavItem>
              <NavItem href="#experience">Experience</NavItem>
              <NavItem href="#contact">Contact</NavItem>
            </NavList>
          </div>

          <div>
            <Heading>Let's Connect</Heading>

            <PurpleLine />

            <ConnectText>
              Feel free to reach out or connect
              with me on these platforms.
            </ConnectText>

            <Socials>
<SocialCard
  href="https://github.com/codewithnidhi19"
  target="_blank"
  rel="noopener noreferrer"
>
  <GithubOutlined />
</SocialCard>

<SocialCard
  href="https://www.linkedin.com/in/nidhi-chourasiya-91b37626a"
  target="_blank"
  rel="noopener noreferrer"
>
  <LinkedinOutlined />
</SocialCard>
<SocialCard
  href="https://instagram.com/_.nidhii08._"
  target="_blank"
  rel="noopener noreferrer"
>
  <InstagramOutlined />
</SocialCard>
             <SocialCard
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nidhichourasiya212@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <MailOutlined />
</SocialCard>

            </Socials>
          </div>

        </Grid>

        <Bottom>

          <Copyright>
            © 2026 Nidhi Chourasiya.
            All Rights Reserved.
          </Copyright>

          <Passion>
            ♡ Crafted with <span>passion</span>
          </Passion>

        </Bottom>

      </Container>
    </FooterWrapper>
  );
}