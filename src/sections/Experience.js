import styled from "styled-components";

import {
  CalendarOutlined,
  CodeOutlined,
  BookOutlined,
} from "@ant-design/icons";

const Wrapper = styled.section`
  width: 100%;

  padding: 50px 0 35px;

  background: linear-gradient(
    180deg,
    #040816 0%,
    #050816 100%
  );

  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1180px;

  margin: auto;

  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 24px;
  }
`;

const Top = styled.div`
  max-width: 620px;

  margin-bottom: 34px;
`;

const SmallTitle = styled.p`
  color: #9f67ff;

  font-size: 14px;

  font-weight: 600;

  letter-spacing: 1px;

  margin-bottom: 14px;
`;

const MainTitle = styled.h2`
  font-size: 42px;

  line-height: 1.1;

  font-weight: 700;

  color: white;

  margin-bottom: 18px;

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
    font-size: 34px;
  }
`;

const Line = styled.div`
  width: 74px;
  height: 4px;

  border-radius: 30px;

  background: linear-gradient(
    90deg,
    #9f67ff,
    #7c3aed
  );
`;

const Grid = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 18px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  padding: 24px;

  border-radius: 24px;

  background: linear-gradient(
    135deg,
    rgba(15,20,42,0.95),
    rgba(24,18,52,0.96)
  );

  border: 1px solid rgba(139,92,246,0.12);

  transition: 0.3s ease;

  &:hover {
    border-color: rgba(139,92,246,0.28);

    transform: translateY(-4px);
  }
`;

const Heading = styled.h3`
  color: white;

  font-size: 22px;

  font-weight: 700;

  margin-bottom: 22px;
`;

const Row = styled.div`
  display: flex;

  gap: 16px;
`;

const IconBox = styled.div`
  width: 54px;
  height: 54px;

  min-width: 54px;

  border-radius: 16px;

  background: rgba(139,92,246,0.08);

  border: 1px solid rgba(139,92,246,0.14);

  display: flex;
  align-items: center;
  justify-content: center;

  color: #9f67ff;

  font-size: 22px;
`;

const Content = styled.div`
  flex: 1;
`;

const Title = styled.h4`
  color: white;

  font-size: 20px;

  font-weight: 700;

  margin-bottom: 8px;

  line-height: 1.4;
`;

const Subtitle = styled.p`
  color: #9f67ff;

  font-size: 14px;

  font-weight: 600;

  margin-bottom: 12px;
`;

const Time = styled.div`
  display: flex;

  align-items: center;

  gap: 8px;

  color: #c8ced9;

  font-size: 13px;

  margin-bottom: 14px;
`;

const Text = styled.p`
  color: #c5ccd8;

  font-size: 13px;

  line-height: 1.8;
`;

export default function ExperienceEducation() {
  return (
    <Wrapper id="experience">

      <Container>

        <Top>

          <SmallTitle>
            EXPERIENCE & EDUCATION
          </SmallTitle>

          <MainTitle>
            Professional <span>journey</span>
          </MainTitle>

          <Line />

        </Top>

        <Grid>

          {/* EXPERIENCE */}

          <Card>

            <Heading>
              Experience
            </Heading>

            <Row>

              <IconBox>
                <CodeOutlined />
              </IconBox>

              <Content>

                <Title>
                  Full Stack Developer
                </Title>

                <Subtitle>
                  Urbixa-Smart Home Services
                </Subtitle>

                <Time>
                  <CalendarOutlined />
                  Feb 2026 - Present
                </Time>

                <Text>
                  Developed responsive
                  frontend interfaces using
                  React.js and Next.js with
                  focus on clean UI,
                  scalability and reusable
                  components.
                </Text>

              </Content>

            </Row>

          </Card>

          {/* EDUCATION */}

          <Card>

            <Heading>
              Education
            </Heading>

            <Row>

              <IconBox>
                <BookOutlined />
              </IconBox>

              <Content>

                <Title>
                  Masters in Computer
                  Applications
                </Title>

                <Subtitle>
                  Vikram University, Ujjain
                </Subtitle>

                <Time>
                  <CalendarOutlined />
                  2025 - Present
                </Time>

                <Text>
                  Focused on frontend
                  development, responsive
                  web applications and
                  modern UI technologies.
                </Text>

              </Content>

            </Row>

          </Card>

        </Grid>

      </Container>

    </Wrapper>
  );
}