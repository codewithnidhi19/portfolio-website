import styled from "styled-components";

import {
  GithubOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const ProjectsWrapper = styled.section`
  width: 100%;

padding: 30px 0 40px;

  background: linear-gradient(
    180deg,
    #040816 0%,
    #050816 100%
  );

  overflow: hidden;

  position: relative;

  @media (max-width: 576px) {
    padding: 20px 0 30px;
  }
`;

const Blur = styled.div`
  position: absolute;

  width: 420px;
  height: 420px;

  background: rgba(139,92,246,0.12);

  filter: blur(140px);

  right: -120px;
  top: 0;

  @media (max-width: 576px) {
    width: 260px;
    height: 260px;
    filter: blur(90px);
  }
`;

const Container = styled.div`
  max-width: 1320px;

  margin: auto;

  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 24px;
  }

  @media (max-width: 480px) {
    padding: 0 18px;
  }
`;

const Top = styled.div`
  margin-bottom: 34px;

  max-width: 620px;

  @media (max-width: 480px) {
    margin-bottom: 24px;
  }
`;

const SmallTitle = styled.p`
  color: #9f67ff;

  font-size: 14px;

  font-weight: 600;

  letter-spacing: 1px;

  margin-bottom: 14px;

  @media (max-width: 480px) {
    font-size: 13px;
    margin-bottom: 10px;
  }
`;

const Title = styled.h2`
  font-size: 42px;

  line-height: 1.1;

  font-weight: 700;

  color: white;

  margin-bottom: 18px;

  letter-spacing: -1.5px;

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

  @media (max-width: 480px) {
    font-size: 28px;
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

  margin-bottom: 18px;
`;

const Description = styled.p`
  color: #b7bfd0;

  font-size: 14px;

  line-height: 1.9;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 1.7;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 18px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    gap: 14px;
  }
`;

const ProjectCard = styled.div`
  border-radius: 24px;

  overflow: hidden;

  background: linear-gradient(
    135deg,
    rgba(15, 20, 42, 0.95),
    rgba(24, 18, 50, 0.96)
  );

  border: 1px solid rgba(139,92,246,0.12);

  transition: 0.35s ease;

  &:hover {
    transform: translateY(-6px);

    border-color: rgba(139,92,246,0.35);

    box-shadow:
      0 18px 40px rgba(139,92,246,0.12);
  }
`;

const ImageWrap = styled.div`
  height: 145px;

  overflow: hidden;

  img {
    width: 100%;
    height: 100%;

    object-fit: cover;

    transition: 0.4s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.05);
  }

  @media (max-width: 480px) {
    height: 170px;
  }
`;

const Content = styled.div`
  padding: 16px;

  @media (max-width: 480px) {
    padding: 14px;
  }
`;

const ProjectTitle = styled.h3`
  color: white;

  font-size: 18px;

  font-weight: 700;

  margin-bottom: 8px;
`;

const ProjectText = styled.p`
  color: #c5ccd8;

  font-size: 12px;

  line-height: 1.6;

  margin-bottom: 14px;
`;

const Tags = styled.div`
  display: flex;

  flex-wrap: wrap;

  gap: 6px;

  margin-bottom: 14px;
`;

const Tag = styled.div`
  padding: 5px 10px;

  border-radius: 999px;

  background: rgba(139,92,246,0.08);

  border: 1px solid rgba(139,92,246,0.12);

  color: #d7dbe4;

  font-size: 10px;

  font-weight: 500;
`;

const Buttons = styled.div`
  display: flex;

  align-items: center;

  gap: 10px;
`;

const LiveButton = styled.button`
  flex: 1;

  height: 38px;

  border: none;

  border-radius: 14px;

  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6d4aff
  );

  color: white;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 8px;

  font-size: 12px;

  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const GithubButton = styled.button`
  width: 40px;
  height: 38px;

  border-radius: 14px;

  background: rgba(255,255,255,0.03);

  border: 1px solid rgba(255,255,255,0.08);

  color: white;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    border-color: #9f67ff;

    color: #9f67ff;
  }
`;

const projects = [
  {
    title: "Movie Explorer",
    image: "/Movie.png",
    text:
      "Responsive movie application with API integration, dynamic movie listings and real-time search functionality.",
    tags: [
      "React.js",
      "API",
      "JavaScript",
    ],
    liveLink: "",
    githubLink: "https://github.com/codewithnidhi19",
  },

{
  title: "E-Commerce Website",
  image: "/E-Commerce.png",
  text:
    "Modern e-commerce frontend with responsive product layouts, clean shopping UI and smooth user experience.",
  tags: [
    "Next.js",
    "React.js",
    "Responsive UI",
  ],
  liveLink: "",
  githubLink: "https://github.com/codewithnidhi19",
},

  {
    title: "Weather App",
    image: "/weather.png",
    text:
      "Real-time weather application with responsive layouts, interactive UI and modern frontend design.",
    tags: [
      "React.js",
      "Weather API",
      "Responsive",
    ],
    liveLink: "",
    githubLink: "https://github.com/codewithnidhi19",
  },

  {
    title: "Pet Adoption",
    image: "/Pet.png",
    text:
      "Modern pet adoption platform with clean user experience, responsive design and smooth browsing interface.",
    tags: [
      "HTML",
      "CSS",
      "Javascript",
    ],
    liveLink: "https://furever-home-sage.vercel.app/",
    githubLink: "https://github.com/codewithnidhi19",
  },
];

export default function Projects() {
  return (
    <ProjectsWrapper id="projects">

      <Blur />

      <Container>
<Top>

  

    <SmallTitle>
      PROJECTS
    </SmallTitle>

  <Title>
  Featured <span>Projects</span>
</Title>
    <Line />





    <Description>
      A collection of modern responsive web
      applications and real-world frontend
      projects focused on clean UI,
      scalable layouts and interactive
      user experiences.
    </Description>


</Top>
      
        <ProjectsGrid>

          {projects.map((project, index) => (
            <ProjectCard key={index}>

              <ImageWrap>

                <img
                  src={project.image}
                  alt={project.title}
                />

              </ImageWrap>

              <Content>

                <ProjectTitle>
                  {project.title}
                </ProjectTitle>

                <ProjectText>
                  {project.text}
                </ProjectText>

                <Tags>

                  {project.tags.map(
                    (tag, index) => (
                      <Tag key={index}>
                        {tag}
                      </Tag>
                    )
                  )}

                </Tags>

                <Buttons>

                  <LiveButton
                    onClick={() => {
                      if (project.liveLink) {
                        window.open(
                          project.liveLink,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                  >
                    Live Demo
                    <ArrowRightOutlined />
                  </LiveButton>

                  <GithubButton
                    onClick={() => {
                      if (project.githubLink) {
                        window.open(
                          project.githubLink,
                          "_blank",
                          "noopener,noreferrer"
                        );
                      }
                    }}
                  >
                    <GithubOutlined />
                  </GithubButton>

                </Buttons>

              </Content>

            </ProjectCard>
          ))}

        </ProjectsGrid>

      </Container>

    </ProjectsWrapper>
  );
}