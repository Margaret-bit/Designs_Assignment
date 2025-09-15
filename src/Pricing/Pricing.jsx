import styled from "styled-components"

const Pricing = () => {
  return (
    <Container>
      <PricingSection>
        <PricingHeader>
          <PricingLeft>
            <PricingBadge>Pricing</PricingBadge>
            <PricingTitle>Our pricing is clear and transparent</PricingTitle>
          </PricingLeft>
          <PricingDescription>
            No hidden fees, no surprises—just honest pricing built to scale with your business.
          </PricingDescription>
        </PricingHeader>

        <TabContainer>
          <TabWrapper>
            <Tab>Monthly</Tab>
            <Tab>Yearly</Tab>
          </TabWrapper>
        </TabContainer>

        <PricingCards>
          <PricingCard>
            <PlanName>Starter</PlanName>
            <PlanPrice>$32 / month</PlanPrice>
            <PlanDescription>Perfect for small businesses getting started with digital marketing.</PlanDescription>
            <FeatureList>
              <Feature>
                <CheckIcon />
                Social media management
              </Feature>
              <Feature>
                <CheckIcon />
                Basic analytics dashboard
              </Feature>
              <Feature>
                <CheckIcon />
                Email marketing campaigns
              </Feature>
              <Feature>
                <CheckIcon />
                Content calendar planning
              </Feature>
              <Feature>
                <CheckIcon />
                24/7 customer support
              </Feature>
            </FeatureList>
            <CreatePlanButton>Create Plan</CreatePlanButton>
          </PricingCard>

          <PricingCard isActive>
            <PlanName>Pro</PlanName>
            <PlanPrice isActive>$86 / month</PlanPrice>
            <PlanDescription isActive>Ideal for growing businesses that need advanced marketing tools.</PlanDescription>
            <FeatureList>
              <Feature isActive>
                <CheckIcon />
                Advanced social media automation
              </Feature>
              <Feature isActive>
                <CheckIcon />
                Comprehensive analytics suite
              </Feature>
              <Feature isActive>
                <CheckIcon />
                Multi-channel campaign management
              </Feature>
              <Feature isActive>
                <CheckIcon />
                A/B testing capabilities
              </Feature>
              <Feature isActive>
                <CheckIcon />
                Priority customer support
              </Feature>
            </FeatureList>
            <CreatePlanButton isActive>Create Plan</CreatePlanButton>
          </PricingCard>

          <PricingCard>
            <PlanName>Advanced</PlanName>
            <PlanPrice>$49 / month</PlanPrice>
            <PlanDescription>Comprehensive solution for established businesses with complex needs.</PlanDescription>
            <FeatureList>
              <Feature>
                <CheckIcon />
                Enterprise-grade automation
              </Feature>
              <Feature>
                <CheckIcon />
                Custom reporting dashboards
              </Feature>
              <Feature>
                <CheckIcon />
                Advanced audience segmentation
              </Feature>
              <Feature>
                <CheckIcon />
                White-label solutions
              </Feature>
              <Feature>
                <CheckIcon />
                Dedicated account manager
              </Feature>
            </FeatureList>
            <CreatePlanButton>Create Plan</CreatePlanButton>
          </PricingCard>
        </PricingCards>
      </PricingSection>
    </Container>
  )
}

export default Pricing

const Container = styled.div`
  width: 100%;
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
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
`

const SalesCard = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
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
  color: #16a34a;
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
  color: #1f2937;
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
  background: #16a34a;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s ease;
  width: fit-content;

  &:hover {
    background: #15803d;
  }

  @media (max-width: 768px) {
    margin: 0 auto;
    width: 100%;
    max-width: 300px;
  }
`

const PricingSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background: #f9fafb;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`

const PricingHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    text-align: center;
  }
`

const PricingLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const PricingBadge = styled.span`
  background: #eff6ff;
  color: #2563eb;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  width: fit-content;
  border: 1px solid #bfdbfe;

  @media (max-width: 768px) {
    margin: 0 auto;
  }
`

const PricingTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #020143;
  line-height: 1.2;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const PricingDescription = styled.p`
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
`

const TabWrapper = styled.div`
  background: #f3f4f6;
  border-radius: 100px;
  padding: 0.25rem;
  display: flex;
`

const Tab = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  background: transparent;
  color: #6b7280;
  font-weight: 600;
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:first-child {
    background: #3452FF;
    color: white;
  }
`

const PricingCards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`

const PricingCard = styled.div`
  background: ${(props) => (props.isActive ? "#3452FF" : "white")};
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  position: relative;

`

const PlanName = styled.h3`
  color: #2563eb;
  font-size: 1.125rem;
  font-weight: 700;
  margin: 0;
`

const PlanPrice = styled.div`
  color: ${(props) => (props.isActive ? "white" : "#1f2937")};
  font-size: 2rem;
  font-weight: 800;
  margin: 0;
`

const PlanDescription = styled.p`
  color: ${(props) => (props.isActive ? "rgba(255, 255, 255, 0.8)" : "#6b7280")};
  font-size: 1rem;
  line-height: 1.5;
  margin: 0;
`

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex-grow: 1;
`

const Feature = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${(props) => (props.isActive ? "rgba(255, 255, 255, 0.9)" : "#4b5563")};
  font-size: 0.875rem;
`

const CheckIcon = styled.div`
  width: 16px;
  height: 16px;
  background: ${(props) => (props.isActive ? "white" : "black")};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &::after {
    content: '✓';
    color: white;
    font-size: 10px;
    font-weight: bold;
  }
`

const CreatePlanButton = styled.button`
  background: ${(props) => (props.isActive ? "white" : "#1f2937")};
  color: ${(props) => (props.isActive ? "#1f2937" : "white")};
  border: none;
  padding: 1rem 2rem;
  border-radius: 100px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: auto;

  &:hover {
    opacity: 0.9;
  }
`