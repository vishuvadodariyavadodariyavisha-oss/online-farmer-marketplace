import React from "react";
import "../../assets/styles/aboutus.css"; // ✅ Ensure this path is correct

function AboutUs() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero aboutus-hero">
        <h1 className="aboutus-heading" style={{ color: "white" }}>About Farmer Marketplace</h1>
        <p className="aboutus-subtext">
          Connecting farmers to the global market with trust, transparency, and
          technology.
        </p>
      </section>

      {/* About Content */}
      <section className="terms-content aboutus-content">
        <div className="aboutus-container">
          <h3 className="aboutus-title">OUR VISION</h3>
          <p className="aboutus-text">
            Farmer Marketplace’s vision is to become the largest agricultural
            fair-trade platform, connecting farmers to industrial buyers all
            around the world.
          </p>

          <h3 className="aboutus-title">OUR MISSION</h3>
          <p className="aboutus-text">
            Our mission is to become THE global reference for DIGITAL
            agricultural food crop transactions through a complete PLATFORM
            solution.
          </p>

          <h3 className="aboutus-title">OUR FOCUS & EXPERIENCE</h3>
          <p className="aboutus-text">
            Farmer Marketplace is a group of experts leveraging knowledge &
            experience in Farming, Industry Procurement, Digital Business, and
            Disruptive Innovation. We aim to redistribute value through the
            agriculture supply chain by being agile, reliable, and transparent
            in all our actions, operations, and services.
          </p>

          <h3 className="aboutus-title">KNOW-YOUR-CUSTOMER (KYC)</h3>
          <p className="aboutus-text">
            KYC is the process we use to verify the identity and financial
            origin of users on our digital marketplace. This prevents money
            laundering and financing of terrorist activities, while creating a
            network of trustworthy agricultural buyers and sellers.
          </p>

          <h3 className="aboutus-title">KYC FOR SELLERS</h3>
          <p className="aboutus-text">
            Seller accounts are verified by Farmer Marketplace and our partners.
            Verification includes reviewing company registration documents,
            proof of ID and residence, and company IBAN issued by the seller's
            bank.
          </p>

          <h3 className="aboutus-title">KYC FOR BUYERS</h3>
          <p className="aboutus-text">
            Buyer accounts are verified similarly to sellers. KYC is mandatory
            for buyers only when they want to withdraw funds from their Farmer
            Marketplace wallet.
          </p>

          <h3 className="aboutus-title">CERTIFIED B CORPORATION</h3>
          <p className="aboutus-text">
            Farmer Marketplace is part of a global community of B Corporations:
            businesses that balance purpose and profit, considering the impact
            of their decisions on workers, customers, suppliers, community, and
            the environment. We are proud to be part of a movement that uses
            business as a force for good.
          </p>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
