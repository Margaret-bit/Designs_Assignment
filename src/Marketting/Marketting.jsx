import styled from "styled-components"



const Marketting = () => {
  return (
    <Container>
      <HeroSection>
        <ImageContainer>
          <HeroImage src="https://images.unsplash.com/photo-1757495153470-9b86adf2bf3b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D" alt="" />
          <SalesCard>
            <SalesText>Total Sales</SalesText>
            <SalesAmount>$24.5K</SalesAmount>
          </SalesCard>
        </ImageContainer>

        <HeroContent>
          <Badge>Creative Growth</Badge>
          <HeroTitle>Marketing that moves brand forward</HeroTitle>
          <HeroDescription>
            Transform your brand with innovative strategies that drive engagement, build lasting connections, and
            deliver measurable results in today's competitive marketplace.
          </HeroDescription>
          <ReadMoreButton>Read More</ReadMoreButton>
        </HeroContent>
      </HeroSection>
    </Container>
  )
}

export default Marketting

const Container = styled.div`
    width: 100%;
    background-color: white;
    margin-top: 50px;
`

const HeroSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  align-items: center;
  min-height: 100vh;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
  }
`

const ImageContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    order: 1;
  }
`

const HeroImage = styled.img`
  width: 100%;
  height: auto;
  max-width: 500px;
  border-radius: 12px;
`

const SalesCard = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  min-width: 120px;

  @media (max-width: 768px) {
    top: 10px;
    right: 10px;
    padding: 1rem;
    min-width: 100px;
  }
`

const SalesText = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.5rem 0;
  font-weight: 500;
`

const SalesAmount = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 768px) {
    text-align: center;
    order: 2;
  }
`

const Badge = styled.span`
  background: #f0fdf4;
  color: #3452FF;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  width: fit-content;
  border: 1px solid #bbf7d0;

  @media (max-width: 768px) {
    margin: 0 auto;
  }
`

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  color: #020143;
  line-height: 1.1;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.75rem;
  }
`

const HeroDescription = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const ReadMoreButton = styled.button`
  background: #3452FF;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  width: fit-content;

  &:hover {
    background: #3452FF;
  }

  @media (max-width: 768px) {
    margin: 0 auto;
    width: 100%;
    max-width: 300px;
  }
`