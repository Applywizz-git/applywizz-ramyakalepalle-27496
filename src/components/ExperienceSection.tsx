import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiLocationMarker, HiCalendar, HiChartBar, HiCode, HiTable, HiDatabase, HiCloud, HiLightningBolt, HiCog } from 'react-icons/hi';
import { SiPython } from 'react-icons/si';

const experiences = [
  {
    title: 'Software Development Engineer',
    company: 'BMR Infotek Inc (Client: JP Morgan Chase)',
    location: 'Dallas, TX',
    period: 'Jan 2024 - Present',
    bullets: [
      'Engineered backend services for the Fusion platform using Python, SQL, Azure Data Factory, and cloud storage, unifying loans and securities lending data into a reliable reporting layer for compliance, trading, and operations teams.',
      'Improved AML, KYC, fraud, and trading compliance data ingestion by building ETL/ELT workflows with Python, Informatica, SSIS, and Azure Data Factory, increasing processing speed by nearly 40%.',
      'Reduced reporting application latency by 35% to 45% after tuning T-SQL stored procedures, SQL Server queries, views, and functions used by downstream analytics and compliance modules.',
      'Enabled conversational data access for compliance users by integrating Azure OpenAI, AWS Bedrock, and Vertex AI into internal workflows, cutting manual investigation effort by nearly 30%.',
      'Designed cloud processing components with AWS, Azure, GCP, BigQuery, Spark, Databricks, S3, and Azure Data Factory, supporting TB-scale batch and near real-time workloads with 99.9% reliability.',
      'Stabilized application deployments by containerizing backend services with Docker and running workloads on Kubernetes, reducing environment-related release issues across cloud platforms.',
      'Accelerated production releases by automating CI/CD pipelines with Git, GitHub, Jenkins, and Azure DevOps, improving build consistency and deployment traceability by nearly 25%.',
      'Delivered secure banking software enhancements by working with QA engineers, business analysts, compliance teams, and platform engineers through Jira, code reviews, defect triage, and release validation.',
    ],
    technologies: ['Python', 'SQL', 'Azure', 'AWS', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Data Application Developer',
    company: 'Accenture Solutions (Client: Pfizer)',
    location: 'Bangalore, India',
    period: 'Jun 2021 - Dec 2022',
    bullets: [
      'Developed clinical data workflows with Python, PySpark, Spark, and SQL, strengthening data cleansing, enrichment, and validation reliability by 30% before healthcare analytics ingestion.',
      'Built distributed processing components using Hadoop, HDFS, Hive, Sqoop, DB2, SQL Server, and Teradata, enabling steady movement of clinical and operational data across Pfizer platforms.',
      'Converted raw healthcare datasets into validated reporting tables through SQL Server, Teradata, stored procedures, and query optimization, increasing accuracy for clinical analytics teams.',
      'Automated code deployment activities with Azure DevOps, Jenkins, Git, and CI/CD pipelines, decreasing manual release effort and creating more consistent application delivery cycles.',
      'Configured scalable healthcare data environments on AWS using EC2, VPC, ELB, EBS, and S3, supporting secure processing workloads for application and analytics users.',
      'Created reusable SQL scripts, validation checks, and transformation logic, shortening ad hoc reporting turnaround for business analysts while raising confidence in delivered data outputs.',
      'Resolved production issues by reviewing pipeline failures, SQL errors, job execution logs, and data quality defects, boosting stability across healthcare reporting workflows.',
      'Supported Agile delivery with Jira, peer reviews, deployment validation, and technical documentation, helping teams release dependable data application enhancements for Pfizer initiatives.',
    ],
    technologies: ['Python', 'Spark', 'Hadoop', 'SQL Server', 'AWS', 'CI/CD'],
  },
  {
    title: 'Software Engineer',
    company: 'KreditBee',
    location: 'India',
    period: 'Sep 2020 - May 2021',
    bullets: [
      'Developed backend automation services with Python, Node.js, C#, OOP, Data Structures, and Algorithms, increasing processing efficiency for loan application and eligibility workflows by 40%.',
      'Shortened SQL Server setup and environment readiness from one week to one hour by creating PowerShell scripts for database installation, configuration checks, and release preparation.',
      'Standardized recurring fintech operations through backend modules built with Python, C#, SQL, and Shell Scripting, decreasing manual errors across KYC, repayment, and reporting support workflows.',
      'Strengthened release control by managing automation code with Git, Agile, SDLC, and code reviews, giving teams clearer traceability across application changes and deployment updates.',
      'Created pre-release and post-release validation scripts using PowerShell, SQL Server, and Log Analysis, bringing readiness checks down from five days to minutes for lending application environments.',
      'Converted repeated database and application health checks into automated workflows with Python, PowerShell, and SQL, cutting recurring production support effort by nearly 90%.',
      'Resolved automation failures by debugging script errors, SQL logs, deployment issues, and runtime exceptions, boosting reliability for loan processing, reporting, and platform support teams.',
      'Documented deployment steps, rollback guidance, troubleshooting notes, and production support handoffs, increasing release readiness and decreasing dependency on manual knowledge transfer.',
    ],
    technologies: ['Python', 'Node.js', 'C#', 'SQL Server', 'PowerShell'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'KreditBee',
    location: 'India',
    period: 'Jan 2020 - Aug 2020',
    bullets: [
      'Assisted in building backend validation scripts with Python, SQL, and Shell Scripting, raising accuracy of loan application and user activity checks by 25%.',
      'Created PowerShell and SQL Server checks for database readiness and script execution, helping release teams confirm lending application environments before deployment.',
      'Analyzed SQL logs, script errors, and runtime issues during support tasks, decreasing repeat failures across internal fintech workflows by nearly 20%.',
      'Wrote reusable SQL queries, validation checks, and data quality checks for lending and repayment datasets, increasing consistency during application support reviews.',
      'Supported sprint delivery through Git, Jira, Agile tasks, peer reviews, and defect tracking, helping senior engineers close fixes tied to loan processing workflows.',
      'Prepared technical notes for script execution, troubleshooting steps, validation results, and production support handoffs, shortening repeat support clarification time by nearly 30%.',
    ],
    technologies: ['Python', 'SQL', 'Shell Scripting', 'PowerShell', 'Agile'],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const techIcons: { [key: string]: React.ElementType } = {
    'Python': SiPython,
    'SQL': HiDatabase,
    'Azure': HiCloud,
    'AWS': HiCloud,
    'Docker': HiCode,
    'Kubernetes': HiCode,
    'Spark': HiLightningBolt,
    'Hadoop': HiDatabase,
    'SQL Server': HiDatabase,
    'CI/CD': HiCog,
    'Node.js': HiCode,
    'C#': HiCode,
    'PowerShell': HiCode,
    'Shell Scripting': HiCode,
    'Agile': HiCode,
  };

  return (
    <section id="experience" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-gold-soft opacity-10" />

      <div className="container mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle mx-auto">
            Building data-driven solutions that deliver measurable results
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <motion.div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-gold transform md:-translate-x-1/2"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            style={{ originY: 0 }}
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`relative mb-12 md:mb-16 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute left-0 md:left-1/2 top-8 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 shadow-glow z-10"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.2 }}
              />

              {/* Content card */}
              <div className={`ml-8 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                <motion.div
                  className="glass rounded-2xl p-6 md:p-8 card-hover"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Header */}
                  <div className={`mb-6 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="flex items-center gap-2 mb-2 flex-wrap justify-start md:justify-start">
                      <HiBriefcase className="text-primary text-xl" />
                      <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                        {exp.title}
                      </h3>
                    </div>
                    <p className="text-lg text-primary font-semibold mb-2">{exp.company}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <HiLocationMarker className="text-primary" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiCalendar className="text-primary" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-3 mb-6 text-left">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <motion.li
                        key={bulletIndex}
                        className="flex items-start gap-3 text-foreground/80"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + bulletIndex * 0.1 }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-sm md:text-base">{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => {
                      const Icon = techIcons[tech];
                      return (
                        <motion.span
                          key={techIndex}
                          className="tech-badge flex items-center gap-1.5"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.8 + techIndex * 0.05 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {Icon && <Icon className="text-xs" />}
                          {tech}
                        </motion.span>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
