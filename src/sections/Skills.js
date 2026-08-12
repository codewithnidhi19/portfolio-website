import styled from "styled-components";

import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiStyledcomponents,
  SiGit,
  SiGithub,
  SiBitbucket,
} from "react-icons/si";

const SkillsWrapper = styled.section`
  width: 100%;

 padding: 60px 0 20px;
  background: linear-gradient(
    180deg,
    #040816 0%,
    #050816 100%
  );

  overflow: hidden;

  position: relative;

  @media (max-width: 576px) {
    padding: 40px 0 16px;
  }
`;
const Blur = styled.div`
  position: absolute;

  width: 420px;
  height: 420px;

  background: rgba(139, 92, 246, 0.1);

  filter: blur(140px);

  left: -140px;
  bottom: -100px;

  @media (max-width: 576px) {
    width: 260px;
    height: 260px;
    filter: blur(90px);
  }
`;

const Container = styled.div`
  max-width: 1280px;

  margin: auto;

  padding: 0 60px;

  display: grid;

  grid-template-columns: 0.85fr 1.15fr;

  gap: 60px;

  align-items: center;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    padding: 0 24px;
    gap: 36px;
  }

  @media (max-width: 480px) {
    padding: 0 18px;
    gap: 28px;
  }
`;

const Left = styled.div`
  z-index: 2;

  padding-top: 0px;

  margin-top: -30px;

  @media (max-width: 992px) {
    margin-top: 0;
  }
`;

const SmallTitle = styled.p`
  color: #9f67ff;

  font-size: 16px;

  font-weight: 600;

  letter-spacing: 1px;

  margin-bottom: 18px;

  text-transform: uppercase;

  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 12px;
  }
`;

const Title = styled.h2`
  font-size: 52px;

  line-height: 1;

  font-weight: 700;

  letter-spacing: -2px;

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
    font-size: 40px;
  }

  @media (max-width: 480px) {
    font-size: 32px;
    letter-spacing: -1px;
  }
`;

const Line = styled.div`
  width: 260px;
  max-width: 100%;
  height: 4px;

  border-radius: 30px;

  background: linear-gradient(
    90deg,
    #9f67ff,
    transparent
  );

  margin-bottom: 34px;

  @media (max-width: 480px) {
    margin-bottom: 24px;
  }
`;

const Description = styled.p`
  color: #b7bfd0;

  font-size: 17px;

  line-height: 2;

  max-width: 520px;

  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 1.8;
  }
`;

const Right = styled.div`
  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 16px;

  width: 100%;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;
const SkillCard = styled.div`
  height: 82px;

  padding: 14px 16px;

  border-radius: 20px;

  background: linear-gradient(
    135deg,
    rgba(12, 16, 36, 0.95),
    rgba(22, 16, 48, 0.92)
  );

  border: 1px solid rgba(139, 92, 246, 0.12);

  display: flex;

  align-items: center;

  gap: 14px;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-4px);

    border-color: rgba(139,92,246,0.35);

    box-shadow:
      0 10px 24px rgba(139,92,246,0.12);
  }

  @media (max-width: 480px) {
    height: 68px;
    padding: 12px 14px;
    border-radius: 16px;
  }
`;
const IconBox = styled.div`
   min-width: 46px;
  height: 46px;

  border-radius: 14px;

  background: rgba(139,92,246,0.08);

  border: 1px solid rgba(139,92,246,0.16);

  display: flex;

  align-items: center;
  justify-content: center;

  font-size: 22px;

  color: ${({ color }) => color};

  @media (max-width: 480px) {
    min-width: 38px;
    height: 38px;
    font-size: 18px;
  }
`;

const SkillName = styled.h3`
  color: white;

  font-size: 16px;

  font-weight: 600;

  line-height: 1.3;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const skills = [
  {
    icon: <SiJavascript />,
    title: "JavaScript",
    color: "#f7df1e",
  },

  {
    icon: <SiHtml5 />,
    title: "HTML5",
    color: "#ff5722",
  },

  {
    icon: <SiCss />,
    title: "CSS3",
    color: "#2196f3",
  },

  {
    icon: <SiReact />,
    title: "React.js",
    color: "#61dafb",
  },

  {
    icon: <SiNextdotjs />,
    title: "Next.js",
    color: "#ffffff",
  },

  {
    icon: <SiStyledcomponents />,
    title: "Styled Components",
    color: "#ff66c4",
  },

  {
    icon: <SiTailwindcss />,
    title: "Tailwind CSS",
    color: "#38bdf8",
  },

  {
    icon: <SiGit />,
    title: "Git",
    color: "#ff7043",
  },

  {
    icon: <SiGithub />,
    title: "GitHub",
    color: "#ffffff",
  },

  {
    icon: <SiBitbucket />,
    title: "Bitbucket",
    color: "#2684ff",
  },
];

export default function Skills() {
  return (
    <SkillsWrapper id="skills">

      <Blur />

      <Container>

        <Left>

          <SmallTitle>
            SKILLS
          </SmallTitle>

          <Title>
            Technologies I
            <br />
            <span>work with</span>
          </Title>

          <Line />

          <Description>
            Skilled in building responsive
            and modern web applications
            using React.js, Next.js,
            JavaScript and modern frontend
            technologies with focus on clean
            UI and smooth user experiences.
          </Description>

        </Left>

        <Right>

          {skills.map((skill, index) => (
            <SkillCard key={index}>

              <IconBox color={skill.color}>
                {skill.icon}
              </IconBox>

              <SkillName>
                {skill.title}
              </SkillName>

            </SkillCard>
          ))}

        </Right>

      </Container>

    </SkillsWrapper>
  );
}