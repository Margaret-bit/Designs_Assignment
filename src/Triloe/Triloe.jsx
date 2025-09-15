import { useState } from "react"
import styled from "styled-components"
import { FiMenu } from "react-icons/fi";

const Triloe = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <Container>
      <Header>
        <div className="logo_section">
          <div className="logo">M</div>
          <div className="title">MarketPro</div>
          <div className="menu" onClick={toggleMobileMenu}><FiMenu color="#000" size={25}/></div>
        </div>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Service</li>
          <li>Testimonial</li>
          <li>Pricing</li>
          <li>Careers</li>
        </ul>

        <button>Contact Us</button>
      </Header>

      <HeroSection>
        <HeroContent>
          <Badge>Smart Marketing</Badge>
          <HeroTitle>Fuel your growth with bold marketing</HeroTitle>
          <HeroDescription>
            Unlock performance with data-driven campaigns, creative storytelling and impacting branding
          </HeroDescription>
          <GetStartedButton>Get Started Free</GetStartedButton>
        </HeroContent>

        <HeroImageContainer>
          <HeroImage src="https://plus.unsplash.com/premium_photo-1757392183411-05b939d37bf5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8" alt="" />
        </HeroImageContainer>
      </HeroSection>
    </Container>
  )
}

export default Triloe


const Container = styled.div`
  width: 100%;
  background-color: white;
`

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  border-bottom: 1px solid #e5e7eb;
  background: white;
  position: relative;
  flex-wrap: wrap;

  ul {
    display: flex;
    gap: 2rem;
    align-items: center;

    @media (max-width: 768px) {
        display: none;
    }
  }

  li {
    padding: 0.5rem 1rem;
    text-decoration: none;
    color: #6b7280;
    font-weight: 500;
    border-radius: 20px;
    transition: all 0.2s ease;
    cursor: pointer;
    list-style: none;
  }

  .logo_section {
    display: flex;
    align-items: center;
    gap: 0.75rem;

    @media (max-width: 768px) {
        width: 100%;
        justify-content: space-between;
    }
  }

  .logo {
    width: 40px;
    height: 40px;
    background: #3452FF;
    color: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 1.25rem;
  }

  .title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
  }

  .menu {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;

    @media (max-width: 768px) {
        display: block;
    }
  }

  button {
    background: #3452FF;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        background: #2563eb;
    }

    @media (max-width: 768px) {
        display: none;
    }
  }

  @media (max-width: 768px) {
    padding: 1rem;
    flex-direction: column;
    align-items: flex-start;
  }
`


const Navigation = styled.nav`
  
`

const NavItem = styled.a`
  

  ${(props) =>
    props.$active &&
    `
    background: #3452FF;
    color: white;
  `}

  &:hover {
    color: #3b82f6;
    ${(props) =>
      props.$active &&
      `
      color: white;
    `}
  }
`

const ContactButton = styled.button`
  
`

const MobileMenuButton = styled.button`
  
`

const MobileMenu = styled.div`
  display: none;
  color: #000;
  
  @media (max-width: 768px) {
    display: ${(props) => (props.$isOpen ? "flex" : "none")};
    flex-direction: column;
    gap: 1rem;
    width: 100%;
    padding: 1rem 0;
    border-top: 1px solid #e5e7eb;
  }
`

const HeroSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 1rem;
    text-align: center;
  }
`

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const Badge = styled.span`
  background: #eff6ff;
  color: #3b82f6;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  width: fit-content;
  border: 1px solid #dbeafe;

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

const GetStartedButton = styled.button`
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
    background: #2563eb;
  }

  @media (max-width: 768px) {
    margin: 0 auto;
    width: 100%;
    max-width: 300px;
  }
`

const HeroImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    order: -1;
  }
`

const HeroImage = styled.img`
  width: 100%;
  height: 400px;
  max-width: 500px;
  border-radius: 12px;
  object-fit: cover;
`
