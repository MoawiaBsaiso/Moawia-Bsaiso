import { useParams } from 'react-router-dom';
import Template from './Template';
import NotFound from '../NotFound/NotFound';
import { projectBySlug, projects } from '../../data/site';

const ProjectPage = () => {
  const { slug } = useParams();
  const project = projectBySlug(slug);

  if (!project) return <NotFound />;

  const asset = (name) => `/img/projects/${project.slug}/${name}.png`;

  const moreWorks = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      to: `/projects/${p.slug}`,
      img: `/img/projects/${p.slug}/cover.png`,
      alt: p.title,
    }));

  return (
    <Template
      key={project.slug}
      theme={project.theme}
      mainImage={asset('cover')}
      title={project.title}
      services={[
        project.meta.challenge,
        project.meta.service,
        project.meta.industry,
        project.meta.stack,
      ]}
      barcodeTitle='( gaza, palestine )'
      barcode='/img/barcode.png'
      sections={[
        { label: 'OVERVIEW', text: [project.overview] },
        { label: 'SOLUTION', text: [project.solution] },
      ]}
      caseBackgroundMain={asset('bg')}
      caseBackgroundTopTitle={project.case.topTitle}
      caseBackgroundTopImage={asset('top')}
      caseBackgroundMiddleTitle={project.case.middleTitle}
      caseBackgroundMiddleImage={asset('middle')}
      caseDSGNThree={asset('three')}
      caseDSGNThreeTitle={project.case.threeTitle}
      caseDSGNFourTitle={project.case.fourTitle}
      caseDSGNFourImg={asset('four')}
      caseDSGNFourBg={null}
      caseDSGNFiveTitle={project.case.fiveTitle}
      caseDSGNFiveImg={asset('five')}
      caseDSGNSixTitle={project.case.sixTitle}
      caseDSGNSixImg={asset('six')}
      caseDSGNSevenImg={asset('seven')}
      caseDSGNSevenVideo={project.case.sevenVideo}
      caseDSGNSevenTitle={project.case.sevenTitle}
      caseDSGNSevenBg={asset('seven-bg')}
      moreWorks={moreWorks}
      websiteLink={project.websiteLink}
      websiteText={project.websiteText}
    />
  );
};

export default ProjectPage;
