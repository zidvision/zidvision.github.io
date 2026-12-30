import { Link } from "react-router-dom";
import "./ConfidentialProjects.css";

const ConfidentialProjects = () => {
  return (
    <div className="confidential-page">
      <div className="confidential-container">
        <h1>Protected by Confidentiality</h1>

        <h2>Company Projects & Professional Experience</h2>

        <p>
          The projects featured in my portfolio include applications developed
          for real-world business environments as part of my professional
          experience.
        </p>

        <p>
          These projects were built to address internal business needs, improve
          operational workflows, and support digital transformation within the
          organization.
        </p>
        <br />

        <section>
          <h2>About the Projects</h2>

          <p>
            My work involved developing internal applications, translating
            business requirements into technical solutions, and contributing to
            the digitalization of company operations.
          </p>

          <ul>
            <li>
              <strong>KPI Application:</strong> An internal application related
              to employee performance monitoring and KPI management.
            </li>

            <li>
              <strong>HRIS Application:</strong> An internal human resource
              information system designed to support HR-related processes and
              information management.
            </li>
          </ul>
        </section>
        <br />

        <section>
          <h2>My Contributions</h2>

          <p>
            I contributed to the development of internal digital solutions,
            translating business requirements into functional applications and
            supporting improvements to existing workflows.
          </p>
        </section>
        <br />

        <section>
          <h2>Technologies Used</h2>

          <p>
            The technologies and tools used across these projects depended on
            their individual requirements and implementation.
          </p>
        </section>
        <br />

        <section>
          <h2>Confidentiality Notice</h2>

          <p>
            Because these applications were developed for company use, their
            source code, internal architecture, databases, business information,
            and implementation details are subject to company confidentiality
            policies.
          </p>
          <br />

          <p>
            Therefore, I cannot publicly share the actual applications, source
            code, or internal materials.
          </p>
          <br />

          <p>
            Nevertheless, I am happy to discuss my responsibilities, development
            experience, technical challenges, and general approaches to solving
            business problems without disclosing proprietary information.
          </p>
        </section>
        <br />

        <Link to="/" className="back-link">
          ← Back to Portfolio
        </Link>
      </div>
    </div>
  );
};

export default ConfidentialProjects;
