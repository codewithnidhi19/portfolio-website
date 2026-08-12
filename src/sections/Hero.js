import styled from "styled-components";
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const HeroWrapper = styled.section`
  width: 100%;
padding-bottom: 0;
  min-height: 92vh;

  background:
    linear-gradient(
      90deg,
      #040816 0%,
      #050816 45%,
      #140824 100%
    );

  overflow: hidden;
  position: relative;

  &::after{
  content: "";

  position: absolute;
  left: 0;
  bottom: -1px;

  width: 100%;
  height: 180px;

  background: linear-gradient(
    to bottom,
    rgba(4,8,22,0) 0%,
    #040816 100%
  );

  z-index: 2;
  pointer-events: none;
}
`;

const Blur = styled.div`
  position: absolute;
  width: 420px;
  height: 420px;
  background: rgba(139, 92, 246, 0.12);
  filter: blur(120px);
  right: -120px;
  top: -120px;

  @media (max-width: 576px) {
    width: 260px;
    height: 260px;
    filter: blur(90px);
  }
`;
const Container = styled.div`
  max-width: 1380px;
  margin: auto;

  padding: 10px 70px 40px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;

  @media (max-width: 992px) {
    flex-direction: column;
    padding: 90px 24px 40px;
  }

  @media (max-width: 576px) {
    padding: 70px 18px 32px;
  }
`;
const Left = styled.div`
  flex: 0.82;
  z-index: 2;
  width: 100%;

  @media (max-width: 992px) {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;
const SmallText = styled.p`
  color: #8b5cf6;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 14px;

  @media (max-width: 576px) {
    font-size: 15px;
    margin-bottom: 10px;
  }
`;

const Title = styled.h1`
font-size: 78px;
line-height: 0.95;
font-weight: 800;
letter-spacing: -2px;
  margin-bottom: 20px;
  color: white;

  span {
    background: linear-gradient(
      135deg,
      #c084fc,
      #9f67ff
    );

    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 1200px) {
    font-size: 64px;
  }

  @media (max-width: 768px) {
    font-size: 50px;
  }

  @media (max-width: 480px) {
    font-size: 38px;
    letter-spacing: -1px;
  }
`;

const Role = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: white;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 20px;
  }

  @media (max-width: 480px) {
    font-size: 17px;
    margin-bottom: 14px;
  }
`;

const Description = styled.p`
color: #9ca3af;
font-size: 1.9;
line-height: 2;
max-width: 430px;
  margin-bottom: 34px;

  @media (max-width: 992px) {
    max-width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 15px;
    line-height: 1.7;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 26px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 36px;

  @media (max-width: 576px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
  }
`;

const PrimaryButton = styled.button`
 height: 52px;
padding: 0 28px;
font-size: 15px;
  border-radius: 16px;
  border: none;

  display: flex;
  align-items: center;
  gap: 12px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6d4aff
  );

  color: white;

  font-weight: 600;

  cursor: pointer;

box-shadow:
0 10px 30px rgba(139,92,246,0.35);

  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 480px) {
    height: 46px;
    padding: 0 20px;
    font-size: 14px;
  }
`;

const SecondaryButton = styled.button`
height: 52px;
padding: 0 28px;
font-size: 15px;
  border-radius: 16px;

  display: flex;
  align-items: center;
  gap: 12px;

  border: 1px solid rgba(255,255,255,0.08);

  background: rgba(17,24,39,0.82);

  color: white;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    border-color: #8b5cf6;
  }

  @media (max-width: 480px) {
    height: 46px;
    padding: 0 20px;
    font-size: 14px;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 14px;
  margin-top:-7px;

  @media (max-width: 992px) {
    justify-content: center;
    margin-top: 6px;
  }
`;

const IconBox = styled.a`
  width: 54px;
  height: 54px;
  border-radius: 18px;

  background: rgba(17,24,39,0.82);

  border: 1px solid rgba(255,255,255,0.06);

  display: flex;
  align-items: center;
  justify-content: center;

  color: white;
  font-size: 22px;

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #8b5cf6;
    color: #8b5cf6;
  }

  @media (max-width: 480px) {
    width: 46px;
    height: 46px;
    font-size: 19px;
    border-radius: 14px;
  }
`;
const Right = styled.div`
  flex: 1.35;

  display: flex;
  align-items: center;
  justify-content: flex-end;


  margin-left: -60px;

  @media (max-width: 992px) {
    margin-left: 0;
    justify-content: center;
    margin-top: 30px;
    width: 100%;
  }
`;
const HeroImage = styled.img`
  width: 100%;
  max-width: 980px;

  object-fit: contain;
transform: translateX(40px);
  image-rendering: auto;

  filter:
    drop-shadow(
      0 0 40px rgba(139,92,246,0.16)
    );

  @media (max-width: 992px) {
    transform: translateX(-18px);
    max-width: 460px;
    margin: 0 auto;
    display: block;
  }

  @media (max-width: 576px) {
    max-width: 320px;
    transform: translateX(-12px);
  }
`;
const ImageGlow = styled.div`
  position: absolute;

  width: 500px;
  height: 500px;

  background: rgba(139,92,246,0.10);

  filter: blur(140px);

  right: 40px;

  top: 100px;

  z-index: -1;

  @media (max-width: 576px) {
    width: 280px;
    height: 280px;
    filter: blur(90px);
    right: 0;
  }
`;
export default function Hero() {
  return (
    <HeroWrapper id="home">

      <Blur />

      <Container>

        <Left>

          <SmallText>
            Hello, I'm
          </SmallText>

          <Title>
            Nidhi <br />
            <span>Chourasiya</span>
          </Title>

          <Role>
            Frontend Developer
          </Role>

          <Description>
            Building modern responsive web
            applications with React.js,
            Next.js and clean UI/UX design
            focused on creating scalable and
            user-friendly frontend experiences.
          </Description>

          <ButtonGroup>

            <PrimaryButton
  onClick={() =>
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth" })
  }
>
  View Projects
  <ArrowRightOutlined />
</PrimaryButton>

            <SecondaryButton
  onClick={() =>
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" })
  }
>
  Contact Me
  <MailOutlined />
</SecondaryButton>

          </ButtonGroup>

        <SocialIcons>

  <IconBox
    href="https://github.com/codewithnidhi19"
    target="_blank"
    rel="noopener noreferrer"
  >
    <GithubOutlined />
  </IconBox>

  <IconBox
    href="https://www.linkedin.com/in/nidhi-chourasiya-91b37626a"
    target="_blank"
    rel="noopener noreferrer"
  >
    <LinkedinOutlined />
  </IconBox>

  <IconBox
    href="https://mail.google.com/mail/?view=cm&fs=1&to=nidhichourasiya212@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <MailOutlined />
  </IconBox>

</SocialIcons>

        </Left>

     <Right>

  <ImageGlow />

  <HeroImage
    src="/Hero3.png"
    alt="hero"
  />

</Right>
      </Container>

    </HeroWrapper>
  );
}