import styled from "styled-components"

const Creators = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Creative Director",
      bio: "Passionate about creating compelling brand stories that resonate with audiences and drive meaningful engagement.",
      image: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww",
      instagram: "#",
      linkedin: "#",
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Marketing Strategist",
      bio: "Data-driven marketer with expertise in digital campaigns and performance optimization across multiple channels.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww",
      instagram: "#",
      linkedin: "#",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Brand Designer",
      bio: "Visual storyteller who transforms ideas into stunning designs that capture brand essence and connect with customers.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww",
      instagram: "#",
      linkedin: "#",
    },
    {
      id: 4,
      name: "David Thompson",
      position: "Growth Analyst",
      bio: "Analytics expert focused on uncovering insights that fuel sustainable business growth and customer acquisition.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZmlsZSUyMGltYWdlfGVufDB8fDB8fHww",
      instagram: "#",
      linkedin: "#",
    },
  ]

  return (
    <Container>
      <CreatorsSection>
        <SectionHeader>
          <TeamBadge>Team</TeamBadge>
          <SectionTitle>Meet the Creators</SectionTitle>
          <SectionDescription>
            Our talented team of creative professionals brings diverse expertise and passion to every project, ensuring
            your brand gets the attention and strategy it deserves.
          </SectionDescription>
        </SectionHeader>

        <CardsGrid>
          {teamMembers.map((member) => (
            <CreatorCard key={member.id}>
              <CardContent>
                <CreatorImage src={member.image || "/placeholder.svg"} alt={member.name} />
                <CreatorInfo>
                  <CreatorName>{member.name}</CreatorName>
                  <CreatorPosition>{member.position}</CreatorPosition>
                  <CreatorBio>{member.bio}</CreatorBio>
                  <SocialLinks>
                    <SocialLink href={member.instagram} platform="instagram" aria-label="Instagram">
                      <svg fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </SocialLink>
                    <SocialLink href={member.linkedin} platform="linkedin" aria-label="LinkedIn">
                      <svg fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </SocialLink>
                  </SocialLinks>
                </CreatorInfo>
              </CardContent>
            </CreatorCard>
          ))}
        </CardsGrid>
      </CreatorsSection>
    </Container>
  )
}

export default Creators
const Container = styled.div`
  width: 100%;
  margin-top: 50px;
  background-color: white;
`

const CreatorsSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1280px;
  margin: 0 auto;

  @media (min-width: 1024px) {
    padding: 4rem;
  }
`

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`

const TeamBadge = styled.span`
  background-color: #faf5ff;
  color: #9333ea;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  border: 1px solid #e9d5ff;
`

const SectionTitle = styled.h1`
  font-size: 2.2rem;
  font-weight: 800;
  color: #020143;
  margin: 1rem 0 1.5rem 0;
  line-height: 1.2;

  @media (min-width: 1024px) {
    font-size: 2.5rem;
  }
`

const SectionDescription = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  max-width: 32rem;
  margin: 0 auto;
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const CreatorCard = styled.div`
  background-color: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
`

const CardContent = styled.div`
  display: flex;
  gap: 1.5rem;
`

const CreatorImage = styled.img`
  width: 13rem;
  height: 100%;
  border-radius: 15px;
  object-fit: cover;
  flex-shrink: 0;
`

const CreatorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex-grow: 1;
`

const CreatorName = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #151515;
`

const CreatorPosition = styled.p`
  color: #2563eb;
  font-weight: 600;
`

const CreatorBio = styled.p`
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.6;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
`

const SocialLink = styled.a`
  color: ${(props) => (props.platform === "instagram" ? "#ec4899" : "#2563eb")};
  transition: color 0.3s ease;

  &:hover {
    color: ${(props) => (props.platform === "instagram" ? "#db2777" : "#1d4ed8")};
  }

  svg {
    width: 1.25rem;
    height: 1.25rem;
  }
`
