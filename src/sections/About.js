import styled from "styled-components";
import {
  CodeOutlined,
  ThunderboltOutlined,
  RocketOutlined,
  DesktopOutlined,
  CalendarOutlined,
  BookOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const AboutWrapper = styled.section`
  width: 100%;

  padding: 50px 0 30px;

  background: linear-gradient(
    180deg,
    #040816 0%,
    #050816 100%
  );

  overflow: hidden;
  position: relative;

  margin-top: -30px;

&::before{
  content: "";

  position: absolute;

  right: -120px;
  top: 120px;

  width: 500px;
  height: 500px;

  background: rgba(139,92,246,0.08);

  filter: blur(140px);

  pointer-events: none;
}

  @media (max-width: 576px) {
    padding: 40px 0 24px;

    &::before {
      width: 280px;
      height: 280px;
      filter: blur(90px);
      right: -80px;
    }
  }
`;

const Container = styled.div`
  max-width: 1240px;
  margin: auto;

  padding: 0 60px;

  display: grid;
  grid-template-columns: 0.95fr 1.05fr;

  gap: 26px;

  align-items: center;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    padding: 0 24px;
  }

  @media (max-width: 480px) {
    padding: 0 18px;
  }
`;

const Left = styled.div`
  padding-top: 10px;
`;

const SmallTitle = styled.p`
  color: #9f67ff;

  font-size: 15px;
  font-weight: 600;

  margin-bottom: 16px;

  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 12px;
  }
`;

const Title = styled.h2`
  font-size: 48px;
line-height: 0.95;

  font-weight: 700;

  color: white;

  margin-bottom: 14px;

  letter-spacing: -2px;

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
    font-size: 38px;
  }

  @media (max-width: 480px) {
    font-size: 30px;
    letter-spacing: -1px;
  }
`;

const Line = styled.div`
  width: 72px;
  height: 4px;

  border-radius: 30px;

  background: linear-gradient(
    90deg,
    #9f67ff,
    #7c3aed
  );

  margin-bottom: 26px;

  position: relative;

  &::after {
    content: "";

    width: 8px;
    height: 8px;

    border-radius: 50%;

    background: #9f67ff;

    position: absolute;

    right: -14px;
    top: -2px;
  }

  @media (max-width: 480px) {
    margin-bottom: 20px;
  }
`;

const Description = styled.p`
  color: #b2b8c5;

  font-size: 15px;
  line-height: 2;

  max-width: 410px;

  margin-bottom: 30px;

  @media (max-width: 992px) {
    max-width: 100%;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.8;
    margin-bottom: 22px;
  }
`;

const StatsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 10px;

  margin-top: 6px;

  @media (max-width: 576px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`;
const StatCard = styled.div`
  padding: 18px 14px;

  height: 150px;

  border-radius: 22px;

  background:
    linear-gradient(
      180deg,
      rgba(15,18,36,0.72),
      rgba(10,12,28,0.48)
    );

  border: 1px solid rgba(159,103,255,0.08);

  backdrop-filter: blur(18px);

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;

  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;

  box-shadow:
    0 10px 30px rgba(0,0,0,0.22);

  &:hover{
    transform: translateY(-4px);

    border-color: rgba(159,103,255,0.18);

    box-shadow:
      0 12px 35px rgba(159,103,255,0.12);
  }

  @media (max-width: 576px) {
    height: 130px;
    padding: 16px 12px;
    border-radius: 18px;
  }
`;

const StatIcon = styled.div`
  width: 42px;
  height: 42px;

  border-radius: 14px;

  background: rgba(159, 103, 255, 0.08);

  border: 1px solid rgba(159, 103, 255, 0.18);

  display: flex;
  align-items: center;
  justify-content: center;

  color: #9f67ff;

  font-size: 18px;

  margin-bottom: 12px;

  @media (max-width: 576px) {
    width: 36px;
    height: 36px;
    font-size: 15px;
    margin-bottom: 10px;
  }
`;
const StatNumber = styled.h3`
  color: white;

  font-size: 18px;
  font-weight: 700;

  margin-bottom: 6px;

  @media (max-width: 576px) {
    font-size: 16px;
  }
`;
const StatText = styled.p`
  color: #d2d7df;

  font-size: 12px;
  line-height: 1.5;

  @media (max-width: 576px) {
    font-size: 11px;
  }
`;
const Right = styled.div`
  display: flex;
  flex-direction: column;

  gap: 10px;

  padding-top: 8px;
`;
const FeatureCard = styled.div`
  width: 460px;
  max-width: 100%;

  min-height: 72px;

  padding: 12px 16px;

  border-radius: 18px;

  background:
    linear-gradient(
      135deg,
      rgba(16, 20, 38, 0.55),
      rgba(22, 16, 44, 0.45)
    );

  border: 1px solid rgba(159,103,255,0.06);

  backdrop-filter: blur(16px);

  display: flex;
  align-items: center;

  gap: 12px;

  margin-left: 35px;

  transition: 0.3s ease;

  &:hover{
    transform: translateX(4px);

    border-color: rgba(159,103,255,0.18);

    background:
      linear-gradient(
        135deg,
        rgba(18, 22, 42, 0.72),
        rgba(28, 18, 54, 0.62)
      );
  }

  @media (max-width: 992px) {
    width: 100%;
    margin-left: 0;
  }

  @media (max-width: 480px) {
    padding: 10px 14px;
    border-radius: 14px;
  }
`;
const FeatureIcon = styled.div`
  min-width: 46px;
  height: 46px;

  border-radius: 14px;

  font-size: 18px;

  @media (max-width: 480px) {
    min-width: 40px;
    height: 40px;
    font-size: 16px;
  }
`;
const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h3`
  font-size: 13px;
  margin-bottom: 3px;
`;

const FeatureText = styled.p`
  font-size: 11px;
  line-height: 1.6;

  max-width: 310px;

  @media (max-width: 992px) {
    max-width: 100%;
  }
`;
const Arrow = styled.div`
  color: #9f67ff;

  font-size: 16px;

  @media (max-width: 480px) {
    display: none;
  }
`;

export default function About() {
  return (
    <AboutWrapper id="about">
      <Container>

        <Left>

          <SmallTitle>
            About Me
          </SmallTitle>

          <Title>
            Get to know
            <br />
            <span>me better</span>
          </Title>

          <Line />

        <Description>
  Passionate Frontend Developer focused on
  building modern, responsive and visually
  appealing web applications using React.js,
  Next.js and modern frontend technologies.
  I love creating smooth user experiences,
  scalable interfaces and clean UI designs
  that combine performance with creativity.
</Description>
         

          <StatsGrid>

            <StatCard>
              <StatIcon>
                <CalendarOutlined />
              </StatIcon>

              <StatNumber>
                1+
              </StatNumber>

              <StatText>
                Years of
                <br />
                Experience
              </StatText>
            </StatCard>

            <StatCard>
              <StatIcon>
                <CodeOutlined />
              </StatIcon>

              <StatNumber>
                10+
              </StatNumber>

              <StatText>
                Projects
                <br />
                Completed
              </StatText>
            </StatCard>

            <StatCard>
              <StatIcon>
                <ThunderboltOutlined />
              </StatIcon>

              <StatNumber>
                Fast
              </StatNumber>

              <StatText>
                Problem
                <br />
                Solver
              </StatText>
            </StatCard>

            <StatCard>
              <StatIcon>
                <BookOutlined />
              </StatIcon>

              <StatNumber>
                MCA
              </StatNumber>

              <StatText>
                Masters in
                <br />
            Computers
              </StatText>
            </StatCard>

          </StatsGrid>

        </Left>

        <Right>

          <FeatureCard>

            <FeatureIcon>
              <DesktopOutlined />
            </FeatureIcon>

            <FeatureContent>

              <FeatureTitle>
                Modern & Responsive Design
              </FeatureTitle>

              <FeatureText>
                I build responsive and
                visually modern websites
                that work smoothly across
                all devices.
              </FeatureText>

            </FeatureContent>

            <Arrow>
              <ArrowRightOutlined />
            </Arrow>

          </FeatureCard>

          <FeatureCard>

            <FeatureIcon>
              <CodeOutlined />
            </FeatureIcon>

            <FeatureContent>

              <FeatureTitle>
                Clean & Maintainable Code
              </FeatureTitle>

              <FeatureText>
                Structured and scalable
                code following best
                practices for performance
                and maintainability.
              </FeatureText>

            </FeatureContent>

            <Arrow>
              <ArrowRightOutlined />
            </Arrow>

          </FeatureCard>

          <FeatureCard>

            <FeatureIcon>
              <RocketOutlined />
            </FeatureIcon>

            <FeatureContent>

              <FeatureTitle>
                Performance Focused
              </FeatureTitle>

              <FeatureText>
                Optimized UI and smooth
                user experiences with
                performance-focused
                development.
              </FeatureText>

            </FeatureContent>

            <Arrow>
              <ArrowRightOutlined />
            </Arrow>

          </FeatureCard>
<FeatureCard>

  <FeatureIcon>
    <BookOutlined />
  </FeatureIcon>

  <FeatureContent>

    <FeatureTitle>
      Continuous Learning
    </FeatureTitle>

    <FeatureText>
      Always learning new technologies
      and improving development skills
      to build better modern products.
    </FeatureText>

  </FeatureContent>

  <Arrow>
    <ArrowRightOutlined />
  </Arrow>

</FeatureCard>
        </Right>

      </Container>
    </AboutWrapper>
  );
}