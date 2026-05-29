import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiTableau,
  SiPython,
  SiPostgresql,
  SiMysql,
  SiSnowflake,
  SiDatabricks,
  SiJira,
  SiConfluence,
  SiGit,
} from 'react-icons/si';
import {
  HiChartBar,
  HiCode,
  HiDatabase,
  HiCloud,
  HiCog,
  HiLightningBolt,
  HiDocumentReport,
  HiTrendingUp,
  HiServer,
  HiCollection,
  HiShare,
  HiClipboardList,
  HiTable,
} from 'react-icons/hi';

const skillCategories = [
  {
    title: 'Languages',
    icon: HiCode,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Java', icon: HiCode },
      { name: 'C++', icon: HiCode },
      { name: 'C#', icon: HiCode },
      { name: 'JavaScript', icon: HiCode },
      { name: 'SQL', icon: HiDatabase },
      { name: 'T-SQL', icon: HiDatabase },
      { name: 'PL/SQL', icon: HiDatabase },
      { name: 'PowerShell', icon: HiCode },
      { name: 'Shell Scripting', icon: HiCode },
    ],
  },
  {
    title: 'Backend Development',
    icon: HiServer,
    skills: [
      { name: 'Spring Boot', icon: HiServer },
      { name: 'Node.js', icon: HiServer },
      { name: 'FastAPI', icon: HiServer },
      { name: 'REST APIs', icon: HiShare },
      { name: 'Microservices', icon: HiCollection },
      { name: 'API Development', icon: HiCode },
      { name: 'OOP', icon: HiCode },
      { name: 'Data Structures', icon: HiDatabase },
      { name: 'Algorithms', icon: HiCog },
    ],
  },
  {
    title: 'Frontend Development',
    icon: HiCollection,
    skills: [
      { name: 'React.js', icon: HiCollection },
      { name: 'HTML5', icon: HiCode },
      { name: 'CSS3', icon: HiCode },
      { name: 'Responsive Web Design', icon: HiCollection },
      { name: 'Component-Based Development', icon: HiCollection },
    ],
  },
  {
    title: 'Cloud Platforms',
    icon: HiCloud,
    skills: [
      { name: 'AWS', icon: HiCloud },
      { name: 'Azure', icon: HiCloud },
      { name: 'GCP', icon: HiCloud },
      { name: 'EC2', icon: HiCloud },
      { name: 'S3', icon: HiCloud },
      { name: 'VPC', icon: HiCloud },
      { name: 'ELB', icon: HiCloud },
      { name: 'EBS', icon: HiCloud },
      { name: 'Azure Data Factory', icon: HiCloud },
    ],
  },
  {
    title: 'DevOps & Platform Engineering',
    icon: HiCog,
    skills: [
      { name: 'Docker', icon: HiCog },
      { name: 'Kubernetes', icon: HiCog },
      { name: 'Jenkins', icon: HiCog },
      { name: 'Azure DevOps', icon: HiCog },
      { name: 'GitHub Actions', icon: HiCog },
      { name: 'CircleCI', icon: HiCog },
      { name: 'CI/CD', icon: HiCog },
      { name: 'Release Automation', icon: HiCog },
      { name: 'Infrastructure Automation', icon: HiCog },
    ],
  },
  {
    title: 'ETL & Data Integration',
    icon: HiLightningBolt,
    skills: [
      { name: 'Informatica', icon: HiLightningBolt },
      { name: 'SSIS', icon: HiLightningBolt },
      { name: 'Spark', icon: HiLightningBolt },
      { name: 'PySpark', icon: HiLightningBolt },
      { name: 'Hadoop', icon: HiDatabase },
      { name: 'HDFS', icon: HiDatabase },
      { name: 'Hive', icon: HiDatabase },
      { name: 'Sqoop', icon: HiDatabase },
      { name: 'Kafka', icon: HiShare },
      { name: 'Databricks', icon: SiDatabricks },
      { name: 'Batch Processing', icon: HiCog },
      { name: 'Near RealTime Processing', icon: HiLightningBolt },
    ],
  },
  {
    title: 'Databases',
    icon: HiDatabase,
    skills: [
      { name: 'SQL Server', icon: HiDatabase },
      { name: 'Oracle', icon: HiDatabase },
      { name: 'Teradata', icon: HiDatabase },
      { name: 'BigQuery', icon: HiDatabase },
      { name: 'Snowflake', icon: SiSnowflake },
      { name: 'DB2', icon: HiDatabase },
      { name: 'Stored Procedures', icon: HiDatabase },
      { name: 'Query Optimization', icon: HiCog },
      { name: 'Data Modeling', icon: HiDatabase },
    ],
  },
  {
    title: 'QA & Testing',
    icon: HiClipboardList,
    skills: [
      { name: 'Unit Testing', icon: HiClipboardList },
      { name: 'API Testing', icon: HiClipboardList },
      { name: 'Regression Testing', icon: HiClipboardList },
      { name: 'Test Data Validation', icon: HiClipboardList },
      { name: 'SQL Validation', icon: HiClipboardList },
      { name: 'Data Quality Validation', icon: HiClipboardList },
      { name: 'Defect Analysis', icon: HiClipboardList },
      { name: 'Debugging', icon: HiCog },
      { name: 'Log Analysis', icon: HiClipboardList },
      { name: 'Postman', icon: HiShare },
    ],
  },
  {
    title: 'AI-Enabled Engineering',
    icon: HiCode,
    skills: [
      { name: 'Azure OpenAI', icon: HiCode },
      { name: 'AWS Bedrock', icon: HiCode },
      { name: 'Vertex AI', icon: HiCode },
      { name: 'GenAI Integrations', icon: HiCode },
      { name: 'LLM Workflows', icon: HiCode },
      { name: 'AI-Assisted Query Optimization', icon: HiCode },
    ],
  },
  {
    title: 'Tools & Methodologies',
    icon: HiCog,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGit },
      { name: 'Jira', icon: SiJira },
      { name: 'Linux', icon: HiCog },
      { name: 'Agile', icon: HiCog },
      { name: 'Scrum', icon: HiCog },
      { name: 'SDLC', icon: HiCog },
      { name: 'Code Reviews', icon: HiClipboardList },
      { name: 'Technical Documentation', icon: HiClipboardList },
      { name: 'Production Support', icon: HiCog },
    ],
  },
];

const topSkills = [
  { name: 'Python', level: 95 },
  { name: 'Java', level: 92 },
  { name: 'SQL', level: 90 },
  { name: 'AWS & Azure', level: 88 },
  { name: 'Spring Boot', level: 85 },
];

const ProgressRing = ({ progress, size = 80, strokeWidth = 6 }: { progress: number; size?: number; strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg className="progress-ring" width={size} height={size}>
      <circle
        className="stroke-muted"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <motion.circle
        className="stroke-primary progress-ring-circle"
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        r={radius}
        cx={size / 2}
        cy={size / 2}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          strokeDasharray: `${circumference} ${circumference}`,
        }}
      />
    </svg>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-gold-soft opacity-10" />
      
      <div className="container mx-auto relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive expertise across the modern data stack
          </p>
        </motion.div>

        {/* Top Skills with Progress Rings */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {topSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="relative">
                <ProgressRing progress={skill.level} />
                <span className="absolute inset-0 flex items-center justify-center font-bold text-lg text-primary">
                  {skill.level}%
                </span>
              </div>
              <span className="mt-3 font-medium text-foreground">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="glass rounded-2xl p-6 card-hover group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-muted/50 hover:bg-primary/10 transition-all cursor-default group/skill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <skill.icon className="w-4 h-4 text-primary group-hover/skill:rotate-12 transition-transform" />
                    <span className="text-sm text-foreground/80">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
