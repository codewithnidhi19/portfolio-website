import styled from "styled-components";
import {
  MailOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const ContactWrapper = styled.section`
  width: 100%;

  padding: 40px 0;

  background: linear-gradient(
    180deg,
    #040816 0%,
    #050816 100%
  );
`;

const Container = styled.div`
  max-width: 1280px;

  margin: auto;

  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 24px;
  }
`;

const ContactCard = styled.div`
  padding: 32px 40px;

  border-radius: 28px;

  background: linear-gradient(
    135deg,
    rgba(15,20,42,0.96),
    rgba(24,18,52,0.96)
  );

  border: 1px solid rgba(139,92,246,0.12);

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 30px;

  transition: 0.3s ease;

  &:hover {
    border-color: rgba(139,92,246,0.28);

    box-shadow:
      0 20px 40px rgba(139,92,246,0.08);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;

    padding: 24px;
  }
`;

const Left = styled.div`
  max-width: 620px;
`;

const SmallTitle = styled.p`
  color: #9f67ff;

  font-size: 13px;

  font-weight: 600;

  letter-spacing: 1px;

  margin-bottom: 12px;
`;

const Title = styled.h2`
  color: white;

  font-size: 36px;

  font-weight: 700;

  line-height: 1.1;

  margin-bottom: 12px;

  span {
    background: linear-gradient(
      135deg,
      #d8b4fe,
      #9f67ff
    );

    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

const Description = styled.p`
  color: #b8c0d0;

  font-size: 14px;

  line-height: 1.8;
`;

const Button = styled.a`
  height: 54px;

  padding: 0 26px;

  border-radius: 16px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6d4aff
  );

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 10px;

  color: white;

  text-decoration: none;

  font-size: 14px;

  font-weight: 600;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

export default function Contact() {
  return (
    <ContactWrapper id="contact">

      <Container>

        <ContactCard>

          <Left>

            <SmallTitle>
              CONTACT
            </SmallTitle>

            <Title>
              Let's <span>work together</span>
            </Title>

            <Description>
              I'm currently available for
              frontend development projects,
              freelance work and exciting
              collaboration opportunities.
            </Description>

          </Left>

          <Button
  href="https://mail.google.com/mail/?view=cm&fs=1&to=nidhichourasiya212@gmail.com"
  target="_blank"
  rel="noreferrer"
>
  Contact Me
</Button>
        </ContactCard>

      </Container>

    </ContactWrapper>
  );
}