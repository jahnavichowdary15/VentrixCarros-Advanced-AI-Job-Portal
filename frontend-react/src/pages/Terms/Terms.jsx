import { usePage } from "../../hooks/usePage.js";
import css from "./Terms.css?inline";

export default function Terms() {
  usePage({
    title: "Terms of Service | VentrixCarros",
    description: "Read the VentrixCarros Terms of Service.",
    css,
    bodyClass: "",
    setup: null,
  });

  return (
    <>
      {" "}
      <header className="site-header">
        {" "}
        <div className="container navbar">
          {" "}
          <a href="/" className="logo" aria-label="VentrixCarros Home">
            {" "}
            <img src="/logo.jpeg" alt="VentrixCarros Logo" className="logo-image" />{" "}
          </a>{" "}
          <nav className="header-links" aria-label="Legal navigation">
            {" "}
            <a href="/about">About</a> <a href="/help">Help</a> <a href="/privacy">Privacy</a>{" "}
            <a href="/dashboard" className="dashboard-link">
              {" "}
              Dashboard{" "}
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <section className="page-hero">
        {" "}
        <div className="container">
          {" "}
          <p className="eyebrow">Platform guidelines</p> <h1>Terms of Service</h1>{" "}
          <p>
            {" "}
            These terms describe the basic rules for using the VentrixCarros platform and its career
            tools.{" "}
          </p>{" "}
          <p className="updated-date"> Last updated: October 9, 2026 </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className="terms-main">
        {" "}
        <div className="container terms-layout">
          {" "}
          <aside className="contents-card">
            {" "}
            <h2>On this page</h2> <a href="#acceptance">Acceptance of terms</a>{" "}
            <a href="#accounts">Accounts</a> <a href="#platform">Using the platform</a>{" "}
            <a href="#ai">AI tools</a> <a href="#jobs">Job listings</a> <a href="#content">User content</a>{" "}
            <a href="#prohibited">Prohibited activity</a> <a href="#termination">Termination</a>{" "}
            <a href="#contact">Contact</a>{" "}
          </aside>{" "}
          <article className="terms-card">
            {" "}
            <div className="notice-box">
              {" "}
              This is a general project template and not legal advice. A production service should have its
              final terms reviewed by a qualified lawyer.{" "}
            </div>{" "}
            <section className="terms-section" id="acceptance">
              {" "}
              <h2>1. Acceptance of terms</h2>{" "}
              <p>
                {" "}
                By accessing or using VentrixCarros, you agree to follow these Terms of Service and any
                applicable policies referenced here.{" "}
              </p>{" "}
              <p> If you do not agree with these terms, you should not use the platform. </p>{" "}
            </section>{" "}
            <section className="terms-section" id="accounts">
              {" "}
              <h2>2. User accounts</h2>{" "}
              <p>
                {" "}
                Some features may require you to create an account. You are responsible for providing accurate
                information and keeping your login credentials secure.{" "}
              </p>{" "}
              <ul>
                {" "}
                <li>Do not share your password with other people.</li>{" "}
                <li>Do not create an account using false information.</li>{" "}
                <li>Notify the platform if you suspect unauthorized access.</li>{" "}
                <li>Use only accounts that belong to you.</li>{" "}
              </ul>{" "}
            </section>{" "}
            <section className="terms-section" id="platform">
              {" "}
              <h2>3. Using the platform</h2>{" "}
              <p>
                {" "}
                VentrixCarros provides tools for job discovery, career preparation, profile management,
                application tracking, and related activities.{" "}
              </p>{" "}
              <p>
                {" "}
                Features may change, be updated, become unavailable, or be discontinued as the platform
                develops.{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="ai">
              {" "}
              <h2>4. AI tools and generated content</h2>{" "}
              <p>
                {" "}
                VentrixCarros may provide AI-assisted resume analysis, job matching, mock interviews, cover
                letters, career roadmaps, and salary insights.{" "}
              </p>{" "}
              <p>
                {" "}
                AI-generated output is provided for general career assistance. It may contain errors,
                omissions, outdated information, or unsuitable suggestions. You are responsible for reviewing
                and deciding whether to use any generated content.{" "}
              </p>{" "}
              <p>
                {" "}
                AI tools do not guarantee interviews, employment, salary outcomes, job matches, or hiring
                decisions.{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="jobs">
              {" "}
              <h2>5. Job listings and employers</h2>{" "}
              <p>
                {" "}
                Job listings may be provided by employers, partners, third-party sources, or platform
                administrators. VentrixCarros does not guarantee that a listing is accurate, current,
                available, or legitimate.{" "}
              </p>{" "}
              <p>
                {" "}
                You should verify job details, employer identity, compensation, location, responsibilities,
                and application requirements before sharing information or accepting an offer.{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="content">
              {" "}
              <h2>6. User content</h2>{" "}
              <p>
                {" "}
                You may provide resumes, profile information, applications, messages, feedback, and other
                content. You are responsible for ensuring that you have the right to provide that
                information.{" "}
              </p>{" "}
              <p>
                {" "}
                {
                  "Do not upload content that is unlawful, misleading, abusive, invasive of another person's privacy, or harmful to other users."
                }{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="prohibited">
              {" "}
              <h2>7. Prohibited activity</h2>{" "}
              <p>
                {" "}
                You may not misuse the platform or interfere with its operation. Prohibited activity may
                include:{" "}
              </p>{" "}
              <ul>
                {" "}
                <li>{"Attempting to access another user's account."}</li>{" "}
                <li>Uploading malware or harmful code.</li>{" "}
                <li>Scraping or copying platform content without authorization.</li>{" "}
                <li>Using the service for fraud, spam, or harassment.</li>{" "}
                <li>Misrepresenting an employer, candidate, or job opportunity.</li>{" "}
                <li>Attempting to bypass security or usage limits.</li>{" "}
              </ul>{" "}
            </section>{" "}
            <section className="terms-section" id="termination">
              {" "}
              <h2>8. Suspension and termination</h2>{" "}
              <p>
                {" "}
                Access may be suspended or terminated if we reasonably believe that an account violates these
                terms, creates risk, harms users, or misuses the platform.{" "}
              </p>{" "}
              <p>
                {" "}
                You may stop using the platform at any time. Account deletion and data retention may be
                subject to applicable legal and operational requirements.{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="disclaimer">
              {" "}
              <h2>9. Disclaimers</h2>{" "}
              <p>
                {" "}
                The platform and its content are provided on an availability basis. To the extent allowed by
                applicable law, VentrixCarros does not guarantee uninterrupted operation, error-free content,
                specific career results, or employment outcomes.{" "}
              </p>{" "}
            </section>{" "}
            <section className="terms-section" id="contact">
              {" "}
              <h2>10. Contact</h2> <p> Questions about these Terms of Service can be sent to: </p>{" "}
              <p>
                {" "}
                <a className="contact-link" href="mailto:legal@ventrixcarros.com">
                  {" "}
                  legal@ventrixcarros.com{" "}
                </a>{" "}
              </p>{" "}
            </section>{" "}
          </article>{" "}
        </div>{" "}
      </main>{" "}
      <footer className="site-footer">
        {" "}
        <div className="container footer-content">
          {" "}
          <p> © 2026 VentrixCarros. All rights reserved. </p>{" "}
          <div className="footer-links">
            {" "}
            <a href="/about">About</a> <a href="/privacy">Privacy</a> <a href="/contact">Contact</a>{" "}
          </div>{" "}
        </div>{" "}
      </footer>{" "}
    </>
  );
}
